# System Architecture & Design

This document details the architectural design, component hierarchy, state management, and data flow of **TaskFlow Pro**.

---

## 🏛️ Application Architecture

TaskFlow Pro is designed as a modular, client-side Single Page Application (SPA) built on **React.js** and **Vite**, styled with **Tailwind CSS**, and animated with **Framer Motion**.

```mermaid
graph TD
    subgraph Client Browser
        UI[React View DOM] --> Components[Reusable UI Components]
        Components --> Context[React Context Providers]
        Context --> Storage[Local Storage API]
    end
    
    subgraph Data Layers
        Context -- ThemeContext -- Theme Preference
        Context -- DataContext -- Tasks, Streaks, Badges
    end
```

---

## 🧩 Component Hierarchy

The React component tree is wrapped by global providers and manages view switching via React Router DOM.

```mermaid
graph TD
    App[App.jsx] --> ThemeProvider[ThemeContext.Provider]
    ThemeProvider --> DataProvider[DataContext.Provider]
    
    subgraph Views (Authenticated Routes)
        DataProvider --> Dashboard[Dashboard.jsx]
        DataProvider --> Tasks[Tasks.jsx]
        DataProvider --> Kanban[Kanban.jsx]
        DataProvider --> Calendar[CalendarView.jsx]
        DataProvider --> Analytics[Analytics.jsx]
        DataProvider --> Settings[Settings.jsx]
    end
    
    subgraph Layout Shell
        DataProvider --> Navbar[Navbar.jsx]
        DataProvider --> Sidebar[Sidebar.jsx]
        DataProvider --> TaskModal[TaskModal.jsx]
    end
    
    subgraph Unauthenticated Route
        DataProvider --> Login[Login.jsx]
    end
```

---

## 🔄 Data Flow & State Management

TaskFlow Pro maintains centralized state in the React Context layer, synchronizing updates to the browser's local storage automatically.

```mermaid
sequenceDiagram
    participant User as User Interaction
    participant View as View DOM
    participant Context as DataContext (State)
    participant LocalStorage as Local Storage

    User->>View: Create Task / Mark Done
    View->>Context: Call Action (addTask / toggleTaskCompletion)
    Note over Context: Process Streaks & Unlocks
    Context->>Context: Update React State (useState)
    Context->>LocalStorage: Sync JSON String (useEffect)
    Context-->>View: Re-render updated UI
```

---

## 🧠 AI Simulation Mechanics

### 1. AI NLP Command Parser
Located in [DataContext.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/context/DataContext.jsx#L384-L484), the parser extracts dates and times using Javascript regular expressions:
* **Date Parsing Rules**:
  * Keyword `today` -> Sets current date.
  * Keyword `tomorrow` -> Sets current date + 1.
  * Weekday names (`monday`, `next tuesday`) -> Computes the relative date difference.
* **Time Parsing Rule**:
  * Regex pattern `/\bat\s+(\d{1,2})(?::(\d{2}))?\s*([ap]m)?/i` parses inputs like "at 3 pm" or "at 10:30 am" and standardizes them into 24-hour time strings (`15:00`, `10:30`).

### 2. AI Subtask Suggestion Engine
Located in [DataContext.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/context/DataContext.jsx#L336-L381), the subtask generator uses keyword checks on task titles to supply pre-seeded checklist points:
- `portfolio`, `website`, `landing` -> Design Wireframes, React Setup, Framer Motion, Vercel Deployment.
- `study`, `exam`, `learn` -> Flashcards, Practice Exams, Active Recall, Revision Notes.
- `gym`, `workout`, `health` -> Routine Splits, Meal Prep, Weight Progression, Stretching.
- `meeting`, `interview` -> Slides Design, Agenda Outline, Dry Run, Follow-up Agendas.
- *Default task fallback* -> Milestones Deconstruction, Dependencies Mapping, Quality Checking, Retrospective.
