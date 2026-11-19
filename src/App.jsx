
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import RecentApplications from "./components/RecentApplications";
import ApplicationForm from "./components/ApplicationForm";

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

  // Store application records in React state.
  const [applications, setApplications] = useState(
    () => initialApplications
  );

  // Control whether the form is visible.
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Store the application currently being edited.
  const [editingApplication, setEditingApplication] = useState(null);

  // Open an empty form for adding an application.
  function openAddForm() {
    setEditingApplication(null);
    setIsFormOpen(true);
  }

  // Open the form with existing application details.
  function openEditForm(application) {
    setEditingApplication(application);
    setIsFormOpen(true);
  }

  // Save a new application or update an existing one.
  function handleSaveApplication(formData) {
    if (editingApplication) {
      // UPDATE operation
      setApplications((currentApplications) =>
        currentApplications.map((application) =>
          application.id === editingApplication.id
            ? { ...application, ...formData }
            : application
        )
      );
    } else {
      // CREATE operation
      const newApplication = {
        id: Date.now(),
        ...formData,
      };

      setApplications((currentApplications) => [
        newApplication,
        ...currentApplications,
      ]);
    }

    setIsFormOpen(false);
    setEditingApplication(null);
  }

  // Delete an application after user confirmation.
  function handleDeleteApplication(id) {
    const application = applications.find(
      (item) => item.id === id
    );

    if (!application) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete the application for ${application.company}?`
    );

    if (!confirmed) return;

    // DELETE operation
    setApplications((currentApplications) =>
      currentApplications.filter(
        (item) => item.id !== id
      )
    );
  }

  // DASHBOARD STATISTICS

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

            {/* OVERVIEW HEADER */}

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

              <div className="header-actions">
                <div className="header-date">
                  <span>LOCAL DATE</span>
                  <strong>{today}</strong>
                </div>

                <button
                  className="primary-button"
                  onClick={openAddForm}
                >
                  + Add application
                </button>
              </div>
            </header>

            {/* STATISTICS */}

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

            {/* RECENT APPLICATIONS AND PIPELINE */}

            <div className="dashboard-grid">

              <RecentApplications
                applications={applications.slice(0, 5)}
                onViewAll={() => setActivePage("Applications")}
                onEdit={openEditForm}
                onDelete={handleDeleteApplication}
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

        ) : activePage === "Applications" ? (
          /* ALL APPLICATIONS PAGE */

          <div className="dashboard-container applications-page">
            <header className="page-header">
              <div>
                <div className="page-eyebrow">
                  JOB SEARCH / RECORDS
                </div>

                <h1>Applications<span>.</span></h1>

                <p className="page-subtitle">
                  Manage and update your job applications.
                </p>
              </div>

              <div className="header-actions">
                <div className="header-date">
                  <span>TOTAL RECORDS</span>
                  <strong>{totalApplications} applications</strong>
                </div>

                <button
                  className="primary-button"
                  onClick={openAddForm}
                >
                  + Add application
                </button>
              </div>
            </header>

            <RecentApplications
              applications={applications}
              onEdit={openEditForm}
              onDelete={handleDeleteApplication}
              title="All applications"
              description="Your complete job application history."
            />

            <footer className="dashboard-footer">
              <span>CAREERTRACK © 2026</span>
              <span>{totalApplications} RECORDS TRACKED.</span>
            </footer>
          </div>

        ) : (
          /* REMAINING PLACEHOLDER PAGES */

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

        {/* ADD / EDIT APPLICATION MODAL */}

        {isFormOpen && (
          <ApplicationForm
            application={editingApplication}
            onClose={() => {
              setIsFormOpen(false);
              setEditingApplication(null);
            }}
            onSave={handleSaveApplication}
          />
        )}
      </main>
    </div>
  );
}

export default App;
