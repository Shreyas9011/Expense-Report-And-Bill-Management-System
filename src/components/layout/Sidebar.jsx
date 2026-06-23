import React from 'react';

const icons = {
  Dashboard: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Teams: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="7" r="4" />
      <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
      <circle cx="17" cy="7" r="3" />
      <path d="M21 21v-2a3 3 0 0 0-3-3h-1" />
    </svg>
  ),
  Roles: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a5 5 0 0 1 5 5v2a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z" />
      <path d="M19 21v-1a7 7 0 0 0-14 0v1" />
    </svg>
  ),
  Expense: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <path d="M6 15h4" />
    </svg>
  ),
  Rewards: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  'Smart Cards': (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <rect x="6" y="8" width="4" height="4" rx="0.5" />
      <path d="M14 8h4" />
      <path d="M14 12h4" />
      <path d="M6 16h12" />
    </svg>
  ),
  Reports: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  Settings: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  'Terms & Conditions': (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
};

const Sidebar = () => {
  const mainNavItems = [
    { name: 'Dashboard' },
    { name: 'Teams' },
    { name: 'Roles' },
    { name: 'Expense', active: true },
    { name: 'Rewards' },
    { name: 'Smart Cards' },
    { name: 'Reports' },
  ];

  const bottomNavItems = [
    { name: 'Settings' },
    { name: 'Terms & Conditions' },
  ];

  return (
    <aside className="sidebar">
      {/* Logo & Grid Icon */}
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <div className="sidebar__logo-icon">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="15" stroke="#7c3aed" strokeWidth="2.5" fill="none" />
              <path d="M11 18 Q18 7 25 18 Q18 29 11 18Z" fill="#7c3aed" opacity="0.3" />
            </svg>
          </div>
          <span className="sidebar__logo-text">OptiFii</span>
        </div>

        <button className="sidebar__menu-btn">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
            <rect x="1" y="1" width="3.5" height="3.5" rx="0.75" />
            <rect x="7.25" y="1" width="3.5" height="3.5" rx="0.75" />
            <rect x="13.5" y="1" width="3.5" height="3.5" rx="0.75" />
            <rect x="1" y="7.25" width="3.5" height="3.5" rx="0.75" />
            <rect x="7.25" y="7.25" width="3.5" height="3.5" rx="0.75" />
            <rect x="13.5" y="7.25" width="3.5" height="3.5" rx="0.75" />
            <rect x="1" y="13.5" width="3.5" height="3.5" rx="0.75" />
            <rect x="7.25" y="13.5" width="3.5" height="3.5" rx="0.75" />
            <rect x="13.5" y="13.5" width="3.5" height="3.5" rx="0.75" />
          </svg>
        </button>
      </div>

      {/* Divider between logo and nav */}
      <div className="sidebar__divider" />

      {/* Main Navigation */}
      <nav className="sidebar__nav">
        <div className="sidebar__nav-group">
          {mainNavItems.map((item) => (
            <button
              key={item.name}
              className={`sidebar__nav-item${item.active ? ' sidebar__nav-item--active' : ''}`}
            >
              <span className="sidebar__nav-icon">
                {icons[item.name]}
              </span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="sidebar__nav-divider" />

        {/* Bottom Nav Items */}
        <div className="sidebar__nav-group">
          {bottomNavItems.map((item) => (
            <button key={item.name} className="sidebar__nav-item">
              <span className="sidebar__nav-icon">
                {icons[item.name]}
              </span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </nav>


      {/* Footer - Avatar & Company Info */}
      <div className="sidebar__footer">
        <div className="sidebar__avatar" />
        <div className="sidebar__footer-info">
          <p className="sidebar__footer-name">Giftryt Ventures Pvt. Ltd.</p>
          <p className="sidebar__footer-email">team@giftryt.com</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;