import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  Activity,
  BookOpen,
  Brain,
  Columns4,
  Crosshair,
  Dices,
  LayoutDashboard,
  LogOut,
  Pin,
  Search,
  Swords,
  Users,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeaderMenu } from '../../components/HeaderMenu';
import { useAuth } from '../../contexts/AuthContext';
import logoUrl from '../../assets/images/terminal_da_ordem_logo.webp';
import type { TabId } from './types';

interface ShieldHeaderProps {
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  pinnedCount: number;
  activeTab: TabId;
  onSwitchTab: (tab: TabId) => void;
  onOpenDrawer: (drawer: 'dice' | 'pin') => void;
  onLogout: () => void;
}

export function ShieldHeader({
  searchQuery,
  onSearchQueryChange,
  searchInputRef,
  pinnedCount,
  activeTab,
  onSwitchTab,
  onOpenDrawer,
  onLogout,
}: ShieldHeaderProps) {
  const { user } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen, searchInputRef]);

  return (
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
                  if (searchOpen) onSearchQueryChange('');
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
                    onClick: () => onOpenDrawer('dice'),
                  },
                  {
                    id: 'pin',
                    label: 'Regras Fixadas',
                    icon: <Pin className="icon-md" />,
                    badge: String(pinnedCount),
                    onClick: () => onOpenDrawer('pin'),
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
                    onClick: () => onLogout(),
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
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Pesquisar ações, condições, sanidade 1d20, DT, ajuda, armas... (Ctrl+K)"
              className="search-input"
            />
            <div className="absolute right-2-5 top-half translate-y-center flex items-center gap-1-5">
              {searchQuery && (
                <button
                  type="button"
                  title="Limpar busca"
                  onClick={() => {
                    onSearchQueryChange('');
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
              onClick={() => onOpenDrawer('dice')}
              className="btn-paper inline-flex items-center gap-1-5 px-3 py-1-5 transition"
            >
              <Dices className="icon-md text-crimson" />
              <span>Rolador</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer('pin')}
              className="btn-zinc inline-flex items-center gap-1-5 px-3 py-1-5 font-semibold transition"
            >
              <Pin className="icon-md text-yellow-300" />
              <span>Fixados ({pinnedCount})</span>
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
                onClick={() => onLogout()}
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
            onClick={() => onSwitchTab('overview')}
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          >
            <Columns4 className="icon-sm" />
            <span>Escudo (4 Painéis)</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('acoes')}
            className={`tab-btn ${activeTab === 'acoes' ? 'active' : ''}`}
          >
            <Swords className="icon-sm" />
            <span>Ações &amp; Situações</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('equipamentos')}
            className={`tab-btn ${activeTab === 'equipamentos' ? 'active' : ''}`}
          >
            <Crosshair className="icon-sm" />
            <span>Equipamentos</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('condicoes')}
            className={`tab-btn ${activeTab === 'condicoes' ? 'active' : ''}`}
          >
            <Activity className="icon-sm" />
            <span>Condições</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('sanidade')}
            className={`tab-btn ${activeTab === 'sanidade' ? 'active' : ''}`}
          >
            <Brain className="icon-sm" />
            <span>Sanidade</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('pericias')}
            className={`tab-btn ${activeTab === 'pericias' ? 'active' : ''}`}
          >
            <BookOpen className="icon-sm" />
            <span>Perícias &amp; DT</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('rastreador')}
            className={`tab-btn ${activeTab === 'rastreador' ? 'active' : ''}`}
          >
            <Users className="icon-sm" />
            <span>Rastreador</span>
          </button>
        </nav>
        </div>
      </div>
    </header>
  );
}
