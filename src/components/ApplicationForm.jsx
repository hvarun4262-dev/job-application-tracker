
import { useState } from "react";

function getLocalDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function ApplicationForm({ application, onClose, onSave }) {
  const [formData, setFormData] = useState({
    company: application?.company || "",
    role: application?.role || "",
    dateApplied: application?.dateApplied || getLocalDate(),
    status: application?.status || "Applied",
  });

  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const company = formData.company.trim();
    const role = formData.role.trim();

    if (!company || !role) {
      setError("Company name and job role are required.");
      return;
    }

    setError("");

    onSave({
      company,
      role,
      dateApplied: formData.dateApplied,
      status: formData.status,
    });
  }

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <section
        className="application-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <div>
            <span className="section-index">
              APPLICATION RECORD
            </span>

            <h2 id="form-title">
              {application ? "Edit application" : "Add application"}
              <span>.</span>
            </h2>

            <p>
              {application
                ? "Update the details of this application."
                : "Enter the details of the job you applied for."}
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close form"
          >
            ×
          </button>
        </header>

        <form onSubmit={handleSubmit} className="application-form">
          <div className="form-field">
            <label htmlFor="company">COMPANY NAME</label>

            <input
              id="company"
              type="text"
              name="company"
              placeholder="e.g. Google"
              value={formData.company}
              onChange={handleChange}
              required
              autoFocus
            />
          </div>

          <div className="form-field">
            <label htmlFor="role">JOB ROLE</label>

            <input
              id="role"
              type="text"
              name="role"
              placeholder="e.g. Frontend Developer Intern"
              value={formData.role}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="dateApplied">DATE APPLIED</label>

              <input
                id="dateApplied"
                type="date"
                name="dateApplied"
                value={formData.dateApplied}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="status">APPLICATION STATUS</label>

              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Assessment">Assessment</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
            >
              {application ? "Save changes" : "Add application"}
              <span>→</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ApplicationForm;
