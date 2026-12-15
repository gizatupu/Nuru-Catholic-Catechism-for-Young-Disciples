import { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon, { NAV } from './Icons';
import { useStore } from '../lib/store';

function Confetti({ trigger }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 1.6 + Math.random() * 1.4,
        color: ['#e2b063', '#c26a48', '#5b8a6a', '#7a5aa0', '#e9c483'][i % 5],
        rotate: Math.random() * 360,
      })),
    [trigger]
  );
  if (!trigger) return null;
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <i
          key={`${trigger}-${p.id}`}
          style={{
            left: `${p.left}%`,
            top: '-20px',
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export default function Layout({ children }) {
  const { xp, rank, toast, celebrate, name } = useStore();
  const location = useLocation();
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    if (!celebrate) return;
    setBurst(celebrate);
    const t = setTimeout(() => setBurst(0), 2600);
    return () => clearTimeout(t);
  }, [celebrate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="app">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <Icon name="cross" size={19} strokeWidth={2.2} />
          </span>
          <span>
            <span className="brand-name">Nuru</span>
            <span className="brand-sub" style={{ display: 'block' }}>
              Catholic Catechism
            </span>
          </span>
        </NavLink>
        <NavLink to="/me" className="xp-chip" aria-label={`${xp} experience points, rank ${rank.name}`}>
          <span className="dot">{rank.index + 1}</span>
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <b>{xp} XP</b>
            <span>{name ? name.split(' ')[0] : rank.name}</span>
          </span>
        </NavLink>
      </header>

      <main className="main">{children}</main>

      <nav className="bottom-nav" aria-label="Main navigation">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <Confetti trigger={burst} />

      {toast && (
        <div className="toast" role="status" key={toast.id}>
          <Icon name="spark" size={17} strokeWidth={2} />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
