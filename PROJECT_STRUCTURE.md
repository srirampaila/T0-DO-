# Project Structure

This document details the directory layout and file organization of **TaskFlow Pro**.

---

## 📂 Directory Tree

```text
TaskFlow-Pro/
├── demo/                    # Walkthrough animation recordings
│   └── demo.webp            # Recorded browser interactive walkthrough
├── docs/                    # Official documentation reports & PDFs
│   └── REPORT.pdf           # Comprehensive project design report
├── screenshots/             # Interface design screenshots
├── public/                  # Static assets (favicons, manifest metadata)
├── src/                     # Source application workspace
│   ├── assets/              # Branding images and icons
│   ├── components/          # Reusable shared UI widgets
│   │   ├── Navbar.jsx       # Header navigation & Quick NLP scheduling
│   │   ├── Sidebar.jsx      # Navigation drawer framework
│   │   ├── StatCard.jsx     # Dashboard metric preview cards
│   │   └── TaskModal.jsx    # Central task detail editor & AI Suggester
│   ├── context/             # React Context state layers
│   │   ├── DataContext.jsx  # Main data hooks (tasks, streaks, NLP parsing)
│   │   └── ThemeContext.jsx # Light/dark preference synchronization
│   ├── views/               # Multi-page routing views
│   │   ├── Analytics.jsx    # Graphical productivity charts
│   │   ├── CalendarView.jsx # Date Grid view planner interface
│   │   ├── Dashboard.jsx    # Metric overview and quick list boards
│   │   ├── Kanban.jsx       # Column status pipelines
│   │   ├── Login.jsx        # Glassmorphic auth (login & signup forms)
│   │   ├── Settings.jsx     # Config files and settings
│   │   └── Tasks.jsx        # Master search, filter, and sorting grid
│   ├── App.jsx              # Routing wrap and global drawer setup
│   ├── index.css            # Base Tailwind CSS styles and design variables
│   └── main.jsx             # React DOM entry point
├── eslint.config.js         # JavaScript standards checking rules
├── index.html               # Main template structure
├── LICENSE                  # MIT License standard
├── package.json             # NPM dependencies registry
├── tailwind.config.js       # Custom design system configurations
└── vite.config.js           # Vite development and bundler configs
```

---

## 🧩 Architectural Modules Breakdown

### 1. Context (State Layer)
- **[DataContext.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/context/DataContext.jsx)**: Implements local storage mapping, CRUD operations, NLP scheduling commands, subtask generation arrays, achievements and streak checking algorithms.
- **[ThemeContext.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/context/ThemeContext.jsx)**: Saves visual settings and coordinates system themes.

### 2. Views (Page Routing)
- **[Login.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/views/Login.jsx)**: Handles login, signup forms, password strength checkers, and loading indicators.
- **[Dashboard.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/views/Dashboard.jsx)**: Consolidates user stats, badges, and quick views.
- **[Tasks.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/views/Tasks.jsx)**: The central control panel to search, categorize, and filter task items.
- **[Kanban.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/views/Kanban.jsx)**: Columns separating Todo, In Progress, Review, and Completed stages.
- **[CalendarView.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/views/CalendarView.jsx)**: Grid to schedule tasks on specific days.
- **[Analytics.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/views/Analytics.jsx)**: Renders interactive charts (Recharts) showing task statuses and completion trends.
- **[Settings.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/views/Settings.jsx)**: Profile edit forms and notifications toggles.

### 3. Components (Visual UI Pieces)
- **[Navbar.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/components/Navbar.jsx)**: Header containing search, notifications dropdown, and quick NLP command scheduling.
- **[Sidebar.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/components/Sidebar.jsx)**: Houses view routing anchors and the active day streak counter.
- **[TaskModal.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/components/TaskModal.jsx)**: Central editor modal triggered for edits and creation, including the AI Subtask Suggester list.
