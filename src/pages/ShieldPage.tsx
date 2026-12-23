import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  Activity,
  BookOpen,
  Brain,
  Cloud,
  Columns4,
  Crosshair,
  Dices,
  LayoutDashboard,
  LogOut,
  Pin,
  Plus,
  Search,
  Swords,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { UnofficialNotice } from '../components/UnofficialNotice';
import { useAuth } from '../contexts/AuthContext';
import logoUrl from '../assets/images/terminal_da_ordem_logo.webp';
import { useConfirmDialog } from '../hooks/useConfirmDialog';
import { HeaderMenu } from '../components/HeaderMenu';
import { DiceDrawer } from '../components/DiceDrawer';
import { PinnedDrawer } from '../components/PinnedDrawer';
import { SyncModal } from '../components/SyncModal';
import {
  ACTIONS,
  AMMO_TABLE,
  ARMOR_MODS,
  ARMOR_TABLE,
  CONDITIONS,
  DEFAULT_COMBATANTS,
  EQUIP_RULES,
  INSANITY_TABLE,
  INSPIRATION_TABLE,
  INTERLUDE_ACTIONS,
  MANEUVERS,
  NON_LETHAL_TABLE,
  SEARCH_INDEX,
  SITUATIONS,
  SKILLS,
  TRACKER_CONDITIONS,
  WEAPON_MODS,
  WEAPONS,
  type Combatant,
  type MesaPayload,
  type RollRecord,
} from '../data/shieldData';

type TabId = 'overview' | 'acoes' | 'equipamentos' | 'condicoes' | 'sanidade' | 'pericias' | 'rastreador';
type WeaponFilter = 'Todas' | 'Simples' | 'Tática' | 'Pesada';
type SkillAttrFilter = 'ALL' | 'AGI' | 'FOR' | 'INT' | 'PRE' | 'VIG';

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

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

function renderHighlighted(text: string, query: string): ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, idx) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={idx} className="highlight-mark">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function ShieldPage() {
  const { user, logout } = useAuth();
  const { askConfirm, confirmDialog } = useConfirmDialog();

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCat, setSearchCat] = useState('all');
  const [weaponFilter, setWeaponFilter] = useState<WeaponFilter>('Todas');
  const [condFilter, setCondFilter] = useState('Todas');
  const [skillAttr, setSkillAttr] = useState<SkillAttrFilter>('ALL');
  const [trainedOnly, setTrainedOnly] = useState(false);

  const [pinnedIds, setPinnedIds] = useState<string[]>(() => safeGet('op_v13_pins', []));
  const [combatants, setCombatants] = useState<Combatant[]>(() =>
    safeGet('op_v13_combatants', DEFAULT_COMBATANTS),
  );
  const [turnIndex, setTurnIndex] = useState(0);
  const [round, setRound] = useState(1);
  const [rollHistory, setRollHistory] = useState<RollRecord[]>(() => safeGet('op_v13_rolls', []));
  const [gmNotes, setGmNotes] = useState<string>(() => safeGet('op_v13_notes', ''));
  const [notesSavedVisible, setNotesSavedVisible] = useState(false);

  const [lastRoll, setLastRoll] = useState<RollRecord | null>(null);
  const [rollPulseKey, setRollPulseKey] = useState(0);
  const [insanityResult, setInsanityResult] = useState<string | null>(null);
  const [inspirationResult, setInspirationResult] = useState<string | null>(null);
  const [nonLethalResult, setNonLethalResult] = useState<string | null>(null);

  const [openDrawer, setOpenDrawer] = useState<'none' | 'dice' | 'pin'>('none');
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Formulário de novo combatente
  const [cName, setCName] = useState('');
  const [cInit, setCInit] = useState('15');
  const [cHp, setCHp] = useState('45');
  const [cPe, setCPe] = useState('10');
  const [cSan, setCSan] = useState('20');

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);
  const toastTimerRef = useRef<number | null>(null);
  const notesTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2000);
  }, []);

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

  const togglePin = (id: string) => {
    setPinnedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      safeSet('op_v13_pins', next);
      showToast(exists ? 'Removido dos fixados' : 'Regra fixada');
      return next;
    });
  };

  const renderPinButton = (id: string) => {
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
  };

  const recordRoll = (label: string, total: number, detail: string) => {
    const entry: RollRecord = { label, total, detail };
    setLastRoll(entry);
    setRollPulseKey((k) => k + 1);
    setRollHistory((prev) => {
      const next = [entry, ...prev].slice(0, 15);
      safeSet('op_v13_rolls', next);
      return next;
    });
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

  const handleNotesChange = (value: string) => {
    setGmNotes(value);
    safeSet('op_v13_notes', value);
    setNotesSavedVisible(true);
    if (notesTimerRef.current) window.clearTimeout(notesTimerRef.current);
    notesTimerRef.current = window.setTimeout(() => setNotesSavedVisible(false), 1100);
  };

  const updateCombatants = (updater: (prev: Combatant[]) => Combatant[]) => {
    setCombatants((prev) => {
      const next = updater(prev);
      safeSet('op_v13_combatants', next);
      return next;
    });
  };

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
    if (typeof data.notes === 'string') {
      setGmNotes(data.notes);
      safeSet('op_v13_notes', data.notes);
    }
    if (Array.isArray(data.combatants)) {
      setCombatants(data.combatants);
      safeSet('op_v13_combatants', data.combatants);
    }
    if (typeof data.turnIndex === 'number') setTurnIndex(data.turnIndex);
    if (typeof data.round === 'number') setRound(Math.max(1, data.round));
    if (Array.isArray(data.pinnedIds)) {
      setPinnedIds(data.pinnedIds);
      safeSet('op_v13_pins', data.pinnedIds);
    }
    if (Array.isArray(data.rollHistory)) {
      setRollHistory(data.rollHistory);
      safeSet('op_v13_rolls', data.rollHistory);
    }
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

  const effectiveTurnIndex = combatants.length > 0 && turnIndex < combatants.length ? turnIndex : 0;

  return (
    <div className="app-shell">
      {/* Top Dark Frame Header */}
      <header className="site-header">
        <div className="container py-3">
          <div className="header-bar">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2-5 min-w-0">
                <div className="logo-mark">
                  <img src={logoUrl} alt="Logo Terminal da Ordem" className="logo-mark-img" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="site-title">Terminal da Ordem</h1>
                    <span className="version-badge header-version">v1.3</span>
                  </div>
                  <p className="header-tagline truncate text-11 text-zinc-400">
                    Escudo do Mestre • Ordem Paranormal RPG
                  </p>
                </div>
              </div>

              <div className="header-actions-mobile">
                <button
                  type="button"
                  onClick={() => {
                    if (searchOpen) setSearchQuery('');
                    setSearchOpen((v) => !v);
                  }}
                  className="btn-zinc-flat"
                  aria-label={searchOpen ? 'Fechar busca' : 'Abrir busca'}
                  aria-expanded={searchOpen}
                >
                  {searchOpen ? <X className="icon-md" /> : <Search className="icon-md" />}
                </button>
                <HeaderMenu
                  user={{
                    name: user?.displayName || user?.email || 'Mestre',
                    photoUrl: user?.photoURL,
                    initial: (user?.displayName || user?.email || 'M').charAt(0).toUpperCase(),
                    to: '/dashboard',
                  }}
                  items={[
                    {
                      id: 'dice',
                      label: 'Rolador de Dados',
                      icon: <Dices className="icon-md" />,
                      onClick: () => setOpenDrawer('dice'),
                    },
                    {
                      id: 'pin',
                      label: 'Regras Fixadas',
                      icon: <Pin className="icon-md" />,
                      badge: String(pinnedIds.length),
                      onClick: () => setOpenDrawer('pin'),
                    },
                    {
                      id: 'dashboard',
                      label: 'Dashboard do Mestre',
                      icon: <LayoutDashboard className="icon-md" />,
                      to: '/dashboard',
                    },
                    {
                      id: 'logout',
                      label: 'Sair da conta',
                      icon: <LogOut className="icon-md" />,
                      tone: 'danger',
                      onClick: () => askConfirm('LOGOUT', logout),
                    },
                  ]}
                />
              </div>
            </div>

            {/* Global Search Bar */}
            <div className={`search-box ${searchOpen || searchQuery ? '' : 'search-box--collapsed'}`}>
              <Search className="icon-md pointer-events-none absolute left-3 top-half translate-y-center text-ink-700" />
              <input
                ref={searchInputRef}
                type="text"
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar ações, condições, sanidade 1d20, DT, ajuda, armas... (Ctrl+K)"
                className="search-input"
              />
              <div className="absolute right-2-5 top-half translate-y-center flex items-center gap-1-5">
                {searchQuery && (
                  <button
                    type="button"
                    title="Limpar busca"
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                    className="icon-btn-muted p-1"
                  >
                    <X className="icon-sm" />
                  </button>
                )}
                <kbd className="kbd-hint">Ctrl+K</kbd>
              </div>
            </div>

            {/* Right Quick Actions */}
            <div className="header-actions-desktop">
              <button
                type="button"
                onClick={() => setOpenDrawer('dice')}
                className="btn-paper inline-flex items-center gap-1-5 px-3 py-1-5 transition"
              >
                <Dices className="icon-md text-crimson" />
                <span>Rolador</span>
              </button>
              <button
                type="button"
                onClick={() => setOpenDrawer('pin')}
                className="btn-zinc inline-flex items-center gap-1-5 px-3 py-1-5 font-semibold transition"
              >
                <Pin className="icon-md text-yellow-300" />
                <span>Fixados ({pinnedIds.length})</span>
              </button>
              {/* Link de Sync mantido comentado para uso futuro
              <button
                type="button"
                onClick={() => setSyncModalOpen(true)}
                className="btn-zinc inline-flex items-center gap-1-5 px-3 py-1-5 font-semibold transition"
                title="Sincronizar mesa.json com GitHub"
              >
                <Cloud className="icon-md text-yellow-300" />
                <span>Sync</span>
              </button>
              */}
              <div className="header-user-bar">
                <Link
                  to="/dashboard"
                  className="header-user-link"
                  title="Abrir Dashboard do Mestre"
                >
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName ? `Foto de ${user.displayName}` : 'Foto do usuário'}
                      className="header-user-avatar"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="header-user-avatar-fallback" aria-hidden="true">
                      {(user?.displayName || user?.email || 'M').charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span className="header-user-name">{user?.displayName || user?.email || 'Mestre'}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => askConfirm('LOGOUT', logout)}
                  className="btn-zinc inline-flex items-center gap-1 px-2-5 py-1-5 font-semibold transition"
                  title="Sair da conta Google"
                >
                  <LogOut className="icon-sm" />
                  <span>Sair</span>
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="tabs-fade mt-3">
          <nav
            className="scrollbar-thin flex items-center gap-1-5 overflow-x-auto pb-0-5"
            aria-label="Painéis do escudo"
          >
            <button
              type="button"
              onClick={() => switchTab('overview')}
              className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            >
              <Columns4 className="icon-sm" />
              <span>Escudo (4 Painéis)</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('acoes')}
              className={`tab-btn ${activeTab === 'acoes' ? 'active' : ''}`}
            >
              <Swords className="icon-sm" />
              <span>Ações &amp; Situações</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('equipamentos')}
              className={`tab-btn ${activeTab === 'equipamentos' ? 'active' : ''}`}
            >
              <Crosshair className="icon-sm" />
              <span>Equipamentos</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('condicoes')}
              className={`tab-btn ${activeTab === 'condicoes' ? 'active' : ''}`}
            >
              <Activity className="icon-sm" />
              <span>Condições</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('sanidade')}
              className={`tab-btn ${activeTab === 'sanidade' ? 'active' : ''}`}
            >
              <Brain className="icon-sm" />
              <span>Sanidade</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('pericias')}
              className={`tab-btn ${activeTab === 'pericias' ? 'active' : ''}`}
            >
              <BookOpen className="icon-sm" />
              <span>Perícias &amp; DT</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('rastreador')}
              className={`tab-btn ${activeTab === 'rastreador' ? 'active' : ''}`}
            >
              <Users className="icon-sm" />
              <span>Rastreador</span>
            </button>
          </nav>
          </div>
        </div>
      </header>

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
                        {renderPinButton(m.id)}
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
              />
              <div className="mt-1-5 flex items-center justify-between text-10 text-ink-600">
                <span>Salvo automaticamente no navegador</span>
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

        {/* TAB 2: AÇÕES, SITUAÇÕES, MANOBRAS & INTERLÚDIO */}
        {activeTab === 'acoes' && (
          <section className="space-y-5">
            <div className="shield-panel panel-responsive">
              <h2 className="shield-heading title-xl pb-1 mb-4">Ações &amp; Situações Especiais</h2>
              <div className="card-grid">
                {ACTIONS.map((a) => (
                  <div key={a.id} className="shield-card card">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="shield-subbar subbar-tag inline-block text-9 font-bold">
                          {a.type}
                        </span>
                        <h4 className="card-title mt-1">{a.name}</h4>
                      </div>
                      {renderPinButton(a.id)}
                    </div>
                    <p className="card-text mt-1-5 leading-snug">{a.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="shield-panel panel-responsive">
              <h3 className="shield-heading title-lg pb-1 mb-3">Situações Especiais &amp; Ferimentos</h3>
              <div className="shield-card table-wrap mb-3">
                <table className="data-table">
                  <thead className="shield-subbar data-table-head">
                    <tr>
                      <th className="cell">Situação</th>
                      <th className="cell font-mono">Efeito</th>
                      <th className="cell">Observação</th>
                    </tr>
                  </thead>
                  <tbody className="data-table-body">
                    <tr className="data-row">
                      <td className="cell font-bold">Camuflagem Leve</td>
                      <td className="cell font-mono text-crimson font-bold">20% falha</td>
                      <td className="cell">1–2 no 1d10 (neblina, folhagem, penumbra).</td>
                    </tr>
                    <tr className="data-row">
                      <td className="cell font-bold">Camuflagem Total</td>
                      <td className="cell font-mono text-crimson font-bold">50% falha</td>
                      <td className="cell">1–5 no 1d10 (escuridão total, alvo cego).</td>
                    </tr>
                    <tr className="data-row">
                      <td className="cell font-bold">Cobertura</td>
                      <td className="cell font-mono text-emerald-800 font-bold">+5 Defesa</td>
                      <td className="cell">Linha de visão cruza obstáculo (parede, carro, árvore).</td>
                    </tr>
                    <tr className="data-row">
                      <td className="cell font-bold">Flanquear</td>
                      <td className="cell font-mono text-emerald-800 font-bold">+2 Ataque</td>
                      <td className="cell">Apenas corpo a corpo, em lados opostos ao alvo.</td>
                    </tr>
                    <tr className="data-row">
                      <td className="cell font-bold">Caído</td>
                      <td className="cell font-mono font-bold">-5 CaC / +5 Dist.</td>
                      <td className="cell">Levantar exige ação de movimento.</td>
                    </tr>
                    <tr className="data-row">
                      <td className="cell font-bold">Perda de Vida (v1.3)</td>
                      <td className="cell font-mono text-crimson font-bold">Ignora RD</td>
                      <td className="cell">Reduz PV diretamente sem ser afetada por RD.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="card-grid">
                {SITUATIONS.map((s) => (
                  <div key={s.id} className="shield-card card">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="card-title-accent">{s.name}</h4>
                      {renderPinButton(s.id)}
                    </div>
                    <p className="card-text mt-1 leading-snug">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="shield-panel panel-responsive">
              <h3 className="shield-heading title-lg pb-1 mb-3">Manobras de Combate (Luta oposto)</h3>
              <div className="card-grid">
                {MANEUVERS.map((m) => (
                  <div key={m.id} className="shield-card card">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="card-title">{m.name}</h4>
                      {renderPinButton(m.id)}
                    </div>
                    <p className="card-text mt-1 leading-snug">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="shield-panel panel-responsive">
              <div className="shield-heading flex flex-wrap items-center justify-between gap-2 pb-1 mb-3">
                <h3 className="title-lg">Interlúdio</h3>
                <span className="font-sans text-11 font-bold text-ink-800 mb-1">
                  Cada personagem faz até 2 ações
                </span>
              </div>
              <div className="card-grid">
                {INTERLUDE_ACTIONS.map((i) => (
                  <div key={i.id} className="shield-card card">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="card-title">{i.name}</h4>
                        <span className="text-10 font-bold text-crimson">{i.tag}</span>
                      </div>
                      {renderPinButton(i.id)}
                    </div>
                    <p className="card-text mt-1 leading-snug">{i.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TAB 3: EQUIPAMENTOS */}
        {activeTab === 'equipamentos' && (
          <section className="space-y-5">
            <div className="shield-panel panel-responsive">
              <h2 className="shield-heading title-xl pb-1 mb-3">Equipamentos &amp; Regras de Armas</h2>
              <div className="card-grid">
                {EQUIP_RULES.map((e) => (
                  <div key={e.id} className="shield-card card">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="card-title">{e.name}</h4>
                      {renderPinButton(e.id)}
                    </div>
                    <p className="card-text mt-1 leading-snug">{e.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="shield-panel panel-responsive">
              <div className="shield-heading heading-split gap-2 pb-1-5 mb-3">
                <h3 className="title-lg">Tabela 3.3: Armas</h3>
                <div className="flex flex-wrap gap-1 font-sans mb-1">
                  {(['Todas', 'Simples', 'Tática', 'Pesada'] as WeaponFilter[]).map((wf) => (
                    <button
                      key={wf}
                      type="button"
                      onClick={() => setWeaponFilter(wf)}
                      className={`chip chip--11 chip--bold chip--deep ${
                        weaponFilter === wf ? 'is-active' : ''
                      }`}
                    >
                      {wf === 'Tática' ? 'Táticas' : wf === 'Pesada' ? 'Pesadas' : wf}
                    </button>
                  ))}
                </div>
              </div>
              <div className="shield-card table-wrap">
                <table className="data-table">
                  <thead className="shield-subbar data-table-head">
                    <tr>
                      <th className="cell">Arma</th>
                      <th className="cell-sm">Prof. / Emp.</th>
                      <th className="cell-sm text-center font-mono">Cat.</th>
                      <th className="cell-sm text-center font-mono">Dano</th>
                      <th className="cell-sm text-center font-mono">Crítico</th>
                      <th className="cell-sm text-center">Alcance</th>
                      <th className="cell-sm text-center font-mono">Tipo</th>
                      <th className="cell-sm text-center font-mono">Esp.</th>
                    </tr>
                  </thead>
                  <tbody className="data-table-body">
                    {filteredWeapons.map((w) => (
                      <tr key={w.id} className="data-row">
                        <td className="cell font-bold text-ink-950 whitespace-nowrap">{w.name}</td>
                        <td className="cell-sm text-11 text-ink-700 whitespace-nowrap">
                          {w.prof} • {w.emp}
                        </td>
                        <td className="cell-sm text-center font-mono font-bold">{w.cat}</td>
                        <td className="cell-sm text-center font-mono font-bold text-crimson">
                          {w.dmg}
                        </td>
                        <td className="cell-sm text-center font-mono">{w.crit}</td>
                        <td className="cell-sm text-center">{w.range}</td>
                        <td className="cell-sm text-center font-mono font-bold">{w.type}</td>
                        <td className="cell-sm text-center font-mono">{w.sp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-10 text-ink-700">
                Tipos: <strong>C</strong> Corte • <strong>I</strong> Impacto • <strong>P</strong>{' '}
                Perfuração • <strong>B</strong> Balístico. Ataque desarmado: 1d3 não letal (leve). Arma
                improvisada: -1d20 no ataque, 1d6 (uma mão).
              </p>
            </div>

            <div className="grid-2-lg">
              <div className="shield-panel panel">
                <h3 className="shield-heading title-lg pb-1 mb-3">Tabela 3.4: Munições</h3>
                <div className="shield-card table-wrap">
                  <table className="data-table">
                    <thead className="shield-subbar data-table-head">
                      <tr>
                        <th className="cell">Munição</th>
                        <th className="cell-sm text-center font-mono">Categoria</th>
                        <th className="cell-sm text-center font-mono">Espaços</th>
                      </tr>
                    </thead>
                    <tbody className="data-table-body">
                      {AMMO_TABLE.map(([name, cat, sp]) => (
                        <tr key={name} className="data-row">
                          <td className="cell font-bold">{name}</td>
                          <td className="cell-sm text-center font-mono">{cat}</td>
                          <td className="cell-sm text-center font-mono">{sp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="shield-panel panel">
                <h3 className="shield-heading title-lg pb-1 mb-3">Tabela 3.6: Proteções</h3>
                <div className="shield-card table-wrap">
                  <table className="data-table">
                    <thead className="shield-subbar data-table-head">
                      <tr>
                        <th className="cell">Proteção</th>
                        <th className="cell-sm text-center font-mono">Defesa</th>
                        <th className="cell-sm text-center font-mono">Categoria</th>
                        <th className="cell-sm text-center font-mono">Espaços</th>
                      </tr>
                    </thead>
                    <tbody className="data-table-body">
                      {ARMOR_TABLE.map(([name, def, cat, sp]) => (
                        <tr key={name} className="data-row">
                          <td className="cell font-bold">{name}</td>
                          <td className="cell-sm text-center font-mono font-bold text-emerald-800">
                            {def}
                          </td>
                          <td className="cell-sm text-center font-mono">{cat}</td>
                          <td className="cell-sm text-center font-mono">{sp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-10 text-ink-700">
                  Escudos contam como proteção pesada para proficiência.
                </p>
              </div>
            </div>

            <div className="grid-2-lg">
              <div className="shield-panel panel">
                <h3 className="shield-heading title-lg pb-1 mb-3">Modificações para Armas</h3>
                <div className="shield-card table-wrap">
                  <table className="data-table">
                    <thead className="shield-subbar data-table-head">
                      <tr>
                        <th className="cell">Modificação</th>
                        <th className="cell-sm">Uso</th>
                        <th className="cell">Efeito</th>
                      </tr>
                    </thead>
                    <tbody className="data-table-body">
                      {WEAPON_MODS.map(([name, use, effect]) => (
                        <tr key={name} className="data-row">
                          <td className="cell font-bold whitespace-nowrap">{name}</td>
                          <td className="cell-sm text-10 text-ink-600 whitespace-nowrap">{use}</td>
                          <td className="cell">{effect}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-10 text-ink-700">
                  Cada modificação aumenta a categoria do item em +1.
                </p>
              </div>

              <div className="shield-panel panel">
                <h3 className="shield-heading title-lg pb-1 mb-3">Modificações para Proteções</h3>
                <div className="shield-card table-wrap">
                  <table className="data-table">
                    <thead className="shield-subbar data-table-head">
                      <tr>
                        <th className="cell">Modificação</th>
                        <th className="cell">Efeito</th>
                      </tr>
                    </thead>
                    <tbody className="data-table-body">
                      {ARMOR_MODS.map(([name, effect]) => (
                        <tr key={name} className="data-row">
                          <td className="cell font-bold whitespace-nowrap">{name}</td>
                          <td className="cell">{effect}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-10 text-ink-700">
                  Nota: As tabelas de <em>Equipamentos Gerais</em> e <em>Estatísticas de Objetos</em>{' '}
                  ainda aguardam inclusão complementar.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: CONDIÇÕES */}
        {activeTab === 'condicoes' && (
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
                      {renderPinButton(c.id)}
                    </div>
                    <p className="card-text mt-1-5 leading-snug">{c.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TAB 5: SANIDADE */}
        {activeTab === 'sanidade' && (
          <section className="space-y-5">
            <div className="shield-panel panel-responsive">
              <h2 className="shield-heading title-xl pb-1 mb-4">Sanidade — Insanidade &amp; Loucura</h2>
              <div className="grid-3-sm text-xs">
                <div className="shield-card card">
                  <div className="shield-subbar subbar-tag-wide text-10 font-bold mb-1-5">
                    Perturbado
                  </div>
                  <p className="leading-relaxed text-ink-900">
                    Se estiver com menos da metade de sua Sanidade total, você está perturbado. Na
                    primeira vez que isso acontece em uma cena, recebe um efeito de insanidade (Tabela
                    5.1), que não possui consequências mecânicas, mas afeta sua interpretação.
                  </p>
                </div>
                <div className="shield-card card">
                  <div className="shield-subbar subbar-tag-wide text-10 font-bold mb-1-5">
                    Enlouquecendo (v1.3)
                  </div>
                  <p className="leading-relaxed text-ink-900">
                    Se for reduzido a Sanidade 0, adquire <em>enlouquecendo</em>. Se iniciar três
                    turnos enlouquecendo na mesma cena (não necessariamente consecutivos), sucumbe à
                    loucura e fica insano (torna-se um NPC sob controle do mestre). Encerrada com teste
                    de <strong>Diplomacia (DT 20, +5 por vez acalmado na cena)</strong> ou qualquer
                    efeito que cure pelo menos 1 de Sanidade.
                  </p>
                </div>
                <div className="shield-card card">
                  <div className="shield-subbar subbar-tag-wide text-10 font-bold mb-1-5">
                    Perdas Permanentes
                  </div>
                  <p className="leading-relaxed text-ink-900">
                    Quando você conjura um ritual, existe uma chance de perder Sanidade
                    permanentemente. Além disso, quando você transcende, não ganha Sanidade por aquele
                    NEX.
                  </p>
                </div>
              </div>
            </div>

            <div className="shield-panel panel-responsive">
              <div className="shield-heading flex flex-wrap items-center justify-between gap-2 pb-1-5 mb-3">
                <h3 className="title-lg">Tabela 5.1: Efeitos de Insanidade (1d20)</h3>
                <button
                  type="button"
                  onClick={() => {
                    const r = rollDie(20);
                    const [, text] = INSANITY_TABLE[r - 1];
                    setInsanityResult(`1d20 → ${r}: ${text}`);
                    recordRoll('Efeito de Insanidade (1d20)', r, `${text.slice(0, 40)}...`);
                  }}
                  className="btn-dark font-sans mb-1 inline-flex items-center gap-1-5 px-3 py-1 transition"
                >
                  <Dices className="icon-sm" />
                  <span>Rolar 1d20</span>
                </button>
              </div>
              {insanityResult && <div className="shield-card roll-result">{insanityResult}</div>}
              <div className="shield-card table-wrap">
                <table className="data-table">
                  <thead className="shield-subbar data-table-head">
                    <tr>
                      <th className="cell w-14 font-mono">1d20</th>
                      <th className="cell">Efeito de Insanidade</th>
                    </tr>
                  </thead>
                  <tbody className="data-table-body">
                    {INSANITY_TABLE.map(([n, text]) => (
                      <tr key={n} className="data-row-fade">
                        <td className="cell font-mono font-bold text-crimson">{n}</td>
                        <td className="cell text-ink-900">{text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid-2-lg">
              <div className="shield-panel panel-responsive">
                <div className="shield-heading flex flex-wrap items-center justify-between gap-2 pb-1-5 mb-3">
                  <h3 className="title-lg">Inspiração Resoluta (1d10)</h3>
                  <button
                    type="button"
                    onClick={() => {
                      const r = rollDie(10);
                      const entry = INSPIRATION_TABLE.find((x) => r >= x.min && r <= x.max)!;
                      setInspirationResult(`1d10 → ${r} (${entry.name}): ${entry.text}`);
                      recordRoll('Inspiração Resoluta (1d10)', r, entry.name);
                    }}
                    className="btn-dark font-sans mb-1 inline-flex items-center gap-1-5 px-3 py-1 transition"
                  >
                    <Dices className="icon-sm" />
                    <span>Rolar 1d10</span>
                  </button>
                </div>
                <p className="card-text mb-3">
                  Quando um personagem morre, seu jogador pode rolar 1d10 no início de cada rodada até
                  o final da cena e fornecer o bônus para outro personagem à escolha.
                </p>
                {inspirationResult && (
                  <div className="shield-card roll-result">{inspirationResult}</div>
                )}
                <div className="space-y-2">
                  {INSPIRATION_TABLE.map((i) => (
                    <div key={i.range} className="shield-card card-md">
                      <div className="flex items-center gap-2">
                        <span className="shield-subbar subbar-tag font-mono text-10 font-bold">
                          {i.range}
                        </span>
                        <h4 className="card-title">{i.name}</h4>
                      </div>
                      <p className="card-text mt-1">{i.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="shield-panel panel-responsive">
                <div className="shield-heading flex flex-wrap items-center justify-between gap-2 pb-1-5 mb-3">
                  <h3 className="title-lg">Loucura Não Letal (1d6)</h3>
                  <button
                    type="button"
                    onClick={() => {
                      const r = rollDie(6);
                      const entry = NON_LETHAL_TABLE[r - 1];
                      setNonLethalResult(`1d6 → ${r} (${entry.name}): ${entry.text}`);
                      recordRoll('Loucura Não Letal (1d6)', r, entry.name);
                    }}
                    className="btn-dark font-sans mb-1 inline-flex items-center gap-1-5 px-3 py-1 transition"
                  >
                    <Dices className="icon-sm" />
                    <span>Rolar 1d6</span>
                  </button>
                </div>
                <p className="card-text mb-3">
                  O personagem insano continua sob controle do jogador com um efeito severo e
                  irreversível. Role 1d6 para determinar:
                </p>
                {nonLethalResult && <div className="shield-card roll-result">{nonLethalResult}</div>}
                <div className="space-y-2">
                  {NON_LETHAL_TABLE.map((n) => (
                    <div key={n.roll} className="shield-card card-md">
                      <div className="flex items-center gap-2">
                        <span className="shield-subbar subbar-tag font-mono text-10 font-bold">
                          {n.roll}
                        </span>
                        <h4 className="card-title">{n.name}</h4>
                      </div>
                      <p className="card-text mt-1">{n.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 6: PERÍCIAS, DT, AJUDA & NOVAS TENTATIVAS */}
        {activeTab === 'pericias' && (
          <section className="space-y-4">
            <div className="grid-3-lg">
              <div className="shield-panel panel">
                <h3 className="shield-heading title-lg pb-1 mb-2-5">Tabela de Dificuldades</h3>
                <table className="shield-card data-table">
                  <thead className="shield-subbar data-table-head">
                    <tr>
                      <th className="cell-md">Tarefa</th>
                      <th className="cell-md font-mono">DT</th>
                      <th className="cell-md">Exemplo</th>
                    </tr>
                  </thead>
                  <tbody className="data-table-body">
                    <tr>
                      <td className="cell-md font-semibold">Fácil</td>
                      <td className="cell-md font-mono font-bold">5</td>
                      <td className="cell-md">Escutar conversa através da porta (Percepção)</td>
                    </tr>
                    <tr>
                      <td className="cell-md font-semibold">Média</td>
                      <td className="cell-md font-mono font-bold">10</td>
                      <td className="cell-md">Subir em barranco (Atletismo)</td>
                    </tr>
                    <tr>
                      <td className="cell-md font-semibold">Difícil</td>
                      <td className="cell-md font-mono font-bold">15</td>
                      <td className="cell-md">Montar acampamento improvisado (Sobrevivência)</td>
                    </tr>
                    <tr>
                      <td className="cell-md font-semibold">Muito Difícil</td>
                      <td className="cell-md font-mono font-bold">20</td>
                      <td className="cell-md">Estabilizar morrendo (Medicina) / Acalmar</td>
                    </tr>
                    <tr>
                      <td className="cell-md font-semibold">Formidável</td>
                      <td className="cell-md font-mono font-bold">25</td>
                      <td className="cell-md">Hackear servidor do Pentágono (Tecnologia)</td>
                    </tr>
                    <tr>
                      <td className="cell-md font-semibold">Heroica</td>
                      <td className="cell-md font-mono font-bold">30</td>
                      <td className="cell-md">Decifrar pergaminho em ritual ancestral (Ocultismo)</td>
                    </tr>
                    <tr>
                      <td className="cell-md font-semibold">Quase Impossível</td>
                      <td className="cell-md font-mono font-bold">35</td>
                      <td className="cell-md">Convencer inimigo a ajudar (Diplomacia)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="shield-panel panel">
                <h3 className="shield-heading title-lg pb-1 mb-2-5">Novas Tentativas</h3>
                <p className="body-text leading-relaxed">
                  Em geral, você <strong>não pode</strong> tentar novamente um teste no qual tenha
                  falhado. Por exemplo, se falhou em Tecnologia para hackear um computador, não tem
                  mais o conhecimento necessário.
                </p>
                <p className="body-text mt-2 leading-relaxed">
                  Porém, às vezes o mestre pode deixar tentar novamente gastando mais tempo, variando
                  possibilidades ou sofrendo penalidades. Ex.: forçar uma porta com Atletismo aumenta a
                  DT em <strong>+5</strong> a cada falha (15 → 20 → 25).
                </p>
              </div>

              <div className="shield-panel panel">
                <h3 className="shield-heading title-lg pb-1 mb-2-5">Ajuda</h3>
                <p className="body-text leading-relaxed">
                  Os personagens trabalham juntos para realizar uma tarefa. Nesse caso, um personagem é
                  o <strong>líder</strong> (geralmente o de maior bônus) e os outros são{' '}
                  <strong>ajudantes</strong>.
                </p>
                <p className="body-text mt-2 leading-relaxed">
                  Cada ajudante faz um teste (DT 10) da mesma perícia (ou outra que faça sentido). Cada
                  ajudante que passar concede ao líder <strong>+1</strong>, com{' '}
                  <strong>+1 adicional para cada 10 pontos</strong> acima da DT (20 = +2, 30 = +3...).
                  Após os ajudantes, o líder faz o teste final com os bônus.
                </p>
              </div>
            </div>

            <div className="shield-panel panel-responsive">
              <div className="shield-heading heading-split gap-3 pb-2 mb-3">
                <h3 className="title-lg">As 28 Perícias</h3>
                <div className="flex flex-wrap gap-1-5 font-sans mb-1">
                  {(['ALL', 'AGI', 'FOR', 'INT', 'PRE', 'VIG'] as SkillAttrFilter[]).map((attr) => (
                    <button
                      key={attr}
                      type="button"
                      onClick={() => setSkillAttr(attr)}
                      className={`chip chip--12 chip--bold ${skillAttr === attr ? 'is-active' : ''}`}
                    >
                      {attr === 'ALL' ? 'Todas' : attr}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setTrainedOnly((v) => !v)}
                    className={`chip chip--12 chip--bold chip--crimson ${
                      trainedOnly ? 'is-active' : ''
                    }`}
                  >
                    Só Treinadas
                  </button>
                </div>
              </div>
              <div className="shield-card table-wrap">
                <table className="data-table">
                  <thead className="shield-subbar data-table-head">
                    <tr>
                      <th className="cell-tall">Perícia</th>
                      <th className="cell-tall-sm">Atrib.</th>
                      <th className="cell-tall-sm text-center">Trein.?</th>
                      <th className="cell-tall-sm text-center">Carga?</th>
                      <th className="cell-tall-sm text-center">Kit?</th>
                      <th className="cell-tall">Uso Rápido / DT</th>
                    </tr>
                  </thead>
                  <tbody className="data-table-body">
                    {filteredSkills.map((s) => (
                      <tr key={s.name} className="data-row">
                        <td className="cell-tall font-bold text-ink-950 whitespace-nowrap">
                          {s.name}
                        </td>
                        <td className="cell-tall-sm font-mono font-bold text-crimson">{s.attr}</td>
                        <td className="cell-tall-sm text-center font-bold">
                          {s.trained ? 'Sim' : '—'}
                        </td>
                        <td className="cell-tall-sm text-center">{s.load ? 'Sim' : '—'}</td>
                        <td className="cell-tall-sm text-center">{s.kit ? 'Sim' : '—'}</td>
                        <td className="cell-tall text-ink-800">{s.use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* TAB 7: RASTREADOR DE MESA */}
        {activeTab === 'rastreador' && (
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
        )}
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
            setRollHistory([]);
            safeSet('op_v13_rolls', []);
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

      {toastMsg && <div className="toast">{toastMsg}</div>}

      {confirmDialog}
    </div>
  );
}
