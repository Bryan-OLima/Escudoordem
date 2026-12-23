import { useEffect, useMemo, useRef, useState } from 'react';
import { UnofficialNotice } from '../components/UnofficialNotice';
import { useAuth } from '../contexts/AuthContext';
import { useMesa } from '../contexts/MesaContext';
import { useConfirmDialog } from '../hooks/useConfirmDialog';
import { ToastView, useToast } from '../contexts/ToastContext';
import { usePins } from '../hooks/usePins';
import { ShieldHeader } from './shield/ShieldHeader';
import type { SkillAttrFilter, TabId, WeaponFilter } from './shield/types';
import { AcoesTab } from './shield/tabs/AcoesTab';
import { CondicoesTab } from './shield/tabs/CondicoesTab';
import { EquipamentosTab } from './shield/tabs/EquipamentosTab';
import { PericiasTab } from './shield/tabs/PericiasTab';
import { SanidadeTab } from './shield/tabs/SanidadeTab';
import { OverviewTab } from './shield/tabs/OverviewTab';
import { SearchResults } from './shield/SearchResults';
import { useGlobalSearch } from './shield/hooks/useGlobalSearch';
import { RastreadorTab } from './shield/tabs/RastreadorTab';
import { useTracker } from './shield/hooks/useTracker';
import { useDiceRoller } from './shield/hooks/useDiceRoller';
import { DiceDrawer } from '../components/DiceDrawer';
import { PinnedDrawer } from '../components/PinnedDrawer';
import { SyncModal } from '../components/SyncModal';
import {
  CONDITIONS,
  SKILLS,
  WEAPONS,
  type Combatant,
  type MesaPayload,
} from '../data/shieldData';

export function ShieldPage() {
  const { logout } = useAuth();
  const { askConfirm, confirmDialog } = useConfirmDialog();

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [weaponFilter, setWeaponFilter] = useState<WeaponFilter>('Todas');
  const [condFilter, setCondFilter] = useState('Todas');
  const [skillAttr, setSkillAttr] = useState<SkillAttrFilter>('ALL');
  const [trainedOnly, setTrainedOnly] = useState(false);

  const {
    notes: gmNotes,
    setNotes,
    combatants,
    updateCombatants,
    rollHistory,
    updateRolls,
    applyData,
    flush,
    saveState,
  } = useMesa();
  const { showToast } = useToast();
  const { lastRoll, rollPulseKey, recordRoll, handleRollSkill, handleRollExpr } = useDiceRoller();
  const { searchQuery, setSearchQuery, searchCat, setSearchCat, searchMatches, searchInputRef } =
    useGlobalSearch();
  const { turnIndex, setTurnIndex, round, setRound, ...tracker } = useTracker();
  const { pinnedIds, togglePin } = usePins();
  const logoutAndSave = async () => {
    await flush();
    await logout();
  };
  const [notesSavedVisible, setNotesSavedVisible] = useState(false);

  const [insanityResult, setInsanityResult] = useState<string | null>(null);
  const [inspirationResult, setInspirationResult] = useState<string | null>(null);
  const [nonLethalResult, setNonLethalResult] = useState<string | null>(null);

  const [openDrawer, setOpenDrawer] = useState<'none' | 'dice' | 'pin'>('none');
  const [syncModalOpen, setSyncModalOpen] = useState(false);

  // Formulário de novo combatente


  const notesTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement?.tagName || '').toUpperCase())
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setOpenDrawer('none');
        setSyncModalOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const switchTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNotesChange = (value: string) => {
    setNotes(value);
    setNotesSavedVisible(true);
    if (notesTimerRef.current) window.clearTimeout(notesTimerRef.current);
    notesTimerRef.current = window.setTimeout(() => setNotesSavedVisible(false), 1100);
  };

  const collectPayload = (): MesaPayload => ({
    version: '1.3',
    updatedAt: new Date().toISOString(),
    notes: gmNotes,
    combatants,
    turnIndex,
    round,
    pinnedIds,
    rollHistory,
  });

  const applyPayload = (data: MesaPayload) => {
    if (!data || typeof data !== 'object') return;
    applyData(data);
    if (typeof data.turnIndex === 'number') setTurnIndex(data.turnIndex);
    if (typeof data.round === 'number') setRound(Math.max(1, data.round));
  };

  const conditionTypes = useMemo(() => ['Todas', ...new Set(CONDITIONS.map((c) => c.type))], []);
  const filteredConditions = useMemo(
    () => (condFilter === 'Todas' ? CONDITIONS : CONDITIONS.filter((c) => c.type === condFilter)),
    [condFilter],
  );
  const filteredWeapons = useMemo(
    () => (weaponFilter === 'Todas' ? WEAPONS : WEAPONS.filter((w) => w.prof === weaponFilter)),
    [weaponFilter],
  );
  const filteredSkills = useMemo(() => {
    return SKILLS.filter((s) => {
      if (skillAttr !== 'ALL' && s.attr !== skillAttr) return false;
      if (trainedOnly && !s.trained) return false;
      return true;
    });
  }, [skillAttr, trainedOnly]);


  return (
    <div className="app-shell">
      <ShieldHeader
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        searchInputRef={searchInputRef}
        pinnedCount={pinnedIds.length}
        activeTab={activeTab}
        onSwitchTab={switchTab}
        onOpenDrawer={setOpenDrawer}
        onLogout={() => askConfirm('LOGOUT', logoutAndSave)}
      />

      <main className="container py-5 pb-16">
        <SearchResults
          searchQuery={searchQuery}
          searchCat={searchCat}
          onSearchCatChange={setSearchCat}
          searchMatches={searchMatches}
        />

        {activeTab === 'overview' && (
          <OverviewTab
            switchTab={switchTab}
            askConfirm={askConfirm}
            gmNotes={gmNotes}
            handleNotesChange={handleNotesChange}
            notesSavedVisible={notesSavedVisible}
            saveState={saveState}
          />
        )}

        {activeTab === 'acoes' && <AcoesTab />}

        {activeTab === 'equipamentos' && <EquipamentosTab weaponFilter={weaponFilter} setWeaponFilter={setWeaponFilter} filteredWeapons={filteredWeapons} />}

        {activeTab === 'condicoes' && <CondicoesTab condFilter={condFilter} setCondFilter={setCondFilter} conditionTypes={conditionTypes} filteredConditions={filteredConditions} />}

        {activeTab === 'sanidade' && (
          <SanidadeTab
            insanityResult={insanityResult}
            setInsanityResult={setInsanityResult}
            inspirationResult={inspirationResult}
            setInspirationResult={setInspirationResult}
            nonLethalResult={nonLethalResult}
            setNonLethalResult={setNonLethalResult}
            recordRoll={recordRoll}
          />
        )}

        {activeTab === 'pericias' && <PericiasTab skillAttr={skillAttr} setSkillAttr={setSkillAttr} trainedOnly={trainedOnly} setTrainedOnly={setTrainedOnly} filteredSkills={filteredSkills} />}

        {activeTab === 'rastreador' && <RastreadorTab {...tracker} round={round} askConfirm={askConfirm} />}
      </main>

      <UnofficialNotice />

      <DiceDrawer
        open={openDrawer === 'dice'}
        onClose={() => setOpenDrawer('none')}
        lastRoll={lastRoll}
        rollPulseKey={rollPulseKey}
        rollHistory={rollHistory}
        onRollSkill={handleRollSkill}
        onRollExpr={handleRollExpr}
        onClearHistory={() => {
          if (rollHistory.length === 0) return;
          askConfirm('CLEAR_ROLL_HISTORY', () => {
            updateRolls(() => []);
          });
        }}
      />

      <PinnedDrawer
        open={openDrawer === 'pin'}
        onClose={() => setOpenDrawer('none')}
        pinnedIds={pinnedIds}
        onTogglePin={togglePin}
      />

      <SyncModal
        open={syncModalOpen}
        onClose={() => setSyncModalOpen(false)}
        collectPayload={collectPayload}
        applyPayload={applyPayload}
        showToast={showToast}
      />

      {openDrawer !== 'none' && (
        <div className="drawer-backdrop" onClick={() => setOpenDrawer('none')} />
      )}

      <ToastView />

      {confirmDialog}
    </div>
  );
}
