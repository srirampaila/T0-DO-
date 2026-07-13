# TaskFlow Pro Product Roadmap

This document outlines the planned future milestones and enhancements for the TaskFlow Pro workspace. 

---

## 🗺️ Product Timeline

```mermaid
gantt
    title TaskFlow Pro Development Timeline
    dateFormat  YYYY-MM
    section Phase 1: Local & UI
    Dark Mode & Preferences       :active, 2026-07, 2026-08
    Subtask Checklist Board       : 2026-08, 2026-09
    section Phase 2: Cloud & DB
    Supabase Sync & Auth          : 2026-10, 2026-12
    Real-time Collaboration        : 2026-12, 2027-02
    section Phase 3: True AI
    OpenAI API Integration        : 2027-03, 2027-06
    Voice Commands & Parsing      : 2027-06, 2027-08
```

---

## 🎯 Release Phases

### Phase 1: Local Polish & UI/UX (Q3 2026)
- [ ] **Native Dark/Light Theme Support**: Fully implement the CSS variables matching user settings in Settings.jsx.
- [ ] **Drag-and-Drop Kanban Board**: Replace state buttons on Kanban.jsx with HTML5 Drag & Drop or `@hello-pangea/dnd`.
- [ ] **Rich-Text Task Descriptions**: Add Markdown syntax formatting in task notes.
- [ ] **Custom Categories & Labels**: Allow users to define new color-coded tags beyond static categories.
- [ ] **Subtask Checklist Tracking**: Visual checkmarks within individual tasks to mark progress.

### Phase 2: Synchronization & Cloud (Q4 2026)
- [ ] **Cloud Auth and Database (Supabase/Firebase)**: Move from Local Storage to a secure backend database sync.
- [ ] **Real-time Team Workspace**: Sharing project lists with team members via WebSockets.
- [ ] **Email Digest & Daily Planner Report**: Send automatic morning summaries of tasks due today.
- [ ] **PWA Support**: Support offline installation and push notifications using service workers.
- [ ] **Google Calendar Sync**: Sync due dates bidirectionally with Google Calendar API.

### Phase 3: Advanced AI Capabilities (H1 2027)
- [ ] **True LLM Integration**: Replace simulated suggestion arrays with OpenAI API or Gemini API calls.
- [ ] **Semantic Search**: Vector embeddings database searches to locate tasks based on concepts rather than exact text.
- [ ] **Automated Task Prioritization**: An AI engine that reviews tasks and suggests priority adjustments based on streaks and deadlines.
- [ ] **Voice-driven NLP Commands**: Speech-to-Text command capturing.

---

## 📊 Feature Backlog Status
- **Theme support**: High Priority, Scheduled (H1)
- **Drag & Drop**: High Priority, Scheduled (H2)
- **Supabase sync**: Medium Priority, Proposed
- **Gemini API**: Low Priority, Under Investigation
