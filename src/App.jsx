
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import RecentApplications from "./components/RecentApplications";

import { initialApplications } from "./data/initialApplications";

import "./App.css";

const pipelineStages = [
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
];

function App() {
  const [activePage, setActivePage] = useState("Overview");

  const applications = initialApplications;

  const totalApplications = applications.length;

  const inProgress = applications.filter((app) =>
    ["Applied", "Assessment"].includes(app.status)
  ).length;

  const interviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const offers = applications.filter(
    (app) => app.status === "Offer"
  ).length;

  const stats = [
    {
      title: "TOTAL APPLICATIONS",
      value: totalApplications,
      description: "Across all companies",
    },
    {
      title: "IN PROGRESS",
      value: inProgress,
      description: "Awaiting next steps",
    },
    {
      title: "INTERVIEWS",
      value: interviews,
      description: "Interview stage",
    },
    {
      title: "OFFERS",
      value: offers,
      description: "Offers received",
    },
  ];

  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        {activePage === "Overview" ? (
          <div className="dashboard-container">
            <header className="page-header">
              <div>
                <div className="page-eyebrow">
                  JOB SEARCH / OVERVIEW
                </div>

                <h1>Overview<span>.</span></h1>

                <p className="page-subtitle">
                  Your applications, interviews and next steps.
                </p>
              </div>

              <div className="header-date">
                <span>LOCAL DATE</span>
                <strong>{today}</strong>
              </div>
            </header>

            <section className="stats-section">
              <div className="stats-heading">
                <span>AT A GLANCE</span>
                <span>01 — 04</span>
              </div>

              <div className="stats-grid">
                {stats.map((stat) => (
                  <StatCard
                    key={stat.title}
                    title={stat.title}
                    value={stat.value}
                    description={stat.description}
                  />
                ))}
              </div>
            </section>

            <div className="dashboard-grid">
              <RecentApplications
                applications={applications}
                onViewAll={() => setActivePage("Applications")}
              />

              <section className="pipeline-section">
                <div className="section-heading">
                  <div>
                    <span className="section-index">
                      02 / BREAKDOWN
                    </span>

                    <h2>Application pipeline</h2>

                    <p>
                      Where each application stands.
                    </p>
                  </div>
                </div>

                <div className="pipeline-summary">
                  <strong>{totalApplications}</strong>
                  <span>applications tracked</span>
                </div>

                <div className="pipeline-list">
                  {pipelineStages.map((stage, index) => {
                    const count = applications.filter(
                      (app) => app.status === stage
                    ).length;

                    const percentage = totalApplications
                      ? (count / totalApplications) * 100
                      : 0;

                    return (
                      <div
                        className="pipeline-item"
                        key={stage}
                      >
                        <div className="pipeline-info">
                          <span className="pipeline-number">
                            0{index + 1}
                          </span>

                          <span className="pipeline-name">
                            {stage}
                          </span>

                          <span className="pipeline-count">
                            {count}
                          </span>
                        </div>

                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{
                              width: `${percentage}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="pipeline-note">
                  Distribution is calculated from your
                  current application records.
                </p>
              </section>
            </div>

            <footer className="dashboard-footer">
              <span>CAREERTRACK © 2026</span>
              <span>BUILT TO KEEP YOUR JOB SEARCH ORGANIZED.</span>
            </footer>
          </div>
        ) : (
          <section className="placeholder-page">
            <span className="section-index">
              CAREERTRACK / WORKSPACE
            </span>

            <h1>{activePage}<span>.</span></h1>

            <p>
              This section is planned for the next
              development stage.
            </p>

            <button
              className="text-button back-button"
              onClick={() => setActivePage("Overview")}
            >
              ← Return to overview
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
