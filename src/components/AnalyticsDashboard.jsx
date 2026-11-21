
const stages = [
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
];

function parseApplicationDate(dateString) {
  if (!dateString) return null;

  const parts = dateString.split("-").map(Number);

  if (parts.length !== 3) return null;

  const [year, month, day] = parts;

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return null;
  }

  const date = new Date(year, month - 1, day);

  // Reject invalid or normalized dates.
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function AnalyticsDashboard({ applications }) {
  const total = applications.length;

  // Count applications in each current status.
  const stageCounts = stages.reduce((counts, stage) => {
    counts[stage] = applications.filter(
      (application) => application.status === stage
    ).length;

    return counts;
  }, {});

  // Calculate percentages safely.
  function getPercentage(count) {
    return total > 0
      ? Math.round((count / total) * 100)
      : 0;
  }

  const movedBeyondApplied =
    total - stageCounts.Applied;

  const interviewRate = getPercentage(
    stageCounts.Interview
  );

  const offerRate = getPercentage(
    stageCounts.Offer
  );

  const progressRate = getPercentage(
    movedBeyondApplied
  );

  // Generate the latest six calendar months.
  const currentDate = new Date();

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const monthDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 5 + index,
      1
    );

    const count = applications.filter((application) => {
      const applicationDate = parseApplicationDate(
        application.dateApplied
      );

      return (
        applicationDate &&
        applicationDate.getFullYear() === monthDate.getFullYear() &&
        applicationDate.getMonth() === monthDate.getMonth()
      );
    }).length;

    return {
      label: monthDate.toLocaleDateString("en-IN", {
        month: "short",
      }),
      year: monthDate.getFullYear(),
      count,
    };
  });

  const maxMonthlyCount = Math.max(
    1,
    ...monthlyData.map((month) => month.count)
  );

  // Summary information.
  const metrics = [
    {
      label: "TOTAL APPLICATIONS",
      value: total,
      suffix: "",
      description: "All tracked job applications",
    },
    {
      label: "MOVED BEYOND APPLIED",
      value: progressRate,
      suffix: "%",
      description: `${movedBeyondApplied} applications with an updated stage`,
    },
    {
      label: "INTERVIEW RATE",
      value: interviewRate,
      suffix: "%",
      description: `${stageCounts.Interview} applications currently at interview`,
    },
    {
      label: "OFFER RATE",
      value: offerRate,
      suffix: "%",
      description: `${stageCounts.Offer} offers out of all applications`,
    },
  ];

  return (
    <section className="analytics-dashboard">

      {/* SUMMARY METRICS */}

      <div className="analytics-metrics">
        {metrics.map((metric, index) => (
          <div className="analytics-metric" key={metric.label}>
            <div className="analytics-metric-label">
              <span>{metric.label}</span>
              <span>0{index + 1}</span>
            </div>

            <div className="analytics-metric-value">
              {metric.value}
              {metric.suffix}
            </div>

            <p>{metric.description}</p>
          </div>
        ))}
      </div>

      {/* ANALYTICS CHARTS */}

      <div className="analytics-grid">

        {/* MONTHLY APPLICATION TREND */}

        <section className="analytics-panel trend-panel">

          <div className="analytics-panel-heading">
            <div>
              <span className="section-index">
                01 / APPLICATION ACTIVITY
              </span>

              <h2>Application trend</h2>

              <p>
                Number of applications submitted each month.
              </p>
            </div>

            <span className="analytics-unit">
              LAST 6 MONTHS
            </span>
          </div>

          <div
            className="trend-chart"
            role="img"
            aria-label="Monthly application counts for the latest six calendar months"
          >
            {monthlyData.map((month) => {
              const height =
                (month.count / maxMonthlyCount) * 100;

              return (
                <div
                  className="trend-column"
                  key={`${month.year}-${month.label}`}
                >
                  <div className="trend-count">
                    {month.count}
                  </div>

                  <div className="trend-bar-area">
                    <div
                      className="trend-bar"
                      style={{
                        height: `${height}%`,
                      }}
                    ></div>
                  </div>

                  <div className="trend-month">
                    {month.label}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="chart-footnote">
            <span>MONTHLY SUBMISSIONS</span>
            <span>
              {monthlyData.reduce(
                (sum, month) => sum + month.count,
                0
              )} APPLICATIONS
            </span>
          </div>

        </section>

        {/* APPLICATION STATUS DISTRIBUTION */}

        <section className="analytics-panel distribution-panel">

          <div className="analytics-panel-heading">
            <div>
              <span className="section-index">
                02 / CURRENT STATUS
              </span>

              <h2>Status distribution</h2>

              <p>
                How your applications are currently distributed.
              </p>
            </div>
          </div>

          <div className="distribution-total">
            <strong>{total}</strong>
            <span>total records</span>
          </div>

          <div className="distribution-list">

            {stages.map((stage, index) => {
              const count = stageCounts[stage];
              const percentage = getPercentage(count);

              return (
                <div
                  className="distribution-item"
                  key={stage}
                >
                  <div className="distribution-heading">
                    <div className="distribution-name">
                      <span>{stage}</span>
                      <span className="distribution-index">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="distribution-values">
                      <strong>{count}</strong>
                      <span>{percentage}%</span>
                    </div>
                  </div>

                  <div className="distribution-track">
                    <div
                      className="distribution-fill"
                      style={{
                        width: `${percentage}%`,
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}

          </div>

        </section>

      </div>

      {/* ANALYTICS NOTE */}

      <section className="analytics-note">
        <span className="analytics-note-marker"></span>

        <p>
          Analytics are calculated from your current application records.
          Each application is counted once according to its latest status.
        </p>
      </section>

    </section>
  );
}

export default AnalyticsDashboard;
