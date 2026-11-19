
function ApplicationFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sortBy,
  onSortChange,
  resultCount,
  totalCount,
  onClear,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    statusFilter !== "all" ||
    sortBy !== "newest";

  return (
    <section className="filters-section">
      <div className="filters-toolbar">

        {/* SEARCH */}
        <div className="filter-control search-control">
          <label htmlFor="application-search">
            SEARCH APPLICATIONS
          </label>

          <input
            id="application-search"
            type="search"
            placeholder="Company or job role..."
            value={searchQuery}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
          />
        </div>

        {/* STATUS FILTER */}
        <div className="filter-control">
          <label htmlFor="status-filter">
            FILTER BY STATUS
          </label>

          <select
            id="status-filter"
            value={statusFilter}
            onChange={(event) =>
              onStatusChange(event.target.value)
            }
          >
            <option value="all">All statuses</option>
            <option value="Applied">Applied</option>
            <option value="Assessment">Assessment</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* SORT */}
        <div className="filter-control">
          <label htmlFor="sort-applications">
            SORT BY
          </label>

          <select
            id="sort-applications"
            value={sortBy}
            onChange={(event) =>
              onSortChange(event.target.value)
            }
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="company-asc">Company A – Z</option>
            <option value="company-desc">Company Z – A</option>
          </select>
        </div>

        {/* CLEAR FILTERS */}
        {hasActiveFilters && (
          <button
            className="clear-filters-button"
            onClick={onClear}
            type="button"
          >
            Clear filters ×
          </button>
        )}
      </div>

      <div className="filter-results">
        <span>
          SHOWING{" "}
          <strong>{resultCount}</strong>
          {" "}OF{" "}
          <strong>{totalCount}</strong>
          {" "}APPLICATIONS
        </span>

        {hasActiveFilters && (
          <span className="filter-active-label">
            FILTERS ACTIVE
          </span>
        )}
      </div>
    </section>
  );
}

export default ApplicationFilters;
