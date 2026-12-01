# CareerTrack — Job Application Tracker

CareerTrack is a React application for keeping a job search organized in one place. Track applications, follow each opportunity through its hiring stages, keep a directory of companies, and review progress from a simple dashboard.

## Features

### Overview
- See the total number of applications, applications in progress, interviews, and offers.
- Review your five most recent applications.

### Application management
- Add, edit, and delete application records.
- Search by company or job role.
- Filter by application status.
- Sort by application date or company name.

Each application record includes:
- Company
- Job role
- Date applied
- Current status

Supported statuses: **Applied**, **Assessment**, **Interview**, **Offer**, and **Rejected**.

### Kanban board
- View applications grouped by hiring stage.
- Drag and drop an application between columns to update its status.
- Change a status from the card's dropdown as an alternative.

### Companies
- View a directory of companies based on your saved applications.
- Search the directory by company name.
- Expand a company to see its application history and statuses.

### Analytics
- View application and progression metrics.
- See application submissions over the latest six calendar months.
- Review the current distribution of applications across statuses.

### Light and dark themes
- Switch between light mode and dark mode from the sidebar.
- Your theme choice is saved in browser Local Storage and restored on your next visit.

### Data backup
- Export your application records to a JSON backup file.
- Import a previously exported CareerTrack JSON backup.
- Importing a backup replaces the current application records after confirmation.

## Tech Stack

- **React** — UI components and application state
- **JavaScript** — application logic
- **CSS** — layout, responsive styling, and light/dark themes
- **Vite** — development server and production build
- **Browser Local Storage** — persistence for application records and theme preference

## Getting Started

### Prerequisites

Install Node.js and npm.

### 1. Clone the repository

```bash
git clone https://github.com/hvarun4262-dev/job-application-tracker.git
```

### 2. Open the project folder

```bash
cd job-application-tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed in the terminal.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Build for Production

Create an optimized production build:

```bash
npm run build
```

To preview that build locally:

```bash
npm run preview
```

## Data and Privacy

CareerTrack stores application records in your browser's Local Storage under `careertrack_applications_v1`. The selected theme is stored separately under `careertrack_theme`.

Application data is local to the browser and browser profile being used. It is **not automatically synchronized** between devices or browsers, and this project does not currently provide a cloud database or account-based sync.

Use **Export backup** to download a JSON copy of your records. Keep that file somewhere safe. Importing a backup replaces the records currently stored in the app after you confirm the action.

## Project Structure

```text
src/
├── components/
│   ├── Sidebar.jsx
│   ├── StatCard.jsx
│   ├── RecentApplications.jsx
│   ├── ApplicationForm.jsx
│   ├── ApplicationFilters.jsx
│   ├── KanbanBoard.jsx
│   ├── Companies.jsx
│   ├── AnalyticsDashboard.jsx
│   └── DataBackup.jsx
├── data/
│   └── initialApplications.js
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── App.css
├── Polish.css
├── Theme.css
├── index.css
└── main.jsx

index.html
package.json
vite.config.js
```

## Author

**Varun Reddy**

GitHub: https://github.com/hvarun4262-dev

## Repository

https://github.com/hvarun4262-dev/job-application-tracker
