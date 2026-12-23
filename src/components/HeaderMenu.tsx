import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export interface HeaderMenuItem {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: string;
  to?: string;
  onClick?: () => void;
  tone?: 'danger';
}

export interface HeaderMenuUser {
  name: string;
  photoUrl?: string | null;
  initial: string;
  to?: string;
}

interface HeaderMenuProps {
  items: HeaderMenuItem[];
  user?: HeaderMenuUser;
}

/** Menu hambúrguer do cabeçalho (mobile). O painel abre logo abaixo do cabeçalho. */
export function HeaderMenu({ items, user }: HeaderMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const avatar = user ? (
    user.photoUrl ? (
      <img
        src={user.photoUrl}
        alt=""
        className="header-user-avatar"
        referrerPolicy="no-referrer"
      />
    ) : (
      <span className="header-user-avatar-fallback" aria-hidden="true">
        {user.initial}
      </span>
    )
  ) : null;

  const userInner = user ? (
    <>
      {avatar}
      <span className="mobile-menu-user-text">
        <span className="mobile-menu-user-name">{user.name}</span>
        {user.to && <span className="mobile-menu-user-hint">Abrir Dashboard do Mestre</span>}
      </span>
    </>
  ) : null;

  return (
    <div ref={rootRef} className="header-menu">
      <button
        type="button"
        className="btn-zinc-flat header-menu-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="header-menu-panel"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
      >
        {open ? <X className="icon-md" /> : <Menu className="icon-md" />}
      </button>

      {open && (
        <nav id="header-menu-panel" className="mobile-menu" aria-label="Menu principal">
          {user &&
            (user.to ? (
              <Link to={user.to} className="mobile-menu-user" onClick={() => setOpen(false)}>
                {userInner}
              </Link>
            ) : (
              <div className="mobile-menu-user">{userInner}</div>
            ))}
          {items.map((item) => {
            const className = `mobile-menu-item${item.tone === 'danger' ? ' mobile-menu-item--danger' : ''}`;
            const content = (
              <>
                <span className="mobile-menu-icon">{item.icon}</span>
                <span className="mobile-menu-label">{item.label}</span>
                {item.badge && <span className="mobile-menu-badge">{item.badge}</span>}
              </>
            );
            return item.to ? (
              <Link key={item.id} to={item.to} className={className} onClick={() => setOpen(false)}>
                {content}
              </Link>
            ) : (
              <button
                key={item.id}
                type="button"
                className={className}
                onClick={() => {
                  setOpen(false);
                  item.onClick?.();
                }}
              >
                {content}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
