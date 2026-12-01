const navigationItems = [
  "Overview",
  "Applications",
  "Kanban Board",
  "Companies",
  "Analytics",
];

function Sidebar({ activePage, onNavigate, theme, onToggleTheme }) {
  const isDarkMode = theme === "dark";

  return (
    <aside className="sidebar">
      <div className="brand">CareerTrack</div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigationItems.map((label) => (
          <button
            key={label}
            type="button"
            className={`nav-item ${activePage === label ? "active" : ""}`}
            onClick={() => onNavigate(label)}
            aria-current={activePage === label ? "page" : undefined}
          >
            {label}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-pressed={isDarkMode}
      >
        {isDarkMode ? "Light mode" : "Dark mode"}
      </button>
    </aside>
  );
}

export default Sidebar;
