import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface DialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Área de ações (botões) exibida no rodapé. */
  footer?: ReactNode;
  /** Ícone exibido antes do título. */
  icon?: ReactNode;
  /** Classe extra aplicada ao título (ex.: variações de cor). */
  titleClassName?: string;
  /**
   * Quando `false`, Esc, clique no fundo e o botão X ficam desativados
   * (use durante operações em andamento).
   */
  dismissible?: boolean;
}

/**
 * Casca genérica de diálogo: overlay, foco, Esc, clique fora e acessibilidade.
 * Não conhece regras de negócio — os diálogos específicos são construídos sobre ela.
 * Elemento com `data-autofocus` dentro do diálogo recebe o foco inicial.
 */
export function Dialog({
  open,
  title,
  onClose,
  children,
  footer,
  icon,
  titleClassName,
  dismissible = true,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const bodyId = useId();

  // Foco inicial, bloqueio de rolagem e retorno do foco ao fechar.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const panel = panelRef.current;
    const initial = panel?.querySelector<HTMLElement>('[data-autofocus]');
    (initial ?? panel)?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  // Esc fecha o diálogo.
  useEffect(() => {
    if (!open || !dismissible) return;
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, dismissible, onClose]);

  if (!open) return null;

  // Mantém o Tab dentro do diálogo.
  const handleTrapFocus = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab') return;
    const items = Array.from(panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    if (items.length === 0) {
      e.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div
      className="modal-overlay"
      onMouseDown={(e) => {
        if (dismissible && e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="shield-panel modal-box dialog-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        tabIndex={-1}
        onKeyDown={handleTrapFocus}
      >
        <header className="dialog-header">
          <h2 id={titleId} className={`dialog-title${titleClassName ? ` ${titleClassName}` : ''}`}>
            {icon}
            <span>{title}</span>
          </h2>
          {dismissible && (
            <button type="button" onClick={onClose} className="icon-btn dialog-close" aria-label="Fechar">
              <X className="icon-md" />
            </button>
          )}
        </header>

        <div id={bodyId} className="dialog-body">
          {children}
        </div>

        {footer && <footer className="dialog-footer">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}
