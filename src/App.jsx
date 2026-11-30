import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import RecentApplications from "./components/RecentApplications";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationFilters from "./components/ApplicationFilters";
import KanbanBoard from "./components/KanbanBoard";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import Companies from "./components/Companies";
import DataBackup from "./components/DataBackup";

import { initialApplications } from "./data/initialApplications";
import useLocalStorage from "./hooks/useLocalStorage";

import "./App.css";

function getInitialTheme() {
  try {
    return window.localStorage.getItem("careertrack_theme") === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [theme, setTheme] = useState(getInitialTheme);

  const [applications, setApplications] = useLocalStorage(
    "careertrack_applications_v1",
    initialApplications
  );

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  // Apply the selected theme and remember it for the next visit.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      window.localStorage.setItem("careertrack_theme", theme);
    } catch {
      // The theme still works for this session if storage is unavailable.
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  const openAddForm = () => {
    setEditingApplication(null);
    setIsFormOpen(true);
  };

  const openEditForm = (application) => {
    setEditingApplication(application);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingApplication(null);
  };

  const handleSaveApplication = (formData) => {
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

    closeForm();
  };

  const handleDeleteApplication = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    setApplications((currentApplications) =>
      currentApplications.filter((application) => application.id !== id)
    );
  };

  const handleStatusChange = (id, newStatus) => {
    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application.id === id
          ? { ...application, status: newStatus }
          : application
      )
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("All");
    setSortBy("newest");
  };

  const handleImportApplications = (importedApplications) => {
    const confirmed = window.confirm(
      "Importing this backup will replace all your current applications. Continue?"
    );

    if (!confirmed) return false;

    setApplications(importedApplications);
    clearFilters();
    closeForm();

    return true;
  };

  const filteredApplications = applications.filter((application) => {
    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      application.company.toLowerCase().includes(query) ||
      application.role.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const sortedApplications = [...filteredApplications].sort((a, b) => {
    if (sortBy === "newest") {
      return b.dateApplied.localeCompare(a.dateApplied);
    }

    if (sortBy === "oldest") {
      return a.dateApplied.localeCompare(b.dateApplied);
    }

    if (sortBy === "company-asc") {
      return a.company.localeCompare(b.company);
    }

    if (sortBy === "company-desc") {
      return b.company.localeCompare(a.company);
    }

    return 0;
  });

  const totalApplications = applications.length;

  const inProgressApplications = applications.filter(
    (application) =>
      application.status === "Applied" ||
      application.status === "Assessment"
  ).length;

  const interviewApplications = applications.filter(
    (application) => application.status === "Interview"
  ).length;

  const offerApplications = applications.filter(
    (application) => application.status === "Offer"
  ).length;

  const renderPage = () => {
    switch (activePage) {
      case "Overview":
        return (
          <div className="overview-page">
            <div className="page-heading">
              <div>
                <p className="eyebrow">YOUR JOB SEARCH</p>
                <h1>Overview</h1>
                <p className="page-description">
                  Track your applications and keep your job search organized.
                </p>
              </div>

              <button className="primary-button" onClick={openAddForm}>
                + Add Application
              </button>
            </div>

            <div className="stats-grid">
              <StatCard
                title="Total Applications"
                value={totalApplications}
                description="All applications tracked"
              />

              <StatCard
                title="In Progress"
                value={inProgressApplications}
                description="Applied and assessment"
              />

              <StatCard
                title="Interviews"
                value={interviewApplications}
                description="Applications at interview stage"
              />

              <StatCard
                title="Offers"
                value={offerApplications}
                description="Offers received"
              />
            </div>

            <RecentApplications
              applications={[...applications]
                .sort((a, b) =>
                  b.dateApplied.localeCompare(a.dateApplied)
                )
                .slice(0, 5)}
              title="Recent Applications"
              description="Your latest job application activity."
              onViewAll={() => setActivePage("Applications")}
              onEdit={openEditForm}
              onDelete={handleDeleteApplication}
            />
          </div>
        );

      case "Applications":
        return (
          <div className="applications-page">
            <div className="page-heading">
              <div>
                <p className="eyebrow">APPLICATION MANAGEMENT</p>
                <h1>Applications</h1>
                <p className="page-description">
                  Manage, search, filter and update your job applications.
                </p>
              </div>

              <button className="primary-button" onClick={openAddForm}>
                + Add Application
              </button>
            </div>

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
              title="All Applications"
              description="Your complete job application list."
              emptyMessage="No applications match your search."
              onEdit={openEditForm}
              onDelete={handleDeleteApplication}
            />
          </div>
        );

      case "Kanban Board":
        return (
          <div className="kanban-page">
            <div className="page-heading">
              <div>
                <p className="eyebrow">APPLICATION WORKFLOW</p>
                <h1>Kanban Board</h1>
                <p className="page-description">
                  Move applications between stages as your job search
                  progresses.
                </p>
              </div>

              <button className="primary-button" onClick={openAddForm}>
                + Add Application
              </button>
            </div>

            <KanbanBoard
              applications={applications}
              onStatusChange={handleStatusChange}
              onEdit={openEditForm}
              onDelete={handleDeleteApplication}
            />
          </div>
        );

      case "Companies":
        return <Companies applications={applications} />;

      case "Analytics":
        return (
          <div className="analytics-page">
            <div className="page-heading">
              <div>
                <p className="eyebrow">JOB SEARCH INSIGHTS</p>
                <h1>Analytics</h1>
                <p className="page-description">
                  Understand your application activity and progress.
                </p>
              </div>
            </div>

            <AnalyticsDashboard applications={applications} />
          </div>
        );

      default:
        return (
          <div className="page-heading">
            <div>
              <p className="eyebrow">CAREERTRACK</p>
              <h1>Page not found</h1>
              <p className="page-description">
                Select a page from the sidebar.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="main-content">
        {renderPage()}
      </main>

      {isFormOpen && (
        <ApplicationForm
          application={editingApplication}
          onSave={handleSaveApplication}
          onClose={closeForm}
        />
      )}
    </div>
  );
}

export default App;
