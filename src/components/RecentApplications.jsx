
function RecentApplications({ applications, onViewAll }) {
  return (
    <section className="applications-section">
      <div className="section-heading">
        <div>
          <span className="section-index">01 / ACTIVITY</span>
          <h2>Recent applications</h2>
          <p>Latest updates from your job search.</p>
        </div>

        <button
          className="text-button"
          onClick={onViewAll}
        >
          All applications <span>→</span>
        </button>
      </div>

      <div className="table-wrapper">
        <table className="applications-table">
          <thead>
            <tr>
              <th>COMPANY / ROLE</th>
              <th>DATE APPLIED</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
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
                  {application.dateApplied}
                </td>

                <td>
                  <span
                    className={`application-status status-${application.status.toLowerCase()}`}
                  >
                    <span className="status-marker"></span>
                    {application.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <span>SHOWING {applications.length} RECORDS</span>
        <span>DEMO APPLICATION DATA</span>
      </div>
    </section>
  );
}

export default RecentApplications;
