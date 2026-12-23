import { PinButton } from '../../../components/PinButton';
import { CONDITIONS } from '../../../data/shieldData';

interface CondicoesTabProps {
  condFilter: string;
  setCondFilter: (value: string) => void;
  conditionTypes: string[];
  filteredConditions: typeof CONDITIONS;
}

export function CondicoesTab({ condFilter, setCondFilter, conditionTypes, filteredConditions }: CondicoesTabProps) {
  return (
      <section className="space-y-4">
        <div className="shield-panel panel-responsive">
          <div className="shield-heading heading-split gap-3 pb-2 mb-4">
            <h2 className="title-xl">Condições (v1.3)</h2>
            <div className="flex flex-wrap gap-1-5 font-sans mb-1">
              {conditionTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setCondFilter(type)}
                  className={`chip chip--11 chip--bold chip--deep chip--hover ${
                    condFilter === type ? 'is-active' : ''
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div className="card-grid">
            {filteredConditions.map((c) => (
              <article key={c.id} className={`shield-card card ${c.v13 ? 'card--v13' : ''}`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="card-title">
                      {c.name}
                      {c.v13 && <span className="badge-version">v1.3</span>}
                    </h3>
                    <span className="text-10 font-semibold text-ink-600">{c.type}</span>
                  </div>
                  <PinButton id={c.id} />
                </div>
                <p className="card-text mt-1-5 leading-snug">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
  );
}
