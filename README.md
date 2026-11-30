
# CareerTrack – Job Application Tracker

CareerTrack is a React-based job application tracker that helps users organize their job search, manage applications, monitor progress, and analyze application activity.

## Features

- **Overview Dashboard** – View application statistics and recent activity.
- **Application Management** – Add, edit, and delete job applications.
- **Search and Filters** – Search applications, filter by status, and sort results.
- **Kanban Board** – Track application progress across different stages using drag and drop.
- **Companies Dashboard** – View companies and the roles applied for.
- **Analytics Dashboard** – Visualize application activity and status distribution.
- **Local Storage** – Automatically save application data in the browser.
- **Data Backup** – Export and import application data using JSON files.

## Tech Stack

- React
- JavaScript
- HTML
- CSS
- Vite
- Browser Local Storage

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/hvarun4262-dev/job-application-tracker.git
```

### 2. Navigate to the project folder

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

Open the local URL displayed in your terminal.

## Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Data Storage

CareerTrack uses browser Local Storage to persist application data.

Data is stored locally in the browser and is not automatically synchronized across devices or browsers.

Users can export their application data as a JSON backup and import it when needed.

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
├── index.css
└── main.jsx

index.html
package.json
vite.config.js
```

## Author

Varun Reddy

GitHub: https://github.com/hvarun4262-dev
