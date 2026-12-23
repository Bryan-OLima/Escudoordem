import { useState } from 'react';
import { useMesa } from '../../../contexts/MesaContext';
import { useToast } from '../../../contexts/ToastContext';
import type { RollRecord } from '../../../data/shieldData';

export function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

export function useDiceRoller() {
  const { updateRolls } = useMesa();
  const { showToast } = useToast();
  const [lastRoll, setLastRoll] = useState<RollRecord | null>(null);
  const [rollPulseKey, setRollPulseKey] = useState(0);

  const recordRoll = (label: string, total: number, detail: string) => {
    const entry: RollRecord = { label, total, detail };
    setLastRoll(entry);
    setRollPulseKey((k) => k + 1);
    updateRolls((prev) => [entry, ...prev]);
  };

  const handleRollSkill = (attrRaw: number, bonusRaw: number) => {
    const attr = Math.max(0, Math.min(6, Number(attrRaw) || 0));
    const bonus = Number(bonusRaw) || 0;
    const count = attr === 0 ? 2 : attr;
    const rolls = Array.from({ length: count }, () => rollDie(20));
    const pick = attr === 0 ? Math.min(...rolls) : Math.max(...rolls);
    recordRoll(
      `Teste (${attr === 0 ? 'menor 2d20' : `maior ${count}d20`}) ${bonus >= 0 ? '+' : ''}${bonus}`,
      pick + bonus,
      `[${rolls.join(', ')}] → ${pick}`,
    );
  };

  const handleRollExpr = (expr: string) => {
    const match = expr.replace(/\s+/g, '').toLowerCase().match(/^(\d*)d(\d+)([+-]\d+)?$/);
    if (!match) {
      showToast('Use XdY+Z (ex.: 2d6+3)');
      return;
    }
    const n = Math.min(30, Math.max(1, Number(match[1]) || 1));
    const s = Math.min(1000, Math.max(2, Number(match[2])));
    const mod = Number(match[3]) || 0;
    const rolls = Array.from({ length: n }, () => rollDie(s));
    const total = rolls.reduce((acc, v) => acc + v, 0) + mod;
    const modText = mod ? (mod > 0 ? ` +${mod}` : ` ${mod}`) : '';
    recordRoll(expr, total, `[${rolls.join(', ')}]${modText}`);
  };

  return { lastRoll, rollPulseKey, recordRoll, handleRollSkill, handleRollExpr };
}
