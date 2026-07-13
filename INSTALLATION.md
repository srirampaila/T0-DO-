# Installation & Setup Guide

This guide will walk you through setting up and running **TaskFlow Pro** on your local machine.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: `v18.x` or higher (LTS recommended)
- **npm**: `v9.x` or higher

---

## 🛠️ Step-by-Step Local Setup

### 1. Clone the Repository
Clone the project repository from GitHub to your workspace:
```bash
git clone https://github.com/srirampaila/TO-DO-main.git
cd TO-DO-main
```

### 2. Install Dependencies
Run the install command to configure dependencies (React, Vite, Framer Motion, Recharts, Tailwind CSS):
```bash
npm install
```

### 3. Run Development Server
Start the local server. The Vite bundler launches with Hot Module Replacement (HMR):
```bash
npm run dev
```
By default, the server runs at:
👉 **[http://localhost:5173](http://localhost:5173)**

---

## 🏗️ Production Build

To build the project for production (compiles and minifies assets for optimal deployment speed):
```bash
npm run build
```
The compiled files will be created in the `dist/` directory.

### Preview Production Build Locally
Verify the production-compiled files locally before deployment:
```bash
npm run preview
```
By default, the preview server runs at:
👉 **[http://localhost:4173](http://localhost:4173)**

---

## 🔍 Troubleshooting

### Error: `EADDRINUSE` (Port 5173 already in use)
If port 5173 is locked by another process, Vite will automatically select the next available port (e.g., 5174). Check the terminal output for the correct URL. Alternatively, kill the running process:
```bash
# macOS/Linux
kill -9 $(lsof -t -i:5173)
```

### Clean Reinstall
If you run into dependency mismatches or build issues, clean your workspace and re-install:
```bash
rm -rf node_modules package-lock.json
npm install
```
