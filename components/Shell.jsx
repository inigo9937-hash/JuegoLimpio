import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Shield, Home, FileText, Users, BarChart3 } from 'lucide-react';
import { useAppContext, ROLES } from '../AppContext';

export function TopBar({ title, back }) {
  const navigate = useNavigate();
  const { role, setRole } = useAppContext();

  if (back) {
    return (
      <div className="back-row" onClick={() => navigate(-1)}>
        <ChevronLeft size={20} />
        <span>{title}</span>
      </div>
    );
  }

  return (
    <div className="topbar">
      <div className="logo">
        <Shield size={20} />
        <span>JuegoLimpio</span>
      </div>
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        {Object.entries(ROLES).map(([key, label]) => (
          <option key={key} value={key}>{label}</option>
        ))}
      </select>
    </div>
  );
}

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { path: '/', label: 'Inicio', icon: Home },
    { path: '/protocolos', label: 'Protocolos', icon: FileText },
    { path: '/mi-club', label: 'Mi Club/Centro', icon: Users },
    { path: '/datos', label: 'Datos', icon: BarChart3 },
  ];

  return (
    <div className="bottomnav">
      {items.map(({ path, label, icon: Icon }) => (
        <button
          key={path}
          className={`navitem ${location.pathname === path ? 'active' : ''}`}
          onClick={() => navigate(path)}
        >
          <Icon size={20} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

export function Page({ title, back, children, nav = true }) {
  return (
    <div className="phone">
      <TopBar title={title} back={back} />
      <div className="content">{children}</div>
      {nav && <BottomNav />}
    </div>
  );
}
