
function RecentApplications({ applications, onViewAll }) {
  return (
    <section className="panel recent-panel">
      <div className="panel-header">
        <div>
          <h2>Recent Applications</h2>
          <p>Your latest job application activity</p>
        </div>

        <button className="view-all-button" onClick={onViewAll}>
          View all <span>→</span>
        </button>
      </div>

      <div className="table-wrapper">
        <table className="applications-table">
          <thead>
            <tr>
              <th>COMPANY</th>
              <th>ROLE</th>
              <th>DATE APPLIED</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
              <tr key={application.id}>
                <td>
                  <div className="company-cell">
                    <div
                      className={`company-avatar ${application.tone}`}
                    >
                      {application.initials}
                    </div>

                    <span>{application.company}</span>
                  </div>
                </td>

                <td className="role-cell">{application.role}</td>

                <td className="date-cell">
                  {application.dateApplied}
                </td>

                <td>
                  <span
                    className={`status-badge ${application.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    <span className="status-dot"></span>
                    {application.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentApplications;
