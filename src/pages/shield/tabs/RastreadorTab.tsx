import type { Dispatch, FormEvent, SetStateAction } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { TRACKER_CONDITIONS, type Combatant } from '../../../data/shieldData';
import type { useConfirmDialog } from '../../../hooks/useConfirmDialog';

interface RastreadorTabProps {
  combatants: Combatant[];
  round: number;
  effectiveTurnIndex: number;
  cName: string;
  setCName: Dispatch<SetStateAction<string>>;
  cInit: string;
  setCInit: Dispatch<SetStateAction<string>>;
  cHp: string;
  setCHp: Dispatch<SetStateAction<string>>;
  cPe: string;
  setCPe: Dispatch<SetStateAction<string>>;
  cSan: string;
  setCSan: Dispatch<SetStateAction<string>>;
  handleAddCombatant: (e: FormEvent) => void;
  adjustStat: (id: string, field: 'hp' | 'pe' | 'san', delta: number) => void;
  addConditionToCombatant: (id: string, condition: string) => void;
  removeConditionFromCombatant: (id: string, condition: string) => void;
  removeCombatant: (id: string) => void;
  handleNextTurn: () => void;
  handlePrevTurn: () => void;
  handleSortInit: () => void;
  askConfirm: ReturnType<typeof useConfirmDialog>['askConfirm'];
}

export function RastreadorTab({
  combatants,
  round,
  effectiveTurnIndex,
  cName,
  setCName,
  cInit,
  setCInit,
  cHp,
  setCHp,
  cPe,
  setCPe,
  cSan,
  setCSan,
  handleAddCombatant,
  adjustStat,
  addConditionToCombatant,
  removeConditionFromCombatant,
  removeCombatant,
  handleNextTurn,
  handlePrevTurn,
  handleSortInit,
  askConfirm,
}: RastreadorTabProps) {
  return (
      <section className="space-y-4">
        <div className="shield-panel panel-responsive">
          <div className="shield-heading heading-split gap-3 pb-2 mb-4">
            <h2 className="title-xl">Rastreador de Mesa</h2>
            <div className="flex flex-wrap items-center gap-2 font-sans mb-1">
              <div className="round-badge inline-flex items-center gap-1-5">
                <span>Rodada</span>
                <span className="font-mono text-crimson text-sm">{round}</span>
              </div>
              <button
                type="button"
                onClick={handlePrevTurn}
                className="btn-light-thin px-2-5 py-1"
              >
                ← Ant.
              </button>
              <button type="button" onClick={handleNextTurn} className="btn-dark px-3 py-1">
                Próximo Turno →
              </button>
              <button
                type="button"
                onClick={handleSortInit}
                className="btn-light-thin px-2-5 py-1"
              >
                Ordenar
              </button>
            </div>
          </div>

          <form onSubmit={handleAddCombatant} className="shield-card combatant-form card mb-4">
            <div className="col-lg-2">
              <label className="field-label" htmlFor="cName">Agente / Criatura</label>
              <input
                id="cName"
                required
                type="text"
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                placeholder="Ex.: Arthur ou Zumbi de Sangue"
                className="field w-full text-xs"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="cInit">Iniciativa</label>
              <input
                id="cInit"
                type="number"
                value={cInit}
                onChange={(e) => setCInit(e.target.value)}
                className="field w-full font-mono text-xs"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="cHp">PV Máx</label>
              <input
                id="cHp"
                type="number"
                min={1}
                value={cHp}
                onChange={(e) => setCHp(e.target.value)}
                className="field w-full font-mono text-xs"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="cPe">PE Máx</label>
              <input
                id="cPe"
                type="number"
                min={0}
                value={cPe}
                onChange={(e) => setCPe(e.target.value)}
                className="field w-full font-mono text-xs"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="cSan">SAN Máx</label>
              <input
                id="cSan"
                type="number"
                min={0}
                value={cSan}
                onChange={(e) => setCSan(e.target.value)}
                className="field w-full font-mono text-xs"
              />
            </div>
            <button
              type="submit"
              className="btn-crimson inline-flex items-center justify-center gap-1 px-3 py-1-5"
            >
              <Plus className="icon-md" />
              <span>Adicionar</span>
            </button>
          </form>

          <div className="space-y-2-5">
            {combatants.length === 0 ? (
              <div className="shield-card p-6 text-center text-xs text-ink-600">
                Nenhum combatente na cena.
              </div>
            ) : (
              combatants.map((c, idx) => {
                const active = idx === effectiveTurnIndex;
                const pct =
                  c.hpMax > 0 ? Math.max(0, Math.min(100, (c.hp / c.hpMax) * 100)) : 0;
                const fillClass =
                  pct > 50 ? 'hp-fill--ok' : pct > 25 ? 'hp-fill--warn' : 'hp-fill--low';
                return (
                  <div
                    key={c.id}
                    className={`shield-card card ${active ? 'card--active' : ''}`}
                  >
                    <div className="combatant-row">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`init-box ${active ? 'init-box--active' : ''}`}>
                          <span className="text-8 uppercase leading-none opacity-80">INI</span>
                          <span className="font-mono text-sm font-bold">{c.init}</span>
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-extrabold text-sm text-ink-950 truncate">
                              {c.name}
                            </span>
                            {active && <span className="badge-turn">Turno</span>}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {c.conditions.map((cd) => (
                              <button
                                key={cd}
                                type="button"
                                onClick={() => removeConditionFromCombatant(c.id, cd)}
                                className="cond-chip"
                              >
                                {cd} ×
                              </button>
                            ))}
                            <select
                              value=""
                              onChange={(e) => addConditionToCombatant(c.id, e.target.value)}
                              className="add-cond-select"
                            >
                              <option value="">+ condição</option>
                              {TRACKER_CONDITIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <div className="stat-box flex items-center gap-1">
                          <span className="font-bold text-crimson">PV</span>
                          <button
                            type="button"
                            onClick={() => adjustStat(c.id, 'hp', -5)}
                            className="stepper-minus"
                          >
                            -5
                          </button>
                          <button
                            type="button"
                            onClick={() => adjustStat(c.id, 'hp', -1)}
                            className="stepper-minus"
                          >
                            -1
                          </button>
                          <span className="font-mono font-bold w-11 text-center">
                            {c.hp}/{c.hpMax}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustStat(c.id, 'hp', 1)}
                            className="stepper-plus"
                          >
                            +1
                          </button>
                          <button
                            type="button"
                            onClick={() => adjustStat(c.id, 'hp', 5)}
                            className="stepper-plus"
                          >
                            +5
                          </button>
                        </div>
                        <div className="stat-box flex items-center gap-1">
                          <span className="font-bold text-ink-800">PE</span>
                          <button
                            type="button"
                            onClick={() => adjustStat(c.id, 'pe', -1)}
                            className="stepper-neutral"
                          >
                            -
                          </button>
                          <span className="font-mono font-bold w-9 text-center">
                            {c.pe}/{c.peMax}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustStat(c.id, 'pe', 1)}
                            className="stepper-neutral"
                          >
                            +
                          </button>
                        </div>
                        <div className="stat-box flex items-center gap-1">
                          <span className="font-bold text-purple-800">SAN</span>
                          <button
                            type="button"
                            onClick={() => adjustStat(c.id, 'san', -1)}
                            className="stepper-neutral"
                          >
                            -
                          </button>
                          <span className="font-mono font-bold w-9 text-center">
                            {c.san}/{c.sanMax}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustStat(c.id, 'san', 1)}
                            className="stepper-neutral"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => askConfirm('REMOVE_COMBATANT', () => removeCombatant(c.id), { name: c.name })}
                          className="link-btn-muted p-1"
                          aria-label={`Remover ${c.name}`}
                        >
                          <Trash2 className="icon-md" />
                        </button>
                      </div>
                    </div>

                    <div className="hp-track mt-2">
                      <div className={`hp-fill ${fillClass}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
  );
}
