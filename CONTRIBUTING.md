# Contributing to TaskFlow Pro

Thank you for your interest in contributing to **TaskFlow Pro**! We welcome bug reports, feature ideas, and code contributions.

---

## 🛠️ Getting Started

### 1. Fork the Repository
Fork TaskFlow Pro to your personal GitHub account.

### 2. Clone Locally
Clone your fork to your workstation:
```bash
git clone https://github.com/srirampaila/TO-DO-main.git
cd TO-DO-main
```

### 3. Install Dependencies
Set up the local development assets:
```bash
npm install
```

---

## 🌿 Branching Policy

Create a descriptive feature branch from the main branch. Follow this naming structure:
- `feat/feature-name` for new user features
- `fix/bug-name` for software patches
- `docs/documentation-update` for markdown edits
- `chore/upgrade` for build system or configurations updates

```bash
git checkout -b feat/add-drag-and-drop
```

---

## 📝 Commit Guidelines

We use conventional commit messages to maintain a clean release history:
- `feat:` for new capabilities (e.g., `feat: integrate OpenAI subtask recommendations`)
- `fix:` for software repairs (e.g., `fix: reset streak count on broken date intervals`)
- `docs:` for documentation updates (e.g., `docs: fix installation paths`)
- `style:` for visual or formatting revisions
- `refactor:` for architectural code edits

**Example:**
```bash
git commit -m "feat: design standard TaskModal footer notifications"
```

---

## 💅 Coding Standards

- **Linting**: Run `npm run lint` before committing to verify ESLint styles conform to code targets.
- **Micro-Animations**: Utilize Framer Motion definitions for interactive hover animations to preserve consistent visuals.
- **Variables & Tokens**: Use Tailwind CSS framework selectors rather than raw styling.
- **Context Handling**: Keep tasks state centralized within `DataContext` rather than isolated within views.

---

## 🚀 Submitting a Pull Request (PR)

1. Push your local branch changes to your GitHub fork.
2. Open a Pull Request pointing to the master project's branch.
3. Complete the PR template describing the problem, resolution, and steps taken to test.
4. Wait for code review from maintainers!
