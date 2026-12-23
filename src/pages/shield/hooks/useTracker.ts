import { useState, type FormEvent } from 'react';
import { useMesa } from '../../../contexts/MesaContext';
import { useToast } from '../../../contexts/ToastContext';

export function useTracker() {
  const { combatants, updateCombatants } = useMesa();
  const { showToast } = useToast();
  const [turnIndex, setTurnIndex] = useState(0);
  const [round, setRound] = useState(1);
  const [cName, setCName] = useState('');
  const [cInit, setCInit] = useState('15');
  const [cHp, setCHp] = useState('45');
  const [cPe, setCPe] = useState('10');
  const [cSan, setCSan] = useState('20');

  const handleAddCombatant = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = cName.trim();
    if (!trimmed) return;
    const hp = Math.max(1, Number(cHp) || 1);
    const pe = Math.max(0, Number(cPe) || 0);
    const san = Math.max(0, Number(cSan) || 0);
    updateCombatants((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        name: trimmed,
        init: Number(cInit) || 0,
        hp,
        hpMax: hp,
        pe,
        peMax: pe,
        san,
        sanMax: san,
        conditions: [],
      },
    ]);
    setCName('');
    setCInit('15');
    setCHp('45');
    setCPe('10');
    setCSan('20');
  };

  const adjustStat = (id: string, field: 'hp' | 'pe' | 'san', delta: number) => {
    updateCombatants((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const maxField = `${field}Max` as 'hpMax' | 'peMax' | 'sanMax';
        const cap = c[maxField] || 999;
        return { ...c, [field]: Math.max(0, Math.min(cap, c[field] + delta)) };
      }),
    );
  };

  const addConditionToCombatant = (id: string, condition: string) => {
    if (!condition) return;
    updateCombatants((prev) =>
      prev.map((c) =>
        c.id === id && !c.conditions.includes(condition)
          ? { ...c, conditions: [...c.conditions, condition] }
          : c,
      ),
    );
  };

  const removeConditionFromCombatant = (id: string, condition: string) => {
    updateCombatants((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, conditions: c.conditions.filter((x) => x !== condition) } : c,
      ),
    );
  };

  const removeCombatant = (id: string) => {
    updateCombatants((prev) => prev.filter((c) => c.id !== id));
  };

  const handleNextTurn = () => {
    if (!combatants.length) return;
    setTurnIndex((prev) => {
      if (prev + 1 >= combatants.length) {
        setRound((r) => r + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  const handlePrevTurn = () => {
    if (!combatants.length) return;
    setTurnIndex((prev) => {
      if (prev - 1 < 0) {
        setRound((r) => Math.max(1, r - 1));
        return combatants.length - 1;
      }
      return prev - 1;
    });
  };

  const handleSortInit = () => {
    updateCombatants((prev) => [...prev].sort((a, b) => b.init - a.init));
    setTurnIndex(0);
    showToast('Iniciativa ordenada');
  };

  const effectiveTurnIndex = combatants.length > 0 && turnIndex < combatants.length ? turnIndex : 0;

  return {
    combatants,
    turnIndex,
    setTurnIndex,
    round,
    setRound,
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
  };
}
