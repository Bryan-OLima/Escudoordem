import type { ReactNode } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Dialog } from './Dialog';

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** `danger` destaca a ação em carmesim e foca o botão de cancelar. */
  variant?: 'default' | 'danger';
  /** Bloqueia o diálogo enquanto a ação confirmada está em andamento. */
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Diálogo de confirmação genérico (sim/não) construído sobre `Dialog`. */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  variant = 'default',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const isDanger = variant === 'danger';

  return (
    <Dialog
      open={open}
      title={title}
      onClose={onCancel}
      dismissible={!loading}
      icon={isDanger ? <TriangleAlert className="icon-lg" aria-hidden="true" /> : undefined}
      titleClassName={isDanger ? 'dialog-title--danger' : undefined}
      footer={
        <>
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="btn-light dialog-btn"
            data-autofocus={isDanger ? '' : undefined}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            aria-busy={loading}
            className={`${isDanger ? 'btn-crimson' : 'btn-dark'} dialog-btn`}
            data-autofocus={isDanger ? undefined : ''}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p>{message}</p>
    </Dialog>
  );
}
