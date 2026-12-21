import { useCallback, useState, type ReactNode } from 'react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import dialogs from '../data/dialogs.json';

export type ConfirmKey = keyof typeof dialogs;
type ConfirmParams = Record<string, string | number>;

interface PendingConfirm {
  key: ConfirmKey;
  params: ConfirmParams;
  onConfirm: () => void | Promise<void>;
}

function interpolate(text: string, params: ConfirmParams): string {
  return text.replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? ''));
}

/**
 * Abre um `ConfirmDialog` com textos vindos de `src/data/dialogs.json`.
 *
 *   const { askConfirm, confirmDialog } = useConfirmDialog();
 *   askConfirm('REMOVE_COMBATANT', () => remover(id), { name: 'Zumbi' });
 *   ...
 *   return <>{...}{confirmDialog}</>;
 *
 * `{chave}` nas mensagens é substituído pelos `params`.
 */
export function useConfirmDialog(): {
  askConfirm: (key: ConfirmKey, onConfirm: () => void | Promise<void>, params?: ConfirmParams) => void;
  confirmDialog: ReactNode;
} {
  const [pending, setPending] = useState<PendingConfirm | null>(null);
  const [loading, setLoading] = useState(false);

  const askConfirm = useCallback(
    (key: ConfirmKey, onConfirm: () => void | Promise<void>, params: ConfirmParams = {}) => {
      setPending({ key, params, onConfirm });
    },
    [],
  );

  const handleConfirm = async () => {
    if (!pending) return;
    setLoading(true);
    try {
      await pending.onConfirm();
    } finally {
      setLoading(false);
      setPending(null);
    }
  };

  const texts = pending ? dialogs[pending.key] : null;

  const confirmDialog = (
    <ConfirmDialog
      open={pending !== null}
      title={texts?.title ?? ''}
      message={texts ? interpolate(texts.message, pending?.params ?? {}) : ''}
      confirmLabel={texts?.confirmLabel}
      cancelLabel={texts?.cancelLabel}
      variant={texts?.variant === 'danger' ? 'danger' : 'default'}
      loading={loading}
      onConfirm={() => void handleConfirm()}
      onCancel={() => setPending(null)}
    />
  );

  return { askConfirm, confirmDialog };
}
