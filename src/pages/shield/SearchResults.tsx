import { Search } from 'lucide-react';
import { PinButton } from '../../components/PinButton';
import type { SEARCH_INDEX } from '../../data/shieldData';
import { renderHighlighted } from '../../utils/highlight';

export const SEARCH_CATEGORIES: { key: string; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'Ação', label: 'Ações' },
  { key: 'Situação', label: 'Situações' },
  { key: 'Equipamento', label: 'Equip.' },
  { key: 'Condição', label: 'Condições' },
  { key: 'Sanidade', label: 'Sanidade' },
  { key: 'Perícia', label: 'Perícias' },
  { key: 'DT', label: 'DT' },
  { key: 'Interlúdio', label: 'Interlúdio' },
];

interface SearchResultsProps {
  searchQuery: string;
  searchCat: string;
  onSearchCatChange: (key: string) => void;
  searchMatches: typeof SEARCH_INDEX;
}

export function SearchResults({ searchQuery, searchCat, onSearchCatChange, searchMatches }: SearchResultsProps) {
  if (!searchQuery.trim()) return null;
  return (
      <section className="mb-6">
        <div className="shield-panel panel-responsive">
          <div className="divider-bottom flex flex-wrap items-center justify-between gap-2 pb-2-5 mb-4">
            <div className="flex items-center gap-2">
              <Search className="icon-md text-crimson" />
              <h2 className="title-sm">
                Resultados encontrados:{' '}
                <span className="font-mono text-crimson">{searchMatches.length}</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-1">
              {SEARCH_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => onSearchCatChange(cat.key)}
                  className={`chip chip--11 chip--bold ${searchCat === cat.key ? 'is-active' : ''}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
          <div className="card-grid">
            {searchMatches.length === 0 ? (
              <p className="col-span-full py-4 text-center text-xs text-ink-700">
                Nenhum resultado para &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              searchMatches.slice(0, 36).map((m) => (
                <div key={m.id} className="shield-card card">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="shield-subbar subbar-tag text-9 font-bold">{m.category}</span>
                      <span className="ml-1 text-10 font-semibold text-ink-600">{m.badge}</span>
                      <h4 className="card-title mt-1">
                        {renderHighlighted(m.title, searchQuery)}
                      </h4>
                    </div>
                    <PinButton id={m.id} />
                  </div>
                  <p className="mt-1 text-11 text-ink-800">
                    {renderHighlighted(m.text, searchQuery)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
  );
}
