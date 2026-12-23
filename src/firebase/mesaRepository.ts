import { deleteDoc, doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from './config';
import { DEFAULT_COMBATANTS, type Combatant, type RollRecord } from '../data/shieldData';

/**
 * Persistência da mesa do mestre no Firestore: um único documento `mesas/{uid}`.
 *
 * Minimização de dados (LGPD): só guardamos o conteúdo de jogo digitado pelo usuário.
 * Nome, e-mail e foto NÃO são copiados para o Firestore (ficam apenas no Firebase Auth).
 * Estado efêmero de combate (turno e rodada) não é persistido.
 * Os limites abaixo precisam ficar iguais aos de `firestore.rules`.
 */
export const MESA_LIMITS = {
  notesMax: 20000,
  combatantsMax: 50,
  pinnedMax: 200,
  rollsMax: 15,
} as const;

export interface MesaData {
  notes: string;
  combatants: Combatant[];
  pinnedIds: string[];
  rollHistory: RollRecord[];
}

export type MesaField = keyof MesaData;

export const DEFAULT_MESA: MesaData = {
  notes: '',
  combatants: DEFAULT_COMBATANTS,
  pinnedIds: [],
  rollHistory: [],
};

/** Chaves do armazenamento local antigo (antes do Firestore). */
const LEGACY_KEYS: Record<MesaField, string> = {
  notes: 'op_v13_notes',
  combatants: 'op_v13_combatants',
  pinnedIds: 'op_v13_pins',
  rollHistory: 'op_v13_rolls',
};

const mesaRef = (uid: string) => doc(db, 'mesas', uid);

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);

function cleanCombatant(raw: unknown): Combatant | null {
  if (!isRecord(raw) || typeof raw.id !== 'string' || typeof raw.name !== 'string') return null;
  return {
    id: raw.id,
    name: raw.name.slice(0, 80),
    init: num(raw.init),
    hp: num(raw.hp),
    hpMax: num(raw.hpMax),
    pe: num(raw.pe),
    peMax: num(raw.peMax),
    san: num(raw.san),
    sanMax: num(raw.sanMax),
    conditions: Array.isArray(raw.conditions)
      ? raw.conditions.filter((c): c is string => typeof c === 'string').slice(0, 30)
      : [],
  };
}

function cleanRoll(raw: unknown): RollRecord | null {
  if (!isRecord(raw) || typeof raw.label !== 'string') return null;
  return {
    label: raw.label.slice(0, 120),
    total: num(raw.total),
    detail: typeof raw.detail === 'string' ? raw.detail.slice(0, 300) : '',
  };
}

/** Aceita dados de qualquer origem (Firestore, armazenamento antigo, importação) e devolve só o que é válido, dentro dos limites. */
export function sanitizeMesa(raw: unknown): Partial<MesaData> {
  if (!isRecord(raw)) return {};
  const out: Partial<MesaData> = {};
  if (typeof raw.notes === 'string') out.notes = raw.notes.slice(0, MESA_LIMITS.notesMax);
  if (Array.isArray(raw.combatants)) {
    out.combatants = raw.combatants
      .map(cleanCombatant)
      .filter((c): c is Combatant => c !== null)
      .slice(0, MESA_LIMITS.combatantsMax);
  }
  if (Array.isArray(raw.pinnedIds)) {
    out.pinnedIds = raw.pinnedIds
      .filter((id): id is string => typeof id === 'string')
      .slice(0, MESA_LIMITS.pinnedMax);
  }
  if (Array.isArray(raw.rollHistory)) {
    out.rollHistory = raw.rollHistory
      .map(cleanRoll)
      .filter((r): r is RollRecord => r !== null)
      .slice(0, MESA_LIMITS.rollsMax);
  }
  return out;
}

function readLegacy(): Partial<MesaData> | null {
  try {
    const found: Record<string, unknown> = {};
    let any = false;
    (Object.keys(LEGACY_KEYS) as MesaField[]).forEach((field) => {
      const raw = localStorage.getItem(LEGACY_KEYS[field]);
      if (raw === null) return;
      any = true;
      try {
        found[field] = JSON.parse(raw);
      } catch {
        // valor corrompido: ignora este campo
      }
    });
    return any ? sanitizeMesa(found) : null;
  } catch {
    return null;
  }
}

function clearLegacy(): void {
  try {
    Object.values(LEGACY_KEYS).forEach((key) => localStorage.removeItem(key));
  } catch {
    // ignora falhas de armazenamento
  }
}

export interface LoadedMesa {
  data: MesaData;
  /** `true` quando dados do navegador foram enviados para a conta nesta carga. */
  migrated: boolean;
}

/**
 * Carrega a mesa da conta. Se ainda não existir na nuvem e houver dados antigos no navegador,
 * envia-os uma única vez e só então apaga a cópia local. Se já existir na nuvem, ela prevalece.
 */
export async function loadMesa(uid: string): Promise<LoadedMesa> {
  const ref = mesaRef(uid);
  const snap = await getDoc(ref);

  if (snap.exists()) {
    clearLegacy();
    return { data: { ...DEFAULT_MESA, ...sanitizeMesa(snap.data()) }, migrated: false };
  }

  const legacy = readLegacy();
  if (legacy) {
    await setDoc(ref, { ...legacy, updatedAt: serverTimestamp() });
    clearLegacy();
    return { data: { ...DEFAULT_MESA, ...legacy }, migrated: true };
  }

  return { data: DEFAULT_MESA, migrated: false };
}

/** Grava apenas os campos alterados (merge), mantendo os demais intactos. */
export async function saveMesaFields(uid: string, fields: Partial<MesaData>): Promise<void> {
  await setDoc(mesaRef(uid), { ...sanitizeMesa(fields), updatedAt: serverTimestamp() }, { merge: true });
}

/** Apaga definitivamente todos os dados da mesa na nuvem (direito de eliminação). */
export async function deleteMesa(uid: string): Promise<void> {
  await deleteDoc(mesaRef(uid));
  clearLegacy();
}
