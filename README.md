# Taskbora — Collaborative Project Management Workspace

[![Live Demo](https://img.shields.io/badge/Live%20Demo-taskora--workspace.netlify.app-1D4ED8?style=for-the-badge)](https://taskora-workspace.netlify.app)
[![Portfolio](https://img.shields.io/badge/Portfolio-Abdalle%20Hussein-1D4ED8?style=for-the-badge)](https://abdalle-portfolio.netlify.app)

> **CodeAlpha Full Stack Development Internship**  
> Built by **Abdalle Hussein** ([@Abdalle13](https://github.com/Abdalle13))

Taskbora is a full-stack collaborative project management and sprint tracking platform inspired by Linear and Asana. It features interactive Kanban boards, separate Member and System Admin dashboards, real-time analytics, downloadable PDF/CSV reports, and dark/light theming.

---

## Key Features

### 1. Dual Workspace Experiences
- **Member Workspace (`/`):**
  - Time-aware greeting banner with quick **Task Board** and **New Project** actions.
  - Responsive 2×2 mobile / 4-column desktop KPI cards (**Assigned to Me**, **In Progress**, **Completed**, **Active Projects**).
  - **Upcoming Deadlines**, **Project Progress** bars, **Overall Completion** ring, and **Task Status Breakdown** chart.
- **System Administration Console (`/admin`):**
  - Quick management shortcuts for **Users**, **Projects**, **Roles & Access**, and **Reports**.
  - Workspace-wide KPI metrics, weekly task activity area chart, and project lifecycle distribution.

### 2. Kanban Boards, Projects & Collaboration
- **4 Workflow Stages:** `To Do`, `In Progress`, `In Review`, and `Completed`.
- **Task Details:** Priority levels (`Urgent`, `High`, `Medium`, `Low`), due dates, assignees, and threaded task comments.
- **Overdue Alerts:** Automatic overdue task detection banner with direct filtering.
- **Activity Feed:** Full workspace audit trail of task and project updates.

### 3. Analytics & Exportable Reports
- Filter metrics by individual project or across the entire workspace.
- Interactive Recharts visualizations with **Download PDF Report** and **Export CSV** actions.

### 4. Security, Settings & Design System
- Split-screen Login, Register, and Password Recovery pages with Swiss-style geometric `T` branding.
- JWT authentication (`HttpOnly` cookie + Bearer fallback) with bcrypt password hashing.
- **Account Settings (`/profile`):** Update display name, login email address, and password in-app.
- Full **Light & Dark Mode** support and responsive mobile layout.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS, React Router v7, Recharts, Axios |
| **Backend** | Node.js, Express.js (REST API), Helmet, CORS, Cookie-Parser, BcryptJS, JWT |
| **Database** | Supabase PostgreSQL (`@supabase/supabase-js`) |
| **Hosting** | Netlify (Frontend SPA) + Vercel (Express API `/api/*`) |
| **Testing** | Vitest, React Testing Library, Supertest |

---

## Quick Start (Local Setup)

### Prerequisites
- Node.js v20+
- npm v10+
- Supabase project (with `supabase_schema.sql` applied)

### Installation & Run

```bash
# 1. Clone repository
git clone https://github.com/Abdalle13/Taskbora.git
cd Taskbora

# 2. Install workspace dependencies
npm install

# 3. Configure environment variables
cp server/.env.example server/.env
cp client/.env.example client/.env
```

In `server/.env`, configure your Supabase & JWT keys:
```env
PORT=5000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=your_jwt_secret_key
CLIENT_URL=http://localhost:5173
```

```bash
# 4. Seed demo workspace data
npm run seed

# 5. Start frontend (http://localhost:5173) & backend (http://localhost:5000)
npm run dev
```

---

## Testing & Production Build

```bash
# Run client tests
npm run test -w client

# Run server tests
npm run test -w server

# Build production client bundle
npm run build -w client
```

---

## Author

- **Abdalle Hussein** — Full-Stack Developer
- Portfolio: [https://abdalle-portfolio.netlify.app](https://abdalle-portfolio.netlify.app)
- GitHub: [@Abdalle13](https://github.com/Abdalle13)
