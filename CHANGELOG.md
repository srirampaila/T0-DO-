# Changelog

All notable changes to the **TaskFlow Pro** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [2.5.0] - 2026-07-13

### Added
- **AI NLP Command Parser**: Direct input parsing for scheduling. Supports tomorrow, today, weekday scheduling (e.g., "Deploy tomorrow at 3 PM").
- **AI-Inspired Subtask Suggestion Engine**: Dynamic category-based subtask ideas based on task title (Design/Study/Meeting/Workout/General keywords).
- **Gamified Achievements & Streaks**: Local streak counter checks with rewards such as the 3-day and 7-day flame badges, and task completeness targets.
- **Glassmorphic UI Animations**: Integrated `framer-motion` for page transition layouts, interactive hover cards, list slides, and success modals.
- **Notifications Hub**: Interactive navbar drop panel with logs of actions (create, edit, delete, complete) and clear-all capabilities.

### Changed
- Refactored state handling into standard `ThemeContext` and `DataContext`.
- Redesigned visual dashboard framework, Kanban workflow transitions, and analytics.

---

## [2.0.0] - 2026-04-10

### Added
- **Multi-View Framework**: Integrated React Router DOM with standalone Views (`Dashboard`, `Tasks`, `Kanban`, `CalendarView`, `Analytics`, `Settings`).
- **Interactive Recharts Dashboard**: Added donut charts for category counts and weekly line charts for tasks completed.
- **Local Storage State Preservation**: Active persistence of tasks, credentials, configurations, and achievements.

### Changed
- Standardized UI components: reusable `StatCard`, modular header `Navbar`, collapsible sidebar `Sidebar`, and global `TaskModal`.

---

## [1.0.0] - 2026-01-15

### Added
- Initial project release.
- Client-side static list layout.
- Simple local storage synchronization.
