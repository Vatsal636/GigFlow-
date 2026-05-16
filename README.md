# GigFlow – Smart Leads Dashboard
# GigFlow – Smart CRM Leads Dashboard

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

GigFlow is a production-grade, full-stack CRM dashboard designed for modern sales teams. It combines real-time lead tracking, a visual drag-and-drop sales pipeline, and an intelligent rule-based scoring engine to help sales representatives prioritize high-value opportunities effectively.

## 🚀 Key Features

- **📊 Intelligent Analytics**: Role-aware dashboard summary with lead conversion rates and source distribution.
- **🎯 Dynamic Lead Scoring**: Automated scoring engine (0-100) that categorizes leads as **Hot**, **Warm**, or **Cold** based on engagement, source, and recency.
- **🏗️ Visual Pipeline**: Drag-and-drop Kanban board for managing leads across sales stages (New → Contacted → Qualified → Lost).
- **📝 Lead Workspace**: Comprehensive lead details page featuring collaborative notes, automated activity timelines, and follow-up scheduling.
- **🔒 Robust RBAC**: Strict Role-Based Access Control enforcing data ownership for Sales users while granting full visibility to Admins.
- **📄 CSV Intelligence**: Export filtered leads with computed scoring data for offline reporting.
- **📱 Responsive SaaS UI**: Modern, clean dashboard interface built with TailwindCSS, optimized for all devices.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TypeScript, TailwindCSS, TanStack Query (v5), Lucide React.
- **Backend**: Node.js, Express, TypeScript, Mongoose.
- **Database**: MongoDB (Atlas/Local).
- **Validation**: Zod (Schema validation), React Hook Form.
- **Auth**: JWT with HTTP-only cookies/headers, bcryptjs.

## 🏗️ Architecture Overview

The project follows a modular **Controller-Service** pattern on the backend and a **Hook-Component** pattern on the frontend to ensure scalability and maintainability.

```
GigFlow/
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI & Business components
│   │   ├── context/        # Auth & Global state
│   │   ├── hooks/          # Custom TanStack Query hooks
│   │   ├── pages/          # Main application views
│   │   └── types/          # Centralized TypeScript interfaces
├── server/                 # Express Backend (TypeScript)
│   ├── src/
│   │   ├── controllers/    # Request handling logic
│   │   ├── middleware/     # Auth & RBAC guards
│   │   ├── models/         # Mongoose Schemas
│   │   ├── services/       # Business logic layer
│   │   └── utils/          # Scoring engine & helpers
└── docker-compose.yml      # Containerization setup
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or Atlas URI)
- Docker (Optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/gigflow-crm.git
   cd gigflow-crm
   ```

2. **Backend Setup**
   ```bash
   cd server
   cp .env.example .env
   npm install
   npm run seed          # Populate with rich demo data
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd client
   cp .env.example .env
   npm install
   npm run dev
   ```

## 🔐 Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@gigflow.com` | `Admin@123` |
| **Sales** | `sales@gigflow.com` | `Sales@123` |

## 📐 Lead Scoring Rules

| Category | Points | Description |
| :--- | :--- | :--- |
| **Source** | Max 30 | Referral (+30), Website (+20), Instagram (+15) |
| **Status** | Max 40 | Qualified (+40), Contacted (+20), New (+10) |
| **Priority** | Max 15 | High (+15), Medium (+10), Low (+5) |
| **Urgency** | Max 15 | Scheduled (+10), Overdue bonus (+5) |

---
*Created as part of a Full-Stack Development Internship Assignment.*
