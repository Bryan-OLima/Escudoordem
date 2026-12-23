import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useAuth } from './AuthContext';
import {
  DEFAULT_MESA,
  MESA_LIMITS,
  deleteMesa,
  loadMesa,
  saveMesaFields,
  sanitizeMesa,
  type MesaData,
  type MesaField,
} from '../firebase/mesaRepository';
import type { Combatant, RollRecord } from '../data/shieldData';

/** Espera sem novas alterações antes de gravar (limita o número de escritas). */
const SAVE_DELAY_MS = 800;
/** Intervalo para tentar de novo depois de uma falha ao salvar. */
const RETRY_DELAY_MS = 5000;
/** Tempo máximo esperando a mesa carregar. O Firestore tenta reconectar sem falhar, então precisamos de um limite. */
const LOAD_TIMEOUT_MS = 12000;

export type SaveState = 'idle' | 'saving' | 'error';

interface MesaContextValue extends MesaData {
  setNotes: (value: string) => void;
  updateCombatants: (updater: (prev: Combatant[]) => Combatant[]) => void;
  updatePinned: (updater: (prev: string[]) => string[]) => void;
  updateRolls: (updater: (prev: RollRecord[]) => RollRecord[]) => void;
  /** Aplica dados importados (backup/sync), respeitando os limites. */
  applyData: (raw: unknown) => void;
  /** Grava imediatamente o que estiver pendente. Chame antes de sair da conta. */
  flush: () => Promise<void>;
  /** Apaga todos os dados da mesa na nuvem e volta ao estado inicial. */
  deleteAllData: () => Promise<void>;
  saveState: SaveState;
}

const MesaContext = createContext<MesaContextValue | null>(null);

type Status = 'loading' | 'ready' | 'error';

function loadErrorMessage(code: string | null): string {
  switch (code) {
    case 'permission-denied':
      return 'Sem permissão para acessar a mesa. Confira se o Firestore foi criado e se as regras de segurança foram publicadas no Firebase.';
    case 'unavailable':
    case 'deadline-exceeded':
      return 'Sem conexão com o servidor. Verifique sua internet e tente novamente.';
    case 'timeout':
      return 'O servidor não respondeu. Se o Firestore ainda não foi criado neste projeto do Firebase, crie-o no Console; se já existe, verifique sua conexão.';
    case 'failed-precondition':
    case 'not-found':
      return 'O banco de dados Firestore ainda não foi criado neste projeto do Firebase.';
    default:
      return 'Não foi possível carregar sua mesa. Nada foi alterado.';
  }
}

export function MesaProvider({ uid, children }: { uid: string; children: ReactNode }) {
  const { logout } = useAuth();
  const [status, setStatus] = useState<Status>('loading');
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [data, setData] = useState<MesaData>(DEFAULT_MESA);
  const [saveState, setSaveState] = useState<SaveState>('idle');

  // Fonte de verdade síncrona (evita corridas entre atualizações em sequência).
  const dataRef = useRef<MesaData>(DEFAULT_MESA);
  const dirtyRef = useRef<Set<MesaField>>(new Set());
  const timerRef = useRef<number | null>(null);
  const inFlightRef = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    const timeout = new Promise<never>((_, reject) => {
      window.setTimeout(() => reject({ code: 'timeout' }), LOAD_TIMEOUT_MS);
    });
    Promise.race([loadMesa(uid), timeout])
      .then(({ data: loaded }) => {
        if (cancelled) return;
        dataRef.current = loaded;
        dirtyRef.current = new Set();
        setData(loaded);
        setStatus('ready');
      })
      .catch((err) => {
        console.error('Falha ao carregar a mesa', err);
        if (cancelled) return;
        setErrorCode(typeof err?.code === 'string' ? String(err.code).replace('firestore/', '') : null);
        setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [uid, attempt]);

  const flush = useCallback((): Promise<void> => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const fields = [...dirtyRef.current];
    if (fields.length === 0) return inFlightRef.current;

    dirtyRef.current = new Set();
    const snapshot: Partial<MesaData> = {};
    fields.forEach((f) => {
      (snapshot as Record<string, unknown>)[f] = dataRef.current[f];
    });

    setSaveState('saving');
    inFlightRef.current = inFlightRef.current
      .catch(() => undefined)
      .then(() => saveMesaFields(uid, snapshot))
      .then(() => {
        if (dirtyRef.current.size === 0) setSaveState('idle');
      })
      .catch((err) => {
        console.error('Falha ao salvar a mesa', err);
        fields.forEach((f) => dirtyRef.current.add(f));
        setSaveState('error');
        if (timerRef.current === null) {
          timerRef.current = window.setTimeout(() => void flush(), RETRY_DELAY_MS);
        }
      });
    return inFlightRef.current;
  }, [uid]);

  const schedule = useCallback(
    (field: MesaField) => {
      dirtyRef.current.add(field);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => void flush(), SAVE_DELAY_MS);
    },
    [flush],
  );

  // Garante a gravação ao fechar/ocultar a aba e ao desmontar.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === 'hidden') void flush();
    };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onHide);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onHide);
      void flush();
    };
  }, [flush]);

  const setField = useCallback(
    <K extends MesaField>(field: K, next: MesaData[K]) => {
      dataRef.current = { ...dataRef.current, [field]: next };
      setData(dataRef.current);
      schedule(field);
    },
    [schedule],
  );

  const setNotes = useCallback(
    (value: string) => setField('notes', value.slice(0, MESA_LIMITS.notesMax)),
    [setField],
  );
  const updateCombatants = useCallback(
    (updater: (prev: Combatant[]) => Combatant[]) =>
      setField('combatants', updater(dataRef.current.combatants).slice(0, MESA_LIMITS.combatantsMax)),
    [setField],
  );
  const updatePinned = useCallback(
    (updater: (prev: string[]) => string[]) =>
      setField('pinnedIds', updater(dataRef.current.pinnedIds).slice(0, MESA_LIMITS.pinnedMax)),
    [setField],
  );
  const updateRolls = useCallback(
    (updater: (prev: RollRecord[]) => RollRecord[]) =>
      setField('rollHistory', updater(dataRef.current.rollHistory).slice(0, MESA_LIMITS.rollsMax)),
    [setField],
  );

  const applyData = useCallback(
    (raw: unknown) => {
      const clean = sanitizeMesa(raw);
      (Object.keys(clean) as MesaField[]).forEach((field) => {
        setField(field, clean[field] as never);
      });
    },
    [setField],
  );

  const deleteAllData = useCallback(async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    dirtyRef.current = new Set();
    await inFlightRef.current.catch(() => undefined);
    await deleteMesa(uid);
    dataRef.current = DEFAULT_MESA;
    setData(DEFAULT_MESA);
    setSaveState('idle');
  }, [uid]);

  if (status === 'loading') {
    return (
      <div className="book-stage" role="status" aria-live="polite">
        <div className="book-sheet">
          <div className="book-body">
            <span className="login-spinner" aria-hidden="true" />
            <p className="book-login-hint">Carregando sua mesa...</p>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="book-stage" role="alert">
        <div className="book-sheet">
          <div className="book-body">
            <p className="book-login-hint">{loadErrorMessage(errorCode)}</p>
            <div className="dialog-footer">
              <button type="button" className="btn-light dialog-btn" onClick={() => void logout()}>
                Sair da conta
              </button>
              <button type="button" className="btn-dark dialog-btn" onClick={() => setAttempt((n) => n + 1)}>
                Tentar novamente
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <MesaContext.Provider
      value={{
        ...data,
        setNotes,
        updateCombatants,
        updatePinned,
        updateRolls,
        applyData,
        flush,
        deleteAllData,
        saveState,
      }}
    >
      {children}
    </MesaContext.Provider>
  );
}

export function useMesa(): MesaContextValue {
  const ctx = useContext(MesaContext);
  if (!ctx) throw new Error('useMesa deve ser usado dentro de MesaProvider.');
  return ctx;
}
