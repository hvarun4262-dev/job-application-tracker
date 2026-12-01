
import { useMemo, useState } from "react";

const statuses = ["Applied", "Assessment", "Interview", "Offer", "Rejected"];

function formatDate(dateString) {
  if (!dateString) return "—";

  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function Companies({ applications }) {
  const [search, setSearch] = useState("");
  const [expandedCompany, setExpandedCompany] = useState(null);

  const companies = useMemo(() => {
    const grouped = applications.reduce((result, application) => {
      const name = application.company.trim();

      if (!result[name]) {
        result[name] = {
          name,
          applications: [],
        };
      }

      result[name].applications.push(application);
      return result;
    }, {});

    return Object.values(grouped)
      .map((company) => ({
        ...company,
        applications: [...company.applications].sort((a, b) =>
          b.dateApplied.localeCompare(a.dateApplied)
        ),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [applications]);

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const totalInterviews = applications.filter(
    (application) => application.status === "Interview"
  ).length;

  const totalOffers = applications.filter(
    (application) => application.status === "Offer"
  ).length;

  function getStatusCount(companyApplications, status) {
    return companyApplications.filter(
      (application) => application.status === status
    ).length;
  }

  function getLatestDate(companyApplications) {
    return companyApplications[0]?.dateApplied;
  }

  return (
    <section className="companies-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR JOB SEARCH</p>
          <h1>Companies</h1>
          <p className="page-description">
            A directory of the organizations you're pursuing.
          </p>
        </div>

        <span className="company-total">
          {companies.length} {companies.length === 1 ? "COMPANY" : "COMPANIES"}
        </span>
      </div>

      <div className="company-summary">
        <p>
          Tracking <strong>{companies.length}</strong> companies across{" "}
          <strong>{applications.length}</strong> applications.
        </p>

        <div className="company-summary-details">
          <span>
            {totalInterviews} {totalInterviews === 1 ? "interview" : "interviews"}
          </span>
          <span>
            {totalOffers} {totalOffers === 1 ? "offer" : "offers"}
          </span>
        </div>
      </div>

      <div className="company-directory-heading">
        <div>
          <h2>Company directory</h2>
          <p>Open a company to see its application history.</p>
        </div>

        <span>{filteredCompanies.length} RESULTS</span>
      </div>

      <div className="company-search">
        <label htmlFor="company-search">SEARCH COMPANIES</label>
        <input
          id="company-search"
          type="search"
          placeholder="Search by company name..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {filteredCompanies.length === 0 ? (
        <div className="companies-empty">
          <h3>
            {companies.length === 0
              ? "No companies yet"
              : "No matching companies"}
          </h3>
          <p>
            {companies.length === 0
              ? "Add your first application to build your company directory."
              : "Try another company name."}
          </p>
        </div>
      ) : (
        <div className="company-list">
          {filteredCompanies.map((company, index) => {
            const records = company.applications;
            const isExpanded = expandedCompany === company.name;

            return (
              <article
                className={`company-row ${isExpanded ? "expanded" : ""}`}
                key={company.name}
              >
                <button
                  type="button"
                  className="company-row-trigger"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedCompany(isExpanded ? null : company.name)
                  }
                >
                  <span className="company-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="company-identity">
                    <strong>{company.name}</strong>
                    <small>
                      {records.length}{" "}
                      {records.length === 1 ? "application" : "applications"}
                    </small>
                  </span>

                  <span className="company-role-preview">
                    {records[0]?.role || "No role specified"}
                    {records.length > 1 && (
                      <small>+ {records.length - 1} more</small>
                    )}
                  </span>

                  <span className="company-row-meta">
                    <small>LAST APPLIED</small>
                    <strong>{formatDate(getLatestDate(records))}</strong>
                  </span>

                  <span className="company-expand-icon">
                    {isExpanded ? "−" : "+"}
                  </span>
                </button>

                {isExpanded && (
                  <div className="company-details">
                    <div className="company-detail-heading">
                      <span>APPLICATION HISTORY</span>
                      <span>{records.length} {records.length === 1 ? "RECORD" : "RECORDS"}</span>
                    </div>

                    <div className="company-application-list">
                      {records.map((application) => (
                        <div
                          className="company-application"
                          key={application.id}
                        >
                          <div>
                            <strong>{application.role}</strong>
                            <small>
                              Applied on {formatDate(application.dateApplied)}
                            </small>
                          </div>

                          <span
                            className={`application-status status-${application.status.toLowerCase()}`}
                          >
                            <span className="status-marker"></span>
                            {application.status}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="company-detail-footer">
                      {statuses.map((status) => {
                        const count = getStatusCount(records, status);

                        if (!count) return null;

                        return (
                          <span key={status}>
                            {count} {status}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Companies;
