
import { useMemo } from "react";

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

  if (!year || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const date = new Date(year, month - 1, day);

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

  const stageCounts = useMemo(
    () =>
      stages.reduce((counts, stage) => {
        counts[stage] = applications.filter(
          (application) => application.status === stage
        ).length;

        return counts;
      }, {}),
    [applications]
  );

  const getPercentage = (count) =>
    total > 0 ? Math.round((count / total) * 100) : 0;

  const movedBeyondApplied = total - stageCounts.Applied;

  const metrics = [
    {
      label: "Total applications",
      value: total,
      suffix: "",
      description: "Applications in your records",
    },
    {
      label: "Progressed applications",
      value: getPercentage(movedBeyondApplied),
      suffix: "%",
      description: `${movedBeyondApplied} moved beyond the applied stage`,
    },
    {
      label: "Interview rate",
      value: getPercentage(stageCounts.Interview),
      suffix: "%",
      description: `${stageCounts.Interview} currently at interview`,
    },
    {
      label: "Offer rate",
      value: getPercentage(stageCounts.Offer),
      suffix: "%",
      description: `${stageCounts.Offer} offers received`,
    },
  ];

  const monthlyData = useMemo(() => {
    const now = new Date();

    return Array.from({ length: 6 }, (_, index) => {
      const monthDate = new Date(
        now.getFullYear(),
        now.getMonth() - 5 + index,
        1
      );

      const count = applications.filter((application) => {
        const date = parseApplicationDate(application.dateApplied);

        return (
          date &&
          date.getFullYear() === monthDate.getFullYear() &&
          date.getMonth() === monthDate.getMonth()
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
  }, [applications]);

  const maxMonthlyCount = Math.max(
    1,
    ...monthlyData.map((month) => month.count)
  );

  const monthlyTotal = monthlyData.reduce(
    (sum, month) => sum + month.count,
    0
  );

  return (
    <section className="analytics-dashboard">
      <div className="analytics-metrics">
        {metrics.map((metric) => (
          <div className="analytics-metric" key={metric.label}>
            <div className="analytics-metric-label">
              {metric.label}
            </div>

            <div className="analytics-metric-value">
              {metric.value}
              {metric.suffix}
            </div>

            <p>{metric.description}</p>
          </div>
        ))}
      </div>

      <div className="analytics-grid">
        <section className="analytics-panel trend-panel">
          <div className="analytics-panel-heading">
            <div>
              <span className="section-index">
                APPLICATION ACTIVITY
              </span>
              <h2>Application trend</h2>
              <p>Applications submitted over the last six months.</p>
            </div>

            <span className="analytics-unit">6 MONTHS</span>
          </div>

          {monthlyTotal === 0 ? (
            <div className="analytics-empty">
              <div className="analytics-empty-mark">—</div>
              <strong>No application activity yet</strong>
              <p>
                Applications you add will appear here, grouped by submission
                month.
              </p>
            </div>
          ) : (
            <div
              className="trend-chart"
              role="img"
              aria-label="Monthly application counts for the latest six calendar months"
            >
              {monthlyData.map((month) => {
                const height =
                  month.count === 0
                    ? 0
                    : Math.max(
                        8,
                        (month.count / maxMonthlyCount) * 100
                      );

                return (
                  <div
                    className="trend-column"
                    key={`${month.year}-${month.label}`}
                  >
                    <div className="trend-count">{month.count}</div>

                    <div className="trend-bar-area">
                      <div
                        className={`trend-bar ${
                          month.count === 0 ? "zero" : ""
                        }`}
                        style={{ height: `${height}%` }}
                      />
                    </div>

                    <div className="trend-month">{month.label}</div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="chart-footnote">
            <span>MONTHLY SUBMISSIONS</span>
            <span>{monthlyTotal} APPLICATIONS</span>
          </div>
        </section>

        <section className="analytics-panel distribution-panel">
          <div className="analytics-panel-heading">
            <div>
              <span className="section-index">CURRENT STATUS</span>
              <h2>Status distribution</h2>
              <p>Where your applications stand today.</p>
            </div>
          </div>

          <div className="distribution-total">
            <strong>{total}</strong>
            <span>total records</span>
          </div>

          {total === 0 ? (
            <div className="distribution-empty">
              Add an application to see its status here.
            </div>
          ) : (
            <div className="distribution-list">
              {stages.map((stage) => {
                const count = stageCounts[stage];
                const percentage = getPercentage(count);

                return (
                  <div className="distribution-item" key={stage}>
                    <div className="distribution-heading">
                      <div className="distribution-name">
                        <span>{stage}</span>
                      </div>

                      <div className="distribution-values">
                        <strong>{count}</strong>
                        <span>{percentage}%</span>
                      </div>
                    </div>

                    <div className="distribution-track">
                      <div
                        className="distribution-fill"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <section className="analytics-note">
        <span className="analytics-note-marker"></span>
        <p>
          These figures are based on your saved application records. Status
          metrics use each application's current status, while the trend chart
          uses its submission date.
        </p>
      </section>
    </section>
  );
}

export default AnalyticsDashboard;
