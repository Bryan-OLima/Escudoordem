import { useMesa } from '../contexts/MesaContext';
import { useToast } from '../contexts/ToastContext';

/** Regras fixadas: lista atual e alternância (com aviso rápido). */
export function usePins() {
  const { pinnedIds, updatePinned } = useMesa();
  const { showToast } = useToast();

  const togglePin = (id: string) => {
    const exists = pinnedIds.includes(id);
    updatePinned((prev) => (exists ? prev.filter((x) => x !== id) : [...prev, id]));
    showToast(exists ? 'Removido dos fixados' : 'Regra fixada');
  };

  return { pinnedIds, togglePin };
}
