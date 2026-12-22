import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Briefcase,
  Bookmark,
  ClipboardCheck,
  Compass,
  Menu,
  X,
} from 'lucide-react';
import { useJobPortal } from '../context/useJobPortal';

export default function Navbar() {
  const { savedJobIds, applications } = useJobPortal();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeApplicationsCount = applications.filter((a) => !a.withdrawn).length;

  const navItems = [
    { to: '/', label: 'Browse Jobs', icon: Compass, end: true },
    {
      to: '/applications',
      label: 'Applications',
      icon: ClipboardCheck,
      badge: activeApplicationsCount,
    },
    {
      to: '/saved',
      label: 'Saved',
      icon: Bookmark,
      badge: savedJobIds.length,
    },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setMobileOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <Briefcase size={18} strokeWidth={2.3} />
          </span>
          <span>BeaconHire</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map(({ to, label, icon: Icon, badge, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={16} />
              <span>{label}</span>
              {typeof badge === 'number' && badge > 0 && (
                <span className="nav-badge">{badge}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav
        className={`mobile-nav-drawer ${mobileOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        {navItems.map(({ to, label, icon: Icon, badge, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <Icon size={16} />
            <span>{label}</span>
            {typeof badge === 'number' && badge > 0 && (
              <span className="nav-badge">{badge}</span>
            )}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
