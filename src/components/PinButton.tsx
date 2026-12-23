import { Pin } from 'lucide-react';
import { usePins } from '../hooks/usePins';

/** Botão de fixar/desafixar uma regra pelo id. */
export function PinButton({ id }: { id: string }) {
  const { pinnedIds, togglePin } = usePins();
  const pinned = pinnedIds.includes(id);
  return (
    <button
      type="button"
      onClick={() => togglePin(id)}
      className={`pin-btn ${pinned ? 'pin-btn--on' : 'pin-btn--off'}`}
      title={pinned ? 'Desafixar' : 'Fixar'}
      aria-label={pinned ? 'Desafixar regra' : 'Fixar regra'}
    >
      <Pin className="icon-sm" />
    </button>
  );
}
