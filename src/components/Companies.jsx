
function Companies({ applications }) {
  const companies = Object.values(
    applications.reduce((grouped, application) => {
      const name = application.company.trim();

      if (!grouped[name]) {
        grouped[name] = {
          name,
          applications: [],
        };
      }

      grouped[name].applications.push(application);
      return grouped;
    }, {})
  );

  companies.sort((a, b) => a.name.localeCompare(b.name));

  const getLatestDate = (companyApplications) => {
    return companyApplications
      .map((application) => application.dateApplied)
      .sort()
      .reverse()[0];
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const [year, month, day] = date.split("-");
    return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusCount = (companyApplications, status) => {
    return companyApplications.filter(
      (application) => application.status === status
    ).length;
  };

  if (companies.length === 0) {
    return (
      <section className="companies-page">
        <div className="page-heading">
          <div>
            <p className="eyebrow">COMPANY DIRECTORY</p>
            <h1>Companies</h1>
            <p className="page-description">
              Keep track of the companies you've applied to.
            </p>
          </div>
        </div>

        <div className="companies-empty">
          <h3>No companies yet</h3>
          <p>Add your first job application to see companies here.</p>
        </div>
      </section>
    );
  }

  const totalApplications = applications.length;
  const totalInterviews = applications.filter(
    (application) => application.status === "Interview"
  ).length;
  const totalOffers = applications.filter(
    (application) => application.status === "Offer"
  ).length;

  return (
    <section className="companies-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">COMPANY DIRECTORY</p>
          <h1>Companies</h1>
          <p className="page-description">
            An overview of every company you've applied to.
          </p>
        </div>

        <span className="company-total">
          {companies.length} COMPANIES
        </span>
      </div>

      <div className="company-overview">
        <div>
          <span>Total Companies</span>
          <strong>{companies.length}</strong>
        </div>

        <div>
          <span>Total Applications</span>
          <strong>{totalApplications}</strong>
        </div>

        <div>
          <span>Interviews</span>
          <strong>{totalInterviews}</strong>
        </div>

        <div>
          <span>Offers</span>
          <strong>{totalOffers}</strong>
        </div>
      </div>

      <div className="company-list-heading">
        <h2>All Companies</h2>
        <span>{companies.length} RECORDS</span>
      </div>

      <div className="company-list">
        {companies.map((company) => {
          const companyApplications = company.applications;

          return (
            <article className="company-row" key={company.name}>
              <div className="company-identity">
                <h3>{company.name}</h3>
                <span>
                  {companyApplications.length}{" "}
                  {companyApplications.length === 1
                    ? "application"
                    : "applications"}
                </span>
              </div>

              <div className="company-roles">
                {companyApplications.map((application) => (
                  <div key={application.id}>
                    {application.role}
                  </div>
                ))}
              </div>

              <div className="company-statuses">
                <span>
                  Interview: {getStatusCount(companyApplications, "Interview")}
                </span>
                <span>
                  Offers: {getStatusCount(companyApplications, "Offer")}
                </span>
              </div>

              <div className="company-date">
                <span>LAST APPLIED</span>
                <strong>
                  {formatDate(getLatestDate(companyApplications))}
                </strong>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Companies;
