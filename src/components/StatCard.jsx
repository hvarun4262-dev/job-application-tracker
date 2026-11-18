
function StatCard({ title, value, description }) {
  return (
    <div className="stat-item">
      <p className="stat-label">{title}</p>

      <div className="stat-value">{value}</div>

      <p className="stat-description">{description}</p>
    </div>
  );
}

export default StatCard;
