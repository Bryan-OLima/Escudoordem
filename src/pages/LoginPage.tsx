import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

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
    <section className="book-stage" aria-label="Acesso ao Escudo do Mestre">
      <div className="book-stage-bg" aria-hidden="true">
        <img
          src="/src/assets/images/ordem_medo_map_bg_1797607855737.jpg"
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
          <svg
            className="book-emblem"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M32 4L54 12V30C54 44.5 44.6 54.8 32 60C19.4 54.8 10 44.5 10 30V12L32 4Z"
              stroke="currentColor"
              strokeWidth="2.2"
            />
            <path
              d="M32 9.5L49 15.8V30C49 41.6 41.7 49.9 32 54.4C22.3 49.9 15 41.6 15 30V15.8L32 9.5Z"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            <circle cx="32" cy="30" r="10.5" stroke="#991b1b" strokeWidth="1.8" />
            <path d="M32 16.5V43.5M18.5 30H45.5" stroke="#991b1b" strokeWidth="1.4" />
            <path d="M32 24.5L37.5 30L32 35.5L26.5 30L32 24.5Z" fill="#991b1b" />
          </svg>

          <h1 className="book-title">Escudo do Mestre</h1>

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
        </div>

        <footer className="book-folio">
          <span className="book-folio-label">Acesso do Mestre</span>
          <span className="book-folio-num">01</span>
        </footer>
      </article>
    </section>
  );
}
