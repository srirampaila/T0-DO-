# <img src="public/favicon.ico" width="36" height="36" valign="middle" /> TaskFlow Pro

> **AI-Inspired Modern Task Management Web Application**
>
> A client-side glassmorphic task workspace featuring natural language processing, predictive subtask generation, calendar planners, and productivity analytics.

[![MIT License](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![React Version](https://img.shields.io/badge/React-19.2.6-blue.svg)](package.json)
[![Vite Version](https://img.shields.io/badge/Vite-8.0.12-purple.svg)](package.json)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3.0-sky.svg)](package.json)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.40.0-pink.svg)](package.json)
[![Recharts](https://img.shields.io/badge/Recharts-3.8.1-orange.svg)](package.json)

---

## 📖 About Project

**TaskFlow Pro** is an AI-inspired task management tool designed to streamline planning and boost daily productivity. 

### Why It Was Developed
Traditional task managers are either too simple (static checklist drafts) or overly complex (requiring heavy inputs and multi-stage configurations). TaskFlow Pro bridges this gap. It provides:
1. **Interactive Simplicity**: Users can speak to their scheduler.
2. **Contextual Assistance**: Generates subtasks automatically depending on the title.
3. **Gamified Streaks**: Encourages tasks completion via milestone rewards.

### Who Can Use It
- **Software Engineers & Designers** managing complex design/code milestones.
- **Students & Researchers** planning study blocks, mock exams, and peer meetings.
- **Fitness Enthusiasts** organizing gym schedules, meal plans, and sets tracking.
- **General Users** seeking a private, offline task framework.

### Problems It Solves
- **Planning Friction**: Typing titles, selecting dates, picking times, and adding labels manually takes too long. TaskFlow Pro's **AI NLP Scheduler** parses these into structured data instantly.
- **Cognitive Load**: Users often do not know where to start. The **AI Subtask Suggester** lists steps automatically.
- **Privacy Intrusion**: Your plans stay yours. It uses client-side algorithms so no tasks are uploaded to external databases.

---

## 🎥 Watch Walkthrough Demo

Below is the recorded workflow walkthrough showing how to manage tasks, use AI scheduling, track statistics, and review achievements:

![TaskFlow Pro Walkthrough Walkthrough](demo/demo.webp)

*Note: You can review raw clips under the [demo/](file:///Users/srirampaila/Downloads/TO-DO-main/demo) directory: [demo.gif](file:///Users/srirampaila/Downloads/TO-DO-main/demo/demo.gif) and [demo.mp4](file:///Users/srirampaila/Downloads/TO-DO-main/demo/demo.mp4).*

---

## 🖼️ Application Screenshots

Explore the page layouts and interface designs of TaskFlow Pro:

| Screen | Preview Placeholder | Description |
| --- | --- | --- |
| **Login** | ![Login Screen](screenshots/login.png) | Glassmorphic form with real-time feedback. |
| **Signup** | ![Signup Screen](screenshots/signup.png) | Sign up form with active password strength scores. |
| **Dashboard** | ![Dashboard Screen](screenshots/dashboard.png) | Productivity overview, task counts, and streak widgets. |
| **Tasks** | ![Tasks Screen](screenshots/tasks.png) | Search lists, filtering menus, and category sorting. |
| **Kanban** | ![Kanban Screen](screenshots/kanban.png) | Four-column pipelines mapping task status. |
| **Calendar** | ![Calendar Screen](screenshots/calendar.png) | Click-to-create calendar planner view. |
| **Analytics** | ![Analytics Screen](screenshots/analytics.png) | Recharts weekly trends and category charts. |
| **AI NLP Scheduler** | ![AI NLP Scheduler](screenshots/nlp_scheduler.png) | Natural language quick-add bar in the navigation header. |
| **AI Subtask Suggester** | ![AI Subtask Suggester](screenshots/subtask_suggester.png) | Instant checklists based on task keywords. |
| **Notifications** | ![Notifications Screen](screenshots/notifications.png) | Navigation dropdown logging recent actions. |
| **Achievements** | ![Achievements Screen](screenshots/achievements.png) | Locked/unlocked badges and streak counts. |
| **Settings** | ![Settings Screen](screenshots/settings.png) | Avatar editors and notifications toggling. |
| **Mobile Layout** | ![Mobile View Screen](screenshots/mobile.png) | Drawer-based responsive sidebar layout. |

---

## 🛠️ Technology Stack

| Library / Tool | Version | Purpose in TaskFlow Pro |
| --- | --- | --- |
| **React.js** | `^19.2.6` | Component-driven UI framework |
| **Vite** | `^8.0.12` | Next-generation frontend build tooling |
| **JavaScript** | `ES6+` | Dynamic programming structure and data parsing |
| **Tailwind CSS** | `^4.3.0` | Modern, responsive utilities styling engine |
| **React Router DOM** | `^7.17.0` | Client-side routing management |
| **Framer Motion** | `^12.40.0` | High-performance interactive visual transitions |
| **Recharts** | `^3.8.1` | Configurable data charts mapping productivity |
| **Lucide React** | `^1.17.0` | Premium, cohesive icons system |
| **Local Storage** | *Native* | Device-level data storage for offline state syncing |

---

## 🧬 System Architecture

### Application Architecture
TaskFlow Pro isolates the UI component trees from states using global React Context layers.

```mermaid
graph TD
    UI[Views & Components DOM] --> Context[DataContext & ThemeContext]
    Context --> Storage[(Local Storage API)]
```

### Component Architecture
```mermaid
graph TD
    App[App.jsx] --> MainFrame[Main Workspace Shell]
    MainFrame --> Sidebar[Sidebar.jsx]
    MainFrame --> Navbar[Navbar.jsx]
    MainFrame --> Router[React Router DOM]
    Router --> Dashboard[DashboardView]
    Router --> Tasks[TasksView]
    Router --> Kanban[KanbanView]
    Router --> Calendar[CalendarView]
    Router --> Analytics[AnalyticsView]
    Router --> Settings[SettingsView]
    Tasks --> TaskModal[TaskModal.jsx]
```

### Data Flow Pipeline
```mermaid
sequenceDiagram
    participant User
    participant Component
    participant Context
    participant Storage
    User->>Component: Quick-schedule NLP Command
    Component->>Context: parseNLPCommand(text)
    Note over Context: Extracts description & dates
    Context->>Context: Update Tasks State (useState)
    Context->>Storage: Save task list (useEffect)
    Context-->>Component: Re-render DOM
```

### State Management Map
Central states maintained by **DataContext** include:
- `tasks`: Active items array.
- `streak`: Consecutive completion days count.
- `achievements`: Unlocked/locked badges dictionary.
- `user`: Configured user parameters and preferences.
- `notifications`: Notifications history array.

---

## 🗂️ Project Structure

For a complete breakdown of every file, check [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md).

```text
TaskFlow-Pro/
├── demo/                    # Walkthrough animation files (WebP, GIF)
├── docs/                    # Official reports (REPORT.pdf)
├── screenshots/             # Visual screenshots
├── src/
│   ├── assets/              # Static media assets
│   ├── components/          # Reusable UI parts (Navbar, Sidebar, TaskModal)
│   ├── context/             # React State Providers (DataContext, ThemeContext)
│   ├── views/               # Page components (Dashboard, Tasks, Kanban, Analytics)
│   └── App.jsx              # Main routing hub
└── package.json             # Workspace dependencies
```

---

## 🚀 Installation & Run Guide

### 1. Clone the Project
```bash
git clone https://github.com/srirampaila/TO-DO-main.git
cd TO-DO-main
```

### 2. Install Packages
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
👉 Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### 4. Build for Production
```bash
npm run build
npm run preview
```
👉 Preview production builds locally at **[http://localhost:4173](http://localhost:4173)**.

---

## 🔄 Application Workflow

```mermaid
graph LR
    User[User Session] --> Login{Authenticated?}
    Login -- No --> SignUP[Sign Up / Login Screen]
    Login -- Yes --> Dashboard[Dashboard metrics]
    Dashboard --> Tasks[Tasks CRUD Editor]
    Tasks --> NLP[AI NLP Command Parser]
    Tasks --> Subtasks[AI Subtask Generator]
    Tasks --> Kanban[Kanban pipeline Board]
    Tasks --> Calendar[Calendar View Plan]
    Tasks --> Analytics[Analytics Charts View]
    Tasks --> Logout[Logout Session]
```

---

## 🧠 AI Features Deep-Dive

### 1. Natural Language Processing (NLP) Scheduler
When creating a task, typing commands into the scheduling bar extracts schedules automatically:
* **Example 1**: `"Review Figma Landing Page tomorrow at 3 PM"`
  - *Extracted Title:* `Review Figma Landing Page`
  - *Extracted Date:* Tomorrow's date
  - *Extracted Time:* `15:00`
* **Example 2**: `"Deploy code build next Monday at 9:30 AM"`
  - *Extracted Title:* `Deploy code build`
  - *Extracted Date:* Computed relative next Monday's date
  - *Extracted Time:* `09:30`

### 2. Predictive Subtask Suggestion Engine
When you name your tasks in [TaskModal.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/components/TaskModal.jsx), the engine detects key terms to supply checklists:
- **Design keywords (`landing`, `website`, `portfolio`)**:
  - *Subtask suggestions:* Figuring grids wireframes, draft design tokens, build React components, animate with Framer Motion.
- **Academic keywords (`study`, `learn`, `exam`)**:
  - *Subtask suggestions:* Write out active recall flashcards, highlight book text, solve practice mock tests.

---

## 🧩 Module Breakdown

### 🔑 Authentication Module
Renders the `/login` view. Implements form toggles between login and signup, checks password scores dynamically based on complexity, validates email patterns, and simulates Google API authentications.

### 📊 Dashboard Module
Consolidates active key data. Displays responsive card elements with current streak flame widgets (`🔥`), lists unlocked/locked milestones, and draws light graph previews.

### 📝 Task Module
Central grid workspace. Organizes filter boxes to filter tasks by category, priority, and date, searches through titles/descriptions, and launches editing drawers.

### 📋 Kanban Module
Lanes indicating workflow progression: Todo, In Progress, Review, and Completed. Users can progress tasks through columns using direct check buttons.

### 📅 Calendar Module
Generates monthly calendar matrices, displays numeric markers of tasks due on given dates, and binds click triggers to launch prepopulated creation forms.

### 📈 Analytics Module
Consolidates Recharts graphics: productivity line graphs, status column bar charts, and category shares donut charts.

### 🔔 Notification Module
Navbar dropdown rendering the last 20 transaction notifications. Triggers warnings, successes, and alerts when tasks are managed.

### 🏆 Achievement Module
List badges such as "Unstoppable" or "Productivity Legend" based on task counts and consecutive day streaks.

### ⚙️ Settings Module
Handles changes to user details (avatar photo URLs, names, and emails) and updates alerts switches.

---

## 🔮 Future Enhancements

We have planned the following improvements for future releases:
1. **True LLM API Integrations**: Migrate from hardcoded client keyword maps to real OpenAI/Gemini APIs.
2. **HTML5 Drag-and-Drop**: Support smooth task dragging across Kanban columns.
3. **Global Dark/Light Theme Stylesheets**: Render full dark-mode layouts based on context toggles.
4. **Cloud Database synchronization**: Move to Supabase/Firebase backend architectures.
5. **Real-time Team collaboration**: Shared boards for team groups.
6. **Subtask Checklists in main view**: Expand and interact with subtasks without opening the editor.
7. **Google Calendar sync**: Synchronize dates and meetings.
8. **Progress Progressive Web App (PWA)**: Support offline usage and mobile shortcuts.
9. **Automated Weekly Email Digests**: Send summary reports of achievements.
10. **Rich-Text Editor**: Draft task descriptions using markdown.
11. **Vector Semantic Search**: Search tasks based on context instead of keywords.
12. **Recurring Tasks Planner**: Repeat tasks every week, day, or month.
13. **Audio Voice Command schedule**: Voice-driven task schedules.
14. **Time Tracker Tracker**: Integrated timers (Pomodoro widgets) inside active cards.
15. **Attachments Manager**: Add files or Figma links directly onto task cards.
16. **Priority auto-evaluation**: AI alerts when streaks drop or tasks approach deadlines.
17. **Localization support**: Support multi-language dashboards.
18. **Custom Labels editor**: Define color schemes and titles for new tags.
19. **Sound Effects**: Add audio triggers when milestones are completed.
20. **Admin Reports**: PDF generator export of analytics.

---

## 📄 Project Report

Read the comprehensive engineering report under [docs/REPORT.pdf](file:///Users/srirampaila/Downloads/TO-DO-main/docs/REPORT.pdf).

---

## 👤 Author
* **Sriram Paila** - Frontend Developer
* **GitHub**: [@srirampaila](https://github.com/srirampaila)

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
