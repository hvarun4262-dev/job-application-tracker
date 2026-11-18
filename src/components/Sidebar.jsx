
const navigationItems = [
  { label: "Overview", icon: "▦" },
  { label: "Applications", icon: "▤" },
  { label: "Kanban Board", icon: "▥" },
  { label: "Companies", icon: "▧" },
  { label: "Analytics", icon: "◷" },
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">C</div>
        <span>
          Career<span className="brand-highlight">Track</span>
        </span>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          {navigationItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${
                activePage === item.label ? "active" : ""
              }`}
              onClick={() => onNavigate(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>

              {activePage === item.label && (
                <span className="active-indicator"></span>
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-spacer"></div>

      <div className="sidebar-tip">
        <div className="tip-icon">✦</div>
        <h4>Stay on track</h4>
        <p>
          Keep your applications updated and take one step closer
          to your next opportunity.
        </p>
      </div>

      <div className="profile-section">
        <div className="profile-avatar">VR</div>

        <div className="profile-details">
          <p className="profile-name">My Workspace</p>
          <p className="profile-role">Personal account</p>
        </div>

        <span className="profile-menu">···</span>
      </div>
    </aside>
  );
}

export default Sidebar;
