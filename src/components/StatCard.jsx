
function StatCard({ title, value, description, icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span className={`stat-icon ${color}`}>
          {icon}
        </span>
        <span className="stat-description">{description}</span>
      </div>

      <div className="stat-value">{value}</div>

      <h3 className="stat-title">{title}</h3>
    </div>
  );
}

export default StatCard;
