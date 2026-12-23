import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UnofficialNotice } from '../components/UnofficialNotice';
import logoUrl from '../assets/images/terminal_da_ordem_logo.webp';

export function LoginPage() {
  const { signInWithGoogle, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isBusy = authLoading || submitting;

  const handleGoogleLogin = async () => {
    setErrorMessage(null);
    setSubmitting(true);
    try {
      await signInWithGoogle();
      navigate('/', { replace: true });
    } catch (err) {
      const fallback = err instanceof Error ? err.message : 'Não foi possível autenticar com o Google.';
      setErrorMessage(fallback);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="book-stage" aria-label="Acesso ao Terminal da Ordem">
      <div className="book-stage-bg" aria-hidden="true">
        <img
          src="/src/assets/images/ordem_medo_map_bg.webp"
          alt=""
          className="book-stage-map"
          referrerPolicy="no-referrer"
        />
        <div className="book-stage-scrim" />
      </div>

      <article className="book-sheet">
        <header className="book-running-header">
          <span>Ordem Paranormal RPG</span>
          <span>v1.3</span>
        </header>

        <div className="book-body">
          <img
            src={logoUrl}
            alt="Logo Terminal da Ordem"
            className="book-emblem"
          />

          <h1 className="book-title">Terminal da Ordem</h1>
          <p className="book-kicker">Escudo do Mestre</p>

          <div className="book-divider-ornament" aria-hidden="true">
            <span className="book-rule-diamond" />
          </div>

          <p className="book-subtitle">
            Consulta rápida de regras, condições, sanidade, equipamentos e rastreador de mesa para suas sessões de Ordem Paranormal RPG.
          </p>

          <button
            type="button"
            className="google-login-btn"
            onClick={handleGoogleLogin}
            disabled={isBusy}
          >
            {isBusy ? (
              <span className="login-spinner" aria-hidden="true" />
            ) : (
              <svg className="google-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.09A12 12 0 0 0 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.29V6.62H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.09Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.09c.95-2.84 3.6-4.95 6.72-4.95Z"
                />
              </svg>
            )}
            <span>
              {authLoading
                ? 'Verificando sessão...'
                : submitting
                  ? 'Conectando com Google...'
                  : 'Entrar com Google'}
            </span>
          </button>

          <p className="book-login-hint">Entre com sua conta Google para abrir a mesa.</p>

          {errorMessage && (
            <div className="book-auth-feedback" role="alert" aria-live="polite">
              <svg
                className="book-auth-feedback-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <div>
                <strong>Não foi possível entrar</strong>
                <span>{errorMessage}</span>
              </div>
            </div>
          )}
          <UnofficialNotice variant="sheet" />
        </div>

        <footer className="book-folio">
          <span className="book-folio-label">Acesso do Mestre</span>
          <span className="book-folio-num">01</span>
        </footer>
      </article>
    </section>
  );
}
