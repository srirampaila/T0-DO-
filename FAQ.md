# Frequently Asked Questions (FAQ)

Find answers to common questions about **TaskFlow Pro**.

---

## 🔒 Security & Privacy

### Do the AI features send my data to external servers?
**No.** Both the **AI NLP Scheduler** and the **AI Subtask Suggester** run completely client-side. The app uses optimized regular expressions and local keyword-matching structures inside [DataContext.jsx](file:///Users/srirampaila/Downloads/TO-DO-main/src/context/DataContext.jsx) to parse commands and suggest subtasks. Your task descriptions and schedules remain entirely on your device.

### How is my user data stored?
All information—including credentials, task updates, calendar schedules, achievements, and layout configurations—is persisted locally in your browser's `localStorage` namespace (`taskflow_tasks`, `taskflow_user`, etc.). No external databases are contacted, allowing full offline operation.

### What happens if I clear my browser cookies or local data?
Since data is saved in `localStorage`, clearing your browser's site data or cache will reset the application to its default seed tasks. To prevent data loss, we recommend backing up your `localStorage` configurations or upgrading to the cloud storage module once released.

---

## ⚙️ Application Settings & Configuration

### What are the default credentials to access the demo?
- **Email:** `alex.rivera@taskflowpro.io`
- **Password:** `password123`
*Note: You can also register a new profile directly via the Signup tab.*

### How does the Natural Language Processing (NLP) Scheduler work?
When creating or quick-scheduling a task, type dates/times naturally in the scheduler input box. Examples:
- *"Review design specs tomorrow at 3 PM"*
- *"Write test scripts next Monday at 10 AM"*
- *"Gym session today at 6 PM"*

The NLP parser extracts:
1. The clean task name (omitting NLP keywords).
2. The computed Gregorian calendar date.
3. The hour/minute in 24h ISO format.

### Why is dark mode not changing anything?
The settings form allows you to toggle dark mode settings; however, full visual dark mode stylesheets are slated for the Q3 2026 release. The codebase is fully primed with CSS variable tokens under [index.css](file:///Users/srirampaila/Downloads/TO-DO-main/src/index.css) to support complete styling updates.
