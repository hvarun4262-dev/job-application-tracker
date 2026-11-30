
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import RecentApplications from "./components/RecentApplications";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationFilters from "./components/ApplicationFilters";
import KanbanBoard from "./components/KanbanBoard";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import DataBackup from "./components/DataBackup";
import Companies from "./components/Companies";

import { initialApplications } from "./data/initialApplications";
import useLocalStorage from "./hooks/useLocalStorage";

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

  // Persistent application records.
  const [applications, setApplications] = useLocalStorage(
    "careertrack_applications_v1",
    initialApplications
  );

  // Application form states.
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  // Search, filter and sorting states.
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // OPEN ADD FORM
  function openAddForm() {
    setEditingApplication(null);
    setIsFormOpen(true);
  }

  // OPEN EDIT FORM
  function openEditForm(application) {
    setEditingApplication(application);
    setIsFormOpen(true);
  }

  // CREATE OR UPDATE APPLICATION
  function handleSaveApplication(formData) {
    if (editingApplication) {
      setApplications((currentApplications) =>
        currentApplications.map((application) =>
          application.id === editingApplication.id
            ? { ...application, ...formData }
            : application
        )
      );
    } else {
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

  // DELETE APPLICATION
  function handleDeleteApplication(id) {
    const application = applications.find(
      (item) => item.id === id
    );

    if (!application) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete the application for ${application.company}?`
    );

    if (!confirmed) return;

    setApplications((currentApplications) =>
      currentApplications.filter((item) => item.id !== id)
    );
  }

  // UPDATE APPLICATION STATUS FROM KANBAN
  function handleStatusChange(id, newStatus) {
    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === id
          ? { ...application, status: newStatus }
          : application
      )
    );
  }

  // CLEAR SEARCH AND FILTERS
  function clearFilters() {
    setSearchQuery("");
    setStatusFilter("all");
    setSortBy("newest");
  }

  // NEW: IMPORT APPLICATION BACKUP
  function handleImportApplications(importedApplications) {
    const confirmed = window.confirm(
      `Import ${importedApplications.length} applications and replace your current ${applications.length} records? This action cannot be undone.`
    );

    if (!confirmed) {
      return false;
    }

    setApplications(importedApplications);

    // Reset search and filters after importing.
    clearFilters();

    // Close any open edit form.
    setIsFormOpen(false);
    setEditingApplication(null);

    return true;
  }

  // SEARCH AND FILTER
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      `${application.company} ${application.role}`
        .toLowerCase()
        .includes(normalizedQuery);

    const matchesStatus =
      statusFilter === "all" ||
      application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // SORT APPLICATIONS
  const sortedApplications = [...filteredApplications].sort(
    (a, b) => {
      switch (sortBy) {
        case "oldest":
          return a.dateApplied.localeCompare(b.dateApplied);

        case "company-asc":
          return a.company.localeCompare(b.company);

        case "company-desc":
          return b.company.localeCompare(a.company);

        case "newest":
        default:
          return b.dateApplied.localeCompare(a.dateApplied);
      }
    }
  );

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

        {/* OVERVIEW PAGE */}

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

                    <p>Where each application stands.</p>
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
                      <div className="pipeline-item" key={stage}>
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
                  Distribution is calculated from your current application records.
                </p>
              </section>

            </div>

            <footer className="dashboard-footer">
              <span>CAREERTRACK © 2026</span>
              <span>BUILT TO KEEP YOUR JOB SEARCH ORGANIZED.</span>
            </footer>

          </div>

        ) : activePage === "Applications" ? (

          /* APPLICATIONS PAGE */

          <div className="dashboard-container applications-page">

            <header className="page-header">
              <div>
                <div className="page-eyebrow">
                  JOB SEARCH / RECORDS
                </div>

                <h1>Applications<span>.</span></h1>

                <p className="page-subtitle">
                  Search, organize and manage your applications.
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

            {/* DATA BACKUP */}

            <DataBackup
              applications={applications}
              onImport={handleImportApplications}
            />

            <ApplicationFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              resultCount={sortedApplications.length}
              totalCount={applications.length}
              onClear={clearFilters}
            />

            <RecentApplications
              applications={sortedApplications}
              onEdit={openEditForm}
              onDelete={handleDeleteApplication}
              title="All applications"
              description="Your complete job application history."
              emptyMessage={
                applications.length === 0
                  ? "No applications yet. Add your first application."
                  : "No applications match your search or filters."
              }
            />

            <footer className="dashboard-footer">
              <span>CAREERTRACK © 2026</span>
              <span>
                {sortedApplications.length} OF {totalApplications} RECORDS SHOWN.
              </span>
            </footer>

          </div>

        ) : activePage === "Kanban Board" ? (

          /* KANBAN BOARD */

          <div className="dashboard-container kanban-page">

            <header className="page-header">
              <div>
                <div className="page-eyebrow">
                  JOB SEARCH / WORKFLOW
                </div>

                <h1>Kanban Board<span>.</span></h1>

                <p className="page-subtitle">
                  Track every application from submission to final decision.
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

            <KanbanBoard
              applications={applications}
              onStatusChange={handleStatusChange}
              onEdit={openEditForm}
              onDelete={handleDeleteApplication}
            />

            <footer className="dashboard-footer">
              <span>CAREERTRACK © 2026</span>
              <span>FIVE STAGES / ONE APPLICATION PIPELINE.</span>
            </footer>

          </div>

        ) : activePage === "Analytics" ? (

          /* ANALYTICS PAGE */

          <div className="dashboard-container analytics-page">

            <header className="page-header">
              <div>
                <div className="page-eyebrow">
                  JOB SEARCH / PERFORMANCE
                </div>

                <h1>Analytics<span>.</span></h1>

                <p className="page-subtitle">
                  Understand your application activity and progress.
                </p>
              </div>

              <div className="header-actions">
                <div className="header-date">
                  <span>TOTAL RECORDS</span>
                  <strong>{totalApplications} applications</strong>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setActivePage("Applications")}
                >
                  View applications →
                </button>
              </div>
            </header>

            <AnalyticsDashboard
              applications={applications}
            />

            <footer className="dashboard-footer">
              <span>CAREERTRACK © 2026</span>
              <span>ANALYTICS / BASED ON CURRENT RECORDS.</span>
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
              This section is planned for the next development stage.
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
