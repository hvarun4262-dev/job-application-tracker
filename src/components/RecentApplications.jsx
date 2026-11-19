
function formatDate(dateString) {
  if (!dateString) return "—";

  const [year, month, day] = dateString.split("-").map(Number);

  const date = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function RecentApplications({
  applications,
  onViewAll,
  onEdit,
  onDelete,
  title = "Recent applications",
  description = "Latest updates from your job search.",
  emptyMessage = "No applications found. Add your first application.",
}) {
  return (
    <section className="applications-section">
      <div className="section-heading">
        <div>
          <span className="section-index">01 / ACTIVITY</span>

          <h2>{title}</h2>

          <p>{description}</p>
        </div>

        {onViewAll && (
          <button
            className="text-button"
            onClick={onViewAll}
          >
            All applications <span>→</span>
          </button>
        )}
      </div>

      <div className="table-wrapper">
        <table className="applications-table">
          <thead>
            <tr>
              <th>COMPANY / ROLE</th>
              <th>DATE APPLIED</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-table">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              applications.map((application) => (
                <tr key={application.id}>
                  <td>
                    <div className="application-company">
                      <span className="company-name">
                        {application.company}
                      </span>

                      <span className="company-role">
                        {application.role}
                      </span>
                    </div>
                  </td>

                  <td className="application-date">
                    {formatDate(application.dateApplied)}
                  </td>

                  <td>
                    <span
                      className={`application-status status-${application.status.toLowerCase()}`}
                    >
                      <span className="status-marker"></span>
                      {application.status}
                    </span>
                  </td>

                  <td>
                    <div className="row-actions">
                      <button
                        className="row-action"
                        onClick={() => onEdit(application)}
                        aria-label={`Edit ${application.company} application`}
                      >
                        Edit
                      </button>

                      <button
                        className="row-action delete-action"
                        onClick={() => onDelete(application.id)}
                        aria-label={`Delete ${application.company} application`}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>SHOWING {applications.length} RECORDS</span>
        <span>CAREERTRACK / APPLICATIONS</span>
      </div>
    </section>
  );
}

export default RecentApplications;
