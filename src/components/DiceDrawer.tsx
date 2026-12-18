import { useState } from 'react';
import { Dices, X } from 'lucide-react';
import type { RollRecord } from '../data/shieldData';

interface DiceDrawerProps {
  open: boolean;
  onClose: () => void;
  lastRoll: RollRecord | null;
  rollPulseKey: number;
  rollHistory: RollRecord[];
  onRollSkill: (attr: number, bonus: number) => void;
  onRollExpr: (expr: string) => void;
  onClearHistory: () => void;
}

const BONUS_PRESETS = [0, 5, 10, 15];
const QUICK_DICE = ['1d4', '1d6', '1d8', '1d10', '1d12', '1d20', '1d100', '2d6'];

export function DiceDrawer({
  open,
  onClose,
  lastRoll,
  rollPulseKey,
  rollHistory,
  onRollSkill,
  onRollExpr,
  onClearHistory,
}: DiceDrawerProps) {
  const [diceAttr, setDiceAttr] = useState(2);
  const [diceBonus, setDiceBonus] = useState(5);
  const [customExpr, setCustomExpr] = useState('2d6+3');

  return (
    <aside className={`drawer ${open ? '' : 'drawer--closed'}`} aria-hidden={!open}>
      <div className="divider-bottom flex items-center justify-between pb-2-5">
        <div className="flex items-center gap-2">
          <Dices className="icon-lg text-crimson" />
          <h2 className="title-hand">Rolador de Dados</h2>
        </div>
        <button type="button" onClick={onClose} className="icon-btn p-1-5" aria-label="Fechar rolador">
          <X className="icon-md" />
        </button>
      </div>

      <div className="scrollbar-thin mt-4 space-y-4 flex-1 overflow-y-auto pr-1">
        <div className="shield-card card-lg">
          <p className="text-xs font-bold text-ink-950 mb-2">Teste de Atributo / Perícia (d20)</p>
          <div className="grid grid-cols-2 gap-2-5">
            <div>
              <label className="field-label-muted" htmlFor="diceAttr">Atributo (0–6)</label>
              <input
                id="diceAttr"
                type="number"
                min={0}
                max={6}
                value={diceAttr}
                onChange={(e) => setDiceAttr(Number(e.target.value) || 0)}
                className="field w-full font-mono text-sm"
              />
            </div>
            <div>
              <label className="field-label-muted" htmlFor="diceBonus">Bônus</label>
              <input
                id="diceBonus"
                type="number"
                value={diceBonus}
                onChange={(e) => setDiceBonus(Number(e.target.value) || 0)}
                className="field w-full font-mono text-sm"
              />
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {BONUS_PRESETS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setDiceBonus(b)}
                className="bonus-chip"
              >
                +{b}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onRollSkill(diceAttr, diceBonus)}
            className="btn-dark mt-3 w-full py-2 transition"
          >
            Rolar Teste
          </button>
        </div>

        <div className="shield-card card-lg">
          <p className="text-xs font-bold text-ink-950 mb-2">Dados de Dano / Tabelas</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={customExpr}
              onChange={(e) => setCustomExpr(e.target.value)}
              className="field flex-1 font-mono text-xs"
            />
            <button
              type="button"
              onClick={() => onRollExpr(customExpr)}
              className="btn-crimson-flat px-3 py-1-5"
            >
              Rolar
            </button>
          </div>
          <div className="mt-2-5 grid grid-cols-4 gap-1-5">
            {QUICK_DICE.map((expr) => (
              <button
                key={expr}
                type="button"
                onClick={() => onRollExpr(expr)}
                className="qdice-btn"
              >
                {expr.startsWith('1d') ? expr.slice(1) : expr}
              </button>
            ))}
          </div>
        </div>

        {lastRoll && (
          <div key={rollPulseKey} className="shield-card last-roll dice-pop">
            <p className="text-10 font-bold uppercase text-ink-600">{lastRoll.label}</p>
            <p className="mt-1 font-mono text-4xl font-extrabold text-crimson">{lastRoll.total}</p>
            <p className="mt-1 font-mono text-11 text-ink-700">{lastRoll.detail}</p>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-10 font-bold uppercase text-ink-700">Histórico</p>
            <button
              type="button"
              onClick={onClearHistory}
              className="link-btn-muted text-10 font-bold"
            >
              Limpar
            </button>
          </div>
          <div className="space-y-1-5 text-xs">
            {rollHistory.length === 0 ? (
              <p className="text-11 text-ink-600">Nenhuma rolagem.</p>
            ) : (
              rollHistory.map((r, i) => (
                <div
                  key={`${r.label}-${r.total}-${i}`}
                  className="shield-card flex items-center justify-between gap-2 px-2-5 py-1-5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-11 font-bold text-ink-950">{r.label}</p>
                    <p className="truncate font-mono text-10 text-ink-600">{r.detail}</p>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-crimson shrink-0">
                    {r.total}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
