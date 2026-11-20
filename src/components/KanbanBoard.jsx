
import { useState } from "react";

const stages = [
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
];

function formatDate(dateString) {
  if (!dateString) return "—";

  const [year, month, day] = dateString.split("-").map(Number);

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

function KanbanBoard({
  applications,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const [draggingId, setDraggingId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);

  // Start dragging an application.
  function handleDragStart(event, applicationId) {
    event.dataTransfer.setData(
      "text/plain",
      String(applicationId)
    );

    event.dataTransfer.effectAllowed = "move";

    setDraggingId(applicationId);
  }

  // Allow applications to be dropped into a column.
  function handleDragOver(event, stage) {
    event.preventDefault();

    event.dataTransfer.dropEffect = "move";

    setDragOverStage(stage);
  }

  // Handle dropping an application into another column.
  function handleDrop(event, newStatus) {
    event.preventDefault();

    const applicationId = Number(
      event.dataTransfer.getData("text/plain")
    );

    if (Number.isInteger(applicationId) && applicationId > 0) {
      onStatusChange(applicationId, newStatus);
    }

    setDraggingId(null);
    setDragOverStage(null);
  }

  // Clear drag state when dragging ends.
  function handleDragEnd() {
    setDraggingId(null);
    setDragOverStage(null);
  }

  return (
    <section className="kanban-section">

      <div className="kanban-intro">
        <p>
          DRAG APPLICATIONS BETWEEN STAGES TO UPDATE THEIR STATUS.
        </p>

        <span>
          {applications.length} TOTAL RECORDS
        </span>
      </div>

      <div className="kanban-board">
        {stages.map((stage, index) => {

          // Get applications belonging to this stage.
          const stageApplications = applications.filter(
            (application) => application.status === stage
          );

          return (
            <section
              className={`kanban-column ${
                dragOverStage === stage ? "drag-over" : ""
              }`}
              key={stage}
              onDragOver={(event) => handleDragOver(event, stage)}
              onDrop={(event) => handleDrop(event, stage)}
            >

              {/* COLUMN HEADER */}

              <header className="kanban-column-header">
                <div className="kanban-column-title">
                  <span className="kanban-stage-index">
                    0{index + 1}
                  </span>

                  <h2>{stage}</h2>
                </div>

                <span className="kanban-column-count">
                  {stageApplications.length}
                </span>
              </header>

              {/* APPLICATION CARDS */}

              <div className="kanban-column-body">

                {stageApplications.length === 0 ? (
                  <div className="kanban-empty">
                    Drop an application here
                  </div>
                ) : (
                  stageApplications.map((application) => (
                    <article
                      className={`kanban-card ${
                        draggingId === application.id
                          ? "is-dragging"
                          : ""
                      }`}
                      key={application.id}
                      draggable
                      onDragStart={(event) =>
                        handleDragStart(event, application.id)
                      }
                      onDragEnd={handleDragEnd}
                    >

                      <div className="kanban-card-header">
                        <span className="kanban-card-company">
                          {application.company}
                        </span>

                        <span className="kanban-card-id">
                          #{application.id}
                        </span>
                      </div>

                      <h3 className="kanban-card-role">
                        {application.role}
                      </h3>

                      <div className="kanban-card-date">
                        APPLIED ON {formatDate(application.dateApplied)}
                      </div>

                      {/* ALTERNATIVE WAY TO CHANGE STATUS */}

                      <div className="kanban-card-status">
                        <label
                          htmlFor={`status-${application.id}`}
                        >
                          MOVE TO
                        </label>

                        <select
                          id={`status-${application.id}`}
                          value={application.status}
                          aria-label={`Change ${application.company} application status`}
                          onChange={(event) =>
                            onStatusChange(
                              application.id,
                              event.target.value
                            )
                          }
                        >
                          {stages.map((option) => (
                            <option
                              value={option}
                              key={option}
                            >
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* CARD ACTIONS */}

                      <div className="kanban-card-actions">
                        <button
                          type="button"
                          onClick={() => onEdit(application)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="kanban-delete"
                          onClick={() => onDelete(application.id)}
                        >
                          Delete
                        </button>
                      </div>

                    </article>
                  ))
                )}

              </div>
            </section>
          );
        })}
      </div>

      <div className="kanban-footer">
        <span>5 APPLICATION STAGES</span>
        <span>STATUS UPDATES REFLECT ACROSS CAREERTRACK.</span>
      </div>

    </section>
  );
}

export default KanbanBoard;
