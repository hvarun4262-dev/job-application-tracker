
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

  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function KanbanBoard({
  applications,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const [draggingId, setDraggingId] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);

  function handleDragStart(event, application) {
    event.dataTransfer.setData("text/plain", String(application.id));
    event.dataTransfer.effectAllowed = "move";

    setDraggingId(application.id);
  }

  function handleDragOver(event, stage) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";

    setDragOverStage(stage);
  }

  function handleDrop(event, newStatus) {
    event.preventDefault();

    const applicationId = Number(
      event.dataTransfer.getData("text/plain")
    );

    const application = applications.find(
      (item) => item.id === applicationId
    );

    if (
      application &&
      application.status !== newStatus
    ) {
      onStatusChange(applicationId, newStatus);
    }

    setDraggingId(null);
    setDragOverStage(null);
  }

  function handleDragEnd() {
    setDraggingId(null);
    setDragOverStage(null);
  }

  return (
    <section className="kanban-section">
      <div className="kanban-intro">
        <p>DRAG APPLICATIONS TO UPDATE THEIR STATUS.</p>
        <span>{applications.length} TOTAL RECORDS</span>
      </div>

      <div className="kanban-board">
        {stages.map((stage, index) => {
          const stageApplications = applications.filter(
            (application) => application.status === stage
          );

          const isDragOver = dragOverStage === stage;

          return (
            <section
              className={`kanban-column ${
                isDragOver ? "drag-over" : ""
              }`}
              key={stage}
              onDragOver={(event) => handleDragOver(event, stage)}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setDragOverStage(null);
                }
              }}
              onDrop={(event) => handleDrop(event, stage)}
            >
              <header className="kanban-column-header">
                <div className="kanban-column-title">
                  <span className="kanban-stage-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h2>{stage}</h2>
                </div>

                <span className="kanban-column-count">
                  {stageApplications.length}
                </span>
              </header>

              <div className="kanban-column-body">
                {stageApplications.length === 0 ? (
                  <div className="kanban-empty">
                    {isDragOver
                      ? "Release to move here"
                      : "No applications in this stage"}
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
                        handleDragStart(event, application)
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

                      <div className="kanban-card-status">
                        <label htmlFor={`status-${application.id}`}>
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
                            <option value={option} key={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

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
