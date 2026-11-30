const navigationItems = [
  { number: "01", label: "Overview" },
  { number: "02", label: "Applications" },
  { number: "03", label: "Kanban Board" },
  { number: "04", label: "Companies" },
  { number: "05", label: "Analytics" },
];

function Sidebar({ activePage, onNavigate, theme, onToggleTheme }) {
  const isDarkMode = theme === "dark";

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark"></span>
        <span>careertrack</span>
      </div>

      <div className="workspace-label">PERSONAL WORKSPACE</div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <button
            key={item.number}
            type="button"
            className={`nav-item ${
              activePage === item.label ? "active" : ""
            }`}
            onClick={() => onNavigate(item.label)}
            aria-current={activePage === item.label ? "page" : undefined}
          >
            <span className="nav-number">{item.number}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <button
        type="button"
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-pressed={isDarkMode}
        aria-label={
          isDarkMode ? "Switch to light mode" : "Switch to dark mode"
        }
      >
        <span className="theme-toggle-symbol" aria-hidden="true">
          {isDarkMode ? "☀" : "☾"}
        </span>
        <span className="theme-toggle-label">
          {isDarkMode ? "Light mode" : "Dark mode"}
        </span>
        <span className="theme-toggle-state">
          {isDarkMode ? "ON" : "OFF"}
        </span>
      </button>

      <div className="sidebar-bottom">
        <div className="sidebar-note">
          <span className="note-label">A SMALL REMINDER</span>
          <p>
            Every application is progress.
            Keep showing up.
          </p>
        </div>

        <div className="account-details">
          <div className="account-avatar">VR</div>

          <div className="account-text">
            <p>My workspace</p>
            <span>Personal account</span>
          </div>

          <span className="account-menu">···</span>
        </div>

        <div className="sidebar-version">CAREERTRACK / VERSION 01</div>
      </div>
    </aside>
  );
}

export default Sidebar;
