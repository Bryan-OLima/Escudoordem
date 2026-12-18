import { Pin, X } from 'lucide-react';
import { SEARCH_INDEX } from '../data/shieldData';

interface PinnedDrawerProps {
  open: boolean;
  onClose: () => void;
  pinnedIds: string[];
  onTogglePin: (id: string) => void;
}

export function PinnedDrawer({ open, onClose, pinnedIds, onTogglePin }: PinnedDrawerProps) {
  const items = pinnedIds
    .map((id) => SEARCH_INDEX.find((x) => x.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <aside className={`drawer ${open ? '' : 'drawer--closed'}`} aria-hidden={!open}>
      <div className="divider-bottom flex items-center justify-between pb-2-5">
        <div className="flex items-center gap-2">
          <Pin className="icon-lg text-crimson" />
          <h2 className="title-hand">Regras Fixadas</h2>
        </div>
        <button type="button" onClick={onClose} className="icon-btn p-1-5" aria-label="Fechar regras fixadas">
          <X className="icon-md" />
        </button>
      </div>

      <div className="scrollbar-thin mt-4 space-y-2-5 flex-1 overflow-y-auto pr-1">
        {items.length === 0 ? (
          <p className="text-xs text-ink-600 text-center py-8">
            Nenhuma regra fixada ainda.
            <br />
            Clique no alfinete em qualquer card.
          </p>
        ) : (
          items.map((m) => (
            <div key={m.id} className="shield-card card">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-9 font-bold uppercase text-crimson">{m.category}</span>
                  <h4 className="card-title">{m.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => onTogglePin(m.id)}
                  className="link-btn-muted p-1"
                  aria-label={`Desafixar ${m.title}`}
                >
                  <X className="icon-sm" />
                </button>
              </div>
              <p className="mt-1 text-11 text-ink-800">{m.text}</p>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
