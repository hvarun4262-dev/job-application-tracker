
import { useRef, useState } from "react";

const VALID_STATUSES = [
  "Applied",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
];

const MAX_FILE_SIZE = 2 * 1024 * 1024;

function isValidDate(dateString) {
  if (
    typeof dateString !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(dateString)
  ) {
    return false;
  }

  const [year, month, day] = dateString.split("-").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function validateBackup(data) {
  if (
    !data ||
    data.format !== "careertrack-backup" ||
    data.version !== 1 ||
    !Array.isArray(data.applications)
  ) {
    throw new Error("Invalid CareerTrack backup format.");
  }

  if (data.applications.length > 5000) {
    throw new Error("Backup contains too many applications.");
  }

  const usedIds = new Set();

  return data.applications.map((application, index) => {
    if (
      !application ||
      typeof application !== "object" ||
      Array.isArray(application)
    ) {
      throw new Error(`Invalid application record at row ${index + 1}.`);
    }

    const { id, company, role, dateApplied, status } = application;

    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error(`Invalid ID at row ${index + 1}.`);
    }

    if (usedIds.has(id)) {
      throw new Error(`Duplicate ID found at row ${index + 1}.`);
    }

    usedIds.add(id);

    if (
      typeof company !== "string" ||
      !company.trim() ||
      typeof role !== "string" ||
      !role.trim()
    ) {
      throw new Error(`Missing company or role at row ${index + 1}.`);
    }

    if (!isValidDate(dateApplied)) {
      throw new Error(`Invalid application date at row ${index + 1}.`);
    }

    if (!VALID_STATUSES.includes(status)) {
      throw new Error(`Invalid application status at row ${index + 1}.`);
    }

    // Only accept the application fields our app supports.
    return {
      id,
      company: company.trim(),
      role: role.trim(),
      dateApplied,
      status,
    };
  });
}

function getLocalDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function DataBackup({ applications, onImport }) {
  const fileInputRef = useRef(null);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // EXPORT APPLICATION DATA
  function handleExport() {
    try {
      const backup = {
        format: "careertrack-backup",
        version: 1,
        exportedAt: new Date().toISOString(),
        applications,
      };

      const json = JSON.stringify(backup, null, 2);

      const blob = new Blob(
        [json],
        { type: "application/json" }
      );

      const downloadUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = downloadUrl;
      link.download = `careertrack-backup-${getLocalDate()}.json`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
      }, 1000);

      setMessageType("success");
      setMessage("Backup exported successfully.");

    } catch (error) {
      console.error("Export failed:", error);

      setMessageType("error");
      setMessage("Unable to export the backup.");
    }
  }

  // IMPORT APPLICATION DATA
  async function handleImport(event) {
    const input = event.currentTarget;
    const file = input.files?.[0];

    if (!file) return;

    try {
      if (
        !file.name.toLowerCase().endsWith(".json")
      ) {
        throw new Error("Please select a JSON backup file.");
      }

      if (file.size > MAX_FILE_SIZE) {
        throw new Error("Backup file exceeds the 2 MB limit.");
      }

      const fileContent = await file.text();

      const parsedData = JSON.parse(fileContent);

      const importedApplications = validateBackup(parsedData);

      const imported = onImport(importedApplications);

      if (imported) {
        setMessageType("success");
        setMessage(
          `${importedApplications.length} applications imported successfully.`
        );
      } else {
        setMessageType("");
        setMessage("");
      }

    } catch (error) {
      console.error("Import failed:", error);

      setMessageType("error");
      setMessage(
        error instanceof SyntaxError
          ? "Invalid JSON file. Please select a valid CareerTrack backup."
          : error.message
      );
    } finally {
      input.value = "";
    }
  }

  return (
    <section className="data-backup">

      <div className="backup-heading">
        <div>
          <span className="section-index">
            DATA / BACKUP
          </span>

          <h2>Manage your data</h2>

          <p>
            Export a backup or restore applications from a previous backup.
          </p>
        </div>

        <div className="backup-record-count">
          {applications.length} RECORDS
        </div>
      </div>

      <div className="backup-actions">

        <button
          type="button"
          className="secondary-button"
          onClick={handleExport}
        >
          ↓ Export backup
        </button>

        <button
          type="button"
          className="primary-button"
          onClick={() => fileInputRef.current?.click()}
        >
          ↑ Import backup
        </button>

        <input
          ref={fileInputRef}
          className="backup-file-input"
          type="file"
          accept=".json,application/json"
          onChange={handleImport}
        />

      </div>

      {message && (
        <p
          className={`backup-message ${messageType}`}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
      )}

    </section>
  );
}

export default DataBackup;
