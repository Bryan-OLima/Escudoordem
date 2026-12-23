import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Cloud,
  Dices,
  Search,
} from 'lucide-react';
import { UnofficialNotice } from '../components/UnofficialNotice';
import { useAuth } from '../contexts/AuthContext';
import { useMesa } from '../contexts/MesaContext';
import { MESA_LIMITS } from '../firebase/mesaRepository';
import { useConfirmDialog } from '../hooks/useConfirmDialog';
import { PinButton } from '../components/PinButton';
import { ToastView, useToast } from '../contexts/ToastContext';
import { usePins } from '../hooks/usePins';
import { renderHighlighted } from '../utils/highlight';
import { ShieldHeader } from './shield/ShieldHeader';
import type { SkillAttrFilter, TabId, WeaponFilter } from './shield/types';
import { AcoesTab } from './shield/tabs/AcoesTab';
import { CondicoesTab } from './shield/tabs/CondicoesTab';
import { EquipamentosTab } from './shield/tabs/EquipamentosTab';
import { PericiasTab } from './shield/tabs/PericiasTab';
import { SanidadeTab } from './shield/tabs/SanidadeTab';
import { RastreadorTab } from './shield/tabs/RastreadorTab';
import { useTracker } from './shield/hooks/useTracker';
import { useDiceRoller } from './shield/hooks/useDiceRoller';
import { DiceDrawer } from '../components/DiceDrawer';
import { PinnedDrawer } from '../components/PinnedDrawer';
import { SyncModal } from '../components/SyncModal';
import {
  CONDITIONS,
  SEARCH_INDEX,
  SKILLS,
  WEAPONS,
  type Combatant,
  type MesaPayload,
} from '../data/shieldData';

const SEARCH_CATEGORIES: { key: string; label: string }[] = [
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

export function ShieldPage() {
  const { logout } = useAuth();
  const { askConfirm, confirmDialog } = useConfirmDialog();

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCat, setSearchCat] = useState('all');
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

  const searchInputRef = useRef<HTMLInputElement>(null);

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

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX.filter((item) => {
      const matchesText = `${item.title} ${item.badge} ${item.text} ${item.category}`
        .toLowerCase()
        .includes(q);
      const matchesCat = searchCat === 'all' || item.category === searchCat;
      return matchesText && matchesCat;
    });
  }, [searchQuery, searchCat]);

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
        {/* Global Search Results */}
        {searchQuery.trim() && (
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
                      onClick={() => setSearchCat(cat.key)}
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
        )}

        {/* TAB 1: VISÃO GERAL (4 PAINÉIS) */}
        {activeTab === 'overview' && (
          <section className="space-y-5">
            <div className="shield-grid">
              {/* PAINEL 1: AÇÕES */}
              <div className="shield-panel panel-compact flex flex-col">
                <div className="shield-heading flex items-end justify-between pb-1 mb-3">
                  <h2 className="title-xl">Ações</h2>
                  <button type="button" onClick={() => switchTab('acoes')} className="goto-btn">
                    Ver tudo →
                  </button>
                </div>
                <div className="space-y-2 text-11 leading-snug text-ink-900 flex-1">
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">No seu Turno</div>
                    <p>
                      <strong>1 Padrão</strong> + <strong>1 Movimento</strong> (ou 2 Mov.).
                    </p>
                    <p className="mt-0-5">
                      <strong>Livre:</strong> falar curto, largar item, jogar-se no chão, soltar alvo
                      agarrado.
                    </p>
                  </div>
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                      Padrão / Completa
                    </div>
                    <p>
                      <strong>Padrão:</strong> Agredir, Conjurar Ritual, Fintar, Manobra, Preparar,
                      Usar Item.
                    </p>
                    <p className="mt-1">
                      <strong>Completa:</strong> Corrida, Golpe de Misericórdia, Investida, Estabilizar
                      (Medicina DT 20).
                    </p>
                  </div>
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                      Especiais de Defesa (1/rod.)
                    </div>
                    <p>
                      <strong>Bloqueio (Fortitude):</strong> soma bônus de Fortitude à RD contra ataque
                      corpo a corpo.
                    </p>
                    <p className="mt-0-5">
                      <strong>Contra-Ataque (Luta):</strong> se o inimigo errar, ataca ele como reação.
                    </p>
                    <p className="mt-0-5">
                      <strong>Esquiva (Reflexos):</strong> soma bônus de Reflexos à Defesa.
                    </p>
                  </div>
                </div>
              </div>

              {/* PAINEL 2: SITUAÇÕES & INTERLÚDIO */}
              <div className="shield-panel panel-compact flex flex-col">
                <div className="shield-heading flex items-end justify-between pb-1 mb-3">
                  <h2 className="title-xl">Situações</h2>
                  <button type="button" onClick={() => switchTab('acoes')} className="goto-btn">
                    Detalhes →
                  </button>
                </div>
                <div className="space-y-2 text-11 leading-snug text-ink-900 flex-1">
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                      Situações Especiais
                    </div>
                    <p>
                      <strong>Camuflagem Leve:</strong> 20% falha. <strong>Total:</strong> 50% falha.
                    </p>
                    <p className="mt-0-5">
                      <strong>Cobertura:</strong> +5 na Defesa (se linha de visão cruzar obstáculo).
                    </p>
                    <p className="mt-0-5">
                      <strong>Flanquear:</strong> +2 em ataques corpo a corpo (lados opostos).
                    </p>
                  </div>
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                      Ferimentos &amp; Morte
                    </div>
                    <p>
                      <strong>Machucado:</strong> menos da metade dos PV totais.
                    </p>
                    <p className="mt-0-5">
                      <strong>Morrendo (0 PV):</strong> inconsciente; 3 turnos morrendo na cena = morte.
                      Medicina DT 20 estabiliza.
                    </p>
                    <p className="mt-0-5">
                      <strong>Perda de Vida (v1.3):</strong> ignora RD.
                    </p>
                  </div>
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                      Interlúdio (até 2 ações)
                    </div>
                    <p>
                      Alimentar-se • Dormir (1x) • Exercitar-se • Ler • Manutenção • Relaxar (1x) •
                      Revisar Caso.
                    </p>
                  </div>
                </div>
              </div>

              {/* PAINEL 3: EQUIPAMENTOS */}
              <div className="shield-panel panel-compact flex flex-col">
                <div className="shield-heading flex items-end justify-between pb-1 mb-3">
                  <h2 className="title-xl">Equipamentos</h2>
                  <button type="button" onClick={() => switchTab('equipamentos')} className="goto-btn">
                    Ver regras →
                  </button>
                </div>
                <div className="space-y-2 text-11 leading-snug text-ink-900 flex-1">
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                      Proficiência em Armas
                    </div>
                    <p>
                      <strong>Simples:</strong> todos usam.
                    </p>
                    <p>
                      <strong>Táticas / Pesadas:</strong> exigem proficiência.
                    </p>
                    <p>
                      <strong>Não proficiente:</strong> sofre{' '}
                      <span className="font-mono font-bold text-crimson">-2d20</span> nos ataques.
                    </p>
                  </div>
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">Empunhadura</div>
                    <p>
                      <strong>Leve:</strong> 1 mão (pode usar Acuidade/Ágil).
                    </p>
                    <p>
                      <strong>Uma Mão:</strong> 1 mão livre.
                    </p>
                    <p>
                      <strong>Duas Mãos:</strong> exige ambas (empunhar = mov.).
                    </p>
                  </div>
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">Regras Rápidas</div>
                    <p>
                      <strong>Ágeis:</strong> permitem usar AGI no lugar de FOR em Luta.
                    </p>
                    <p className="mt-0-5">
                      <strong>Automáticas:</strong> podem disparar rajadas (-1d20 no ataque, +1 dado do
                      mesmo tipo).
                    </p>
                  </div>
                </div>
              </div>

              {/* PAINEL 4: CONDIÇÕES & DTs */}
              <div className="shield-panel panel-compact flex flex-col">
                <div className="shield-heading flex items-end justify-between pb-1 mb-3">
                  <h2 className="title-xl">Condições</h2>
                  <button type="button" onClick={() => switchTab('condicoes')} className="goto-btn">
                    Todas →
                  </button>
                </div>
                <div className="space-y-2 text-11 leading-snug text-ink-900 flex-1">
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                      Tabela de Dificuldades
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-0-5 font-mono text-10">
                      <span>
                        Fácil: <strong>5</strong>
                      </span>
                      <span>
                        Média: <strong>10</strong>
                      </span>
                      <span>
                        Difícil: <strong>15</strong>
                      </span>
                      <span>
                        Muito Dif.: <strong>20</strong>
                      </span>
                      <span>
                        Formidável: <strong>25</strong>
                      </span>
                      <span>
                        Heroica: <strong>30</strong>
                      </span>
                    </div>
                    <p className="mt-0-5 font-mono text-10">
                      Quase Impossível: <strong>35</strong>
                    </p>
                  </div>
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                      Ajuda &amp; Novas Tentativas
                    </div>
                    <p>
                      <strong>Ajuda:</strong> cada ajudante testa (DT 10): sucesso dá{' '}
                      <strong>+1</strong> (+1 extra a cada 10 acima).
                    </p>
                    <p className="mt-0-5">
                      <strong>Novas Tentativas:</strong> em geral não permitido após falha, salvo
                      situações variadas.
                    </p>
                  </div>
                  <div className="shield-card card-sm">
                    <div className="shield-subbar subbar-tag text-10 font-bold mb-1">
                      Condições Críticas (v1.3)
                    </div>
                    <p>
                      <strong>Desprevenido:</strong> -5 Def, -1d20 Refl.
                    </p>
                    <p>
                      <strong>Sangrando:</strong> Vig DT 20 ou 1d6; Med DT 20 estabiliza.
                    </p>
                    <p>
                      <strong>Enlouquecendo:</strong> 3 turnos = insano (Dipl. DT 20).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Second Row: Sanidade & Loucura (linha inteira tambem no desktop) */}
            <div className="shield-panel panel">
              <div className="shield-heading flex items-end justify-between pb-1 mb-3">
                <h2 className="title-lg">Sanidade &amp; Loucura (Escudo 2)</h2>
                <button type="button" onClick={() => switchTab('sanidade')} className="goto-btn">
                  Abrir tabelas 1d20 / 1d10 / 1d6 →
                </button>
              </div>
              <div className="grid-3-sm text-xs">
                <div className="shield-card card-md">
                  <p className="font-bold text-crimson">Perturbado (&lt;50% SAN)</p>
                  <p className="mt-1 text-11 text-ink-800">
                    1ª vez na cena: recebe um efeito de insanidade (Tabela 5.1 — 1d20) sem penalidade
                    mecânica direta.
                  </p>
                </div>
                <div className="shield-card card-md">
                  <p className="font-bold text-ink-950">Inspiração Resoluta</p>
                  <p className="mt-1 text-11 text-ink-800">
                    Quando um personagem morre, o jogador rola <strong>1d10</strong> por rodada para
                    conceder bônus a outro agente.
                  </p>
                </div>
                <div className="shield-card card-md">
                  <p className="font-bold text-ink-950">Loucura Não Letal</p>
                  <p className="mt-1 text-11 text-ink-800">
                    Agente insano continua jogando por um tempo com um efeito severo e irreversível (
                    <strong>1d6</strong>).
                  </p>
                </div>
              </div>
            </div>

            {/* Third Row: Anotacoes do Mestre (linha inteira abaixo) */}
            <div className="shield-panel panel flex flex-col">
              <div className="divider-bottom flex items-center justify-between pb-1 mb-2">
                <h2 className="title-hand">Anotações do Mestre</h2>
                <span
                  className={`font-mono text-10 font-bold text-emerald-700 transition ${
                    notesSavedVisible ? '' : 'opacity-0'
                  }`}
                >
                  Salvo
                </span>
              </div>
              <textarea
                rows={5}
                value={gmNotes}
                onChange={(e) => handleNotesChange(e.target.value)}
                placeholder="Anote nomes de NPCs, pistas, DTs improvisadas..."
                className="notes-input"
                maxLength={MESA_LIMITS.notesMax}
              />
              <div className="mt-1-5 flex items-center justify-between text-10 text-ink-600">
                <span>
                  {saveState === 'saving'
                    ? 'Salvando na sua conta...'
                    : saveState === 'error'
                      ? 'Não foi possível salvar. Tentaremos de novo.'
                      : 'Salvo automaticamente na sua conta'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (gmNotes.trim()) askConfirm('CLEAR_NOTES', () => handleNotesChange(''));
                  }}
                  className="hover-crimson font-bold"
                >
                  Limpar
                </button>
              </div>
            </div>
          </section>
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
