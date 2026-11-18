
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import RecentApplications from "./components/RecentApplications";

import { initialApplications } from "./data/initialApplications";

import "./App.css";

const pipelineStages = [
  { label: "Applied", color: "stage-applied" },
  { label: "Assessment", color: "stage-assessment" },
  { label: "Interview", color: "stage-interview" },
  { label: "Offer", color: "stage-offer" },
  { label: "Rejected", color: "stage-rejected" },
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
      title: "Total Applications",
      value: totalApplications,
      description: "All tracked applications",
      icon: "▤",
      color: "blue",
    },
    {
      title: "In Progress",
      value: inProgress,
      description: "Waiting for next steps",
      icon: "◷",
      color: "orange",
    },
    {
      title: "Interviews",
      value: interviews,
      description: "Interview stage",
      icon: "↗",
      color: "purple",
    },
    {
      title: "Offers Received",
      value: offers,
      description: "Successful applications",
      icon: "✦",
      color: "green",
    },
  ];

  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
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
                <p className="page-eyebrow">YOUR JOB SEARCH</p>
                <h1>Overview</h1>
                <p className="page-subtitle">
                  Here's an overview of your job search progress.
                </p>
              </div>

              <div className="date-card">
                <span className="date-icon">▦</span>
                <div>
                  <span className="date-label">TODAY</span>
                  <p>{today}</p>
                </div>
              </div>
            </header>

            <section className="stats-grid">
              {stats.map((stat) => (
                <StatCard
                  key={stat.title}
                  title={stat.title}
                  value={stat.value}
                  description={stat.description}
                  icon={stat.icon}
                  color={stat.color}
                />
              ))}
            </section>

            <section className="dashboard-grid">
              <RecentApplications
                applications={applications}
                onViewAll={() => setActivePage("Applications")}
              />

              <section className="panel pipeline-panel">
                <div className="panel-header">
                  <div>
                    <h2>Application Pipeline</h2>
                    <p>Track your application stages</p>
                  </div>
                </div>

                <div className="pipeline-total">
                  <div>
                    <span className="pipeline-number">
                      {totalApplications}
                    </span>
                    <span className="pipeline-caption">
                      Total applications
                    </span>
                  </div>

                  <span className="pipeline-symbol">↗</span>
                </div>

                <div className="pipeline-list">
                  {pipelineStages.map((stage) => {
                    const count = applications.filter(
                      (app) => app.status === stage.label
                    ).length;

                    const percentage = totalApplications
                      ? (count / totalApplications) * 100
                      : 0;

                    return (
                      <div className="pipeline-item" key={stage.label}>
                        <div className="pipeline-item-header">
                          <div className="pipeline-stage-name">
                            <span className={`pipeline-dot ${stage.color}`}></span>
                            <span>{stage.label}</span>
                          </div>

                          <span className="pipeline-count">{count}</span>
                        </div>

                        <div className="progress-track">
                          <div
                            className={`progress-fill ${stage.color}`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pipeline-footer">
                  Pipeline distribution based on your tracked applications.
                </div>
              </section>
            </section>

            <footer className="dashboard-footer">
              <span>CareerTrack</span>
              <span>Stay organized. Keep moving forward.</span>
            </footer>
          </div>
        ) : (
          <section className="placeholder-page">
            <div className="placeholder-icon">✦</div>

            <p className="page-eyebrow">CAREERTRACK WORKSPACE</p>

            <h1>{activePage}</h1>

            <p>
              This section is part of your CareerTrack dashboard.
              We'll build it in an upcoming development stage.
            </p>

            <button
              className="back-button"
              onClick={() => setActivePage("Overview")}
            >
              ← Back to Overview
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
