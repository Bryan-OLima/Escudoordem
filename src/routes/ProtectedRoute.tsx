import { Navigate, Outlet } from 'react-router-dom';
import { DisclaimerDialog } from '../components/DisclaimerDialog';
import { ToastProvider } from '../contexts/ToastContext';
import { MesaProvider } from '../contexts/MesaContext';
import { useAuth } from '../contexts/AuthContext';

export function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="book-stage" role="status" aria-live="polite">
        <div className="book-sheet">
          <div className="book-body">
            <span className="login-spinner" aria-hidden="true" />
            <p className="book-login-hint">Verificando sessão...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <MesaProvider uid={user.uid}>
      <ToastProvider>
        <Outlet />
        <DisclaimerDialog />
      </ToastProvider>
    </MesaProvider>
  );
}
