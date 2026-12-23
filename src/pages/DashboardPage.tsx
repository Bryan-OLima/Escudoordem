import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, LogOut, Shield, Trash2 } from 'lucide-react';
import { HeaderMenu } from '../components/HeaderMenu';
import { UnofficialNotice } from '../components/UnofficialNotice';
import { useAuth } from '../contexts/AuthContext';
import { useMesa } from '../contexts/MesaContext';
import logoUrl from '../assets/images/terminal_da_ordem_logo.webp';
import { useConfirmDialog } from '../hooks/useConfirmDialog';

export function DashboardPage() {
  const { user, logout } = useAuth();
  const { askConfirm, confirmDialog } = useConfirmDialog();
  const {
    notes: gmNotes,
    combatants,
    pinnedIds,
    rollHistory,
    updateRolls,
    flush,
    deleteAllData,
  } = useMesa();
  const [feedback, setFeedback] = useState<string | null>(null);

  const logoutAndSave = async () => {
    await flush();
    await logout();
  };

  const displayName = user?.displayName || 'Mestre da Ordem';
  const email = user?.email || 'Conta Google conectada';
  const initial = (user?.displayName || user?.email || 'M').charAt(0).toUpperCase();
  const noteLines = gmNotes.trim() ? gmNotes.trim().split(/\r?\n/).length : 0;

  const notify = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 2200);
  };

  const handleExportBackup = () => {
    const payload = {
      version: '1.3',
      exportedAt: new Date().toISOString(),
      notes: gmNotes,
      combatants,
      pinnedIds,
      rollHistory,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'escudo-mestre-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    notify('Backup exportado');
  };

  const handleDeleteAllData = async () => {
    try {
      await deleteAllData();
      notify('Seus dados foram excluídos');
    } catch {
      notify('Não foi possível excluir agora. Tente novamente.');
    }
  };

  const handleClearRolls = () => {
    updateRolls(() => []);
    notify('Histórico de rolagens limpo');
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container py-3">
          <div className="header-bar">
            <div className="flex items-center justify-between gap-3">
              <Link to="/" className="dashboard-header-link" title="Voltar ao Escudo do Mestre">
                <div className="logo-mark">
                  <img src={logoUrl} alt="Logo Terminal da Ordem" className="logo-mark-img" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="site-title">Terminal da Ordem</h1>
                    <span className="version-badge header-version">v1.3</span>
                  </div>
                  <p className="header-tagline truncate text-11 text-zinc-400">
                    Escudo do Mestre • Dashboard e gestão da mesa
                  </p>
                </div>
              </Link>

              <div className="header-actions-mobile">
                <HeaderMenu
                  user={{ name: displayName, photoUrl: user?.photoURL, initial }}
                  items={[
                    {
                      id: 'shield',
                      label: 'Voltar ao Escudo',
                      icon: <ArrowLeft className="icon-md" />,
                      to: '/',
                    },
                    {
                      id: 'logout',
                      label: 'Sair da conta',
                      icon: <LogOut className="icon-md" />,
                      tone: 'danger',
                      onClick: () => askConfirm('LOGOUT', logoutAndSave),
                    },
                  ]}
                />
              </div>
            </div>

            <div className="header-actions-desktop">
              <Link
                to="/"
                className="btn-paper inline-flex items-center gap-1-5 px-3 py-1-5 transition"
              >
                <ArrowLeft className="icon-md text-crimson" />
                <span>Voltar ao Escudo</span>
              </Link>
              <div className="header-user-bar">
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={`Foto de ${displayName}`}
                    className="header-user-avatar"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="header-user-avatar-fallback" aria-hidden="true">
                    {initial}
                  </span>
                )}
                <span className="header-user-name">{displayName}</span>
                <button
                  type="button"
                  onClick={() => askConfirm('LOGOUT', logoutAndSave)}
                  className="btn-zinc inline-flex items-center gap-1 px-2-5 py-1-5 font-semibold transition"
                  title="Sair da conta Google"
                >
                  <LogOut className="icon-sm" />
                  <span>Sair</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-5 pb-16 space-y-5">
        {/* Perfil do Mestre e resumo da mesa */}
        <section className="shield-panel panel-responsive">
          <div className="dashboard-profile-header">
            <div className="dashboard-identity">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={`Foto de ${displayName}`}
                  className="dashboard-avatar"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="dashboard-avatar-fallback" aria-hidden="true">
                  {initial}
                </div>
              )}
              <div className="min-w-0">
                <span className="dashboard-kicker">Conta do Mestre</span>
                <h2 className="title-xl truncate">{displayName}</h2>
                <div className="dashboard-meta-line">
                  <span className="truncate">{email}</span>
                  <span aria-hidden="true">·</span>
                  <span>Autenticação Google</span>
                </div>
              </div>
            </div>

            <div className="dashboard-actions">
              <button
                type="button"
                onClick={handleExportBackup}
                className="btn-light inline-flex items-center gap-1-5 px-3 py-1-5 transition"
              >
                <Download className="icon-sm" />
                <span>Exportar backup</span>
              </button>
              <Link
                to="/"
                className="btn-dark inline-flex items-center gap-1-5 px-3 py-1-5 transition"
              >
                <Shield className="icon-sm" />
                <span>Abrir Escudo</span>
              </Link>
            </div>
          </div>

          <div className="dashboard-metrics">
            <div className="dashboard-metric">
              <span className="dashboard-metric-label">Combatentes no rastreador</span>
              <span className="dashboard-metric-value">{combatants.length}</span>
              <span className="dashboard-metric-hint">Mesa salva na sua conta</span>
            </div>
            <div className="dashboard-metric">
              <span className="dashboard-metric-label">Regras fixadas</span>
              <span className="dashboard-metric-value">{pinnedIds.length}</span>
              <span className="dashboard-metric-hint">Atalhos no painel Fixados</span>
            </div>
            <div className="dashboard-metric">
              <span className="dashboard-metric-label">Rolagens recentes</span>
              <span className="dashboard-metric-value">{rollHistory.length}</span>
              <span className="dashboard-metric-hint">Últimas 15 armazenadas</span>
            </div>
            <div className="dashboard-metric">
              <span className="dashboard-metric-label">Anotações do Mestre</span>
              <span className="dashboard-metric-value">{noteLines}</span>
              <span className="dashboard-metric-hint">
                {noteLines === 1 ? 'Linha registrada' : 'Linhas registradas'}
              </span>
            </div>
          </div>
        </section>

        {/* Visao rapida da sessao + Modulos preparados */}
        <div className="grid-2-lg">
          <section className="shield-panel panel-responsive flex flex-col">
            <div className="shield-heading flex items-end justify-between pb-1 mb-3">
              <h3 className="title-lg">Resumo da Sessão Atual</h3>
              <Link to="/" className="goto-btn">
                Ir para o Escudo →
              </Link>
            </div>

            {combatants.length === 0 ? (
              <p className="dashboard-empty">
                Nenhum combatente cadastrado no rastreador no momento. Abra a aba Rastreador no
                Escudo para montar o encontro.
              </p>
            ) : (
              <div className="dashboard-list">
                {combatants.slice(0, 6).map((c) => (
                  <div key={c.id} className="dashboard-list-row">
                    <div className="min-w-0">
                      <p className="card-title truncate">{c.name}</p>
                      <p className="text-10 text-ink-600">
                        Iniciativa {c.init}
                        {c.conditions.length > 0 ? ` · ${c.conditions.join(', ')}` : ''}
                      </p>
                    </div>
                    <div className="dashboard-stat-strip">
                      <span className="text-crimson font-bold">
                        PV {c.hp}/{c.hpMax}
                      </span>
                      <span>
                        PE {c.pe}/{c.peMax}
                      </span>
                      <span className="text-purple-800">
                        SAN {c.san}/{c.sanMax}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 pt-3 divider-top">
              <div className="flex items-center justify-between mb-2">
                <h4 className="title-sm">Últimas Anotações</h4>
                {rollHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={() => askConfirm('CLEAR_ROLL_HISTORY', handleClearRolls)}
                    className="link-btn-muted inline-flex items-center gap-1 text-10 font-bold"
                  >
                    <Trash2 className="icon-sm" />
                    <span>Limpar rolagens</span>
                  </button>
                )}
              </div>
              {gmNotes.trim() ? (
                <div className="dashboard-notes-preview">{gmNotes}</div>
              ) : (
                <p className="text-xs text-ink-600">
                  Nenhuma anotação registrada ainda. Suas notas do Escudo aparecem aqui
                  automaticamente.
                </p>
              )}
            </div>
          </section>

          <section className="shield-panel panel-responsive flex flex-col">
            <div className="shield-heading flex items-end justify-between pb-1 mb-3">
              <h3 className="title-lg">Estrutura do Dashboard</h3>
              <span className="font-mono text-10 font-bold text-ink-600 mb-1">Em preparação</span>
            </div>

            <p className="body-text leading-relaxed mb-3">
              Esta página está pronta para concentrar os módulos de gerenciamento do mestre fora da
              consulta rápida de combate.
            </p>

            <div className="dashboard-list flex-1">
              <div className="dashboard-roadmap-row">
                <h4 className="card-title">Campanhas e Sessões</h4>
                <p className="card-text">
                  Organização de mesas separadas, diário de investigação e estado salvo por
                  campanha.
                </p>
              </div>
              <div className="dashboard-roadmap-row">
                <h4 className="card-title">Agentes e Fichas</h4>
                <p className="card-text">
                  Cadastro persistente de jogadores, NEX, atributos e perícias para envio direto ao
                  rastreador.
                </p>
              </div>
              <div className="dashboard-roadmap-row">
                <h4 className="card-title">Ameaças e NPCs</h4>
                <p className="card-text">
                  Biblioteca pessoal de criaturas, cultistas e pistas recorrentes da campanha.
                </p>
              </div>
              <div className="dashboard-roadmap-row">
                <h4 className="card-title">Preferências da Conta</h4>
                <p className="card-text">
                  Configurações do escudo, modelos de exportação e futura sincronização em nuvem.
                </p>
              </div>
            </div>
          </section>
        </div>

        <section className="shield-panel panel-responsive flex flex-col">
          <div className="shield-heading flex items-end justify-between pb-1 mb-3">
            <h3 className="title-lg">Privacidade e dados</h3>
          </div>
          <p className="body-text leading-relaxed mb-2">
            Guardamos na sua conta apenas o que você digita no Escudo: anotações, combatentes,
            regras fixadas e as últimas rolagens. Seu nome, e-mail e foto ficam só no login do
            Google e não são copiados para a mesa. Evite escrever dados pessoais de terceiros,
            como nomes reais de jogadores, nas anotações.
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            <button
              type="button"
              onClick={() => askConfirm('DELETE_ALL_DATA', handleDeleteAllData)}
              className="btn-crimson inline-flex items-center gap-1-5 px-3 py-1-5"
            >
              <Trash2 className="icon-sm" />
              <span>Excluir meus dados da nuvem</span>
            </button>
          </div>
        </section>
      </main>

      <UnofficialNotice />

      {feedback && <div className="toast">{feedback}</div>}

      {confirmDialog}
    </div>
  );
}
