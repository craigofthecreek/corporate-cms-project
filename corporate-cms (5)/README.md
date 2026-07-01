# Decoupled Enterprise CMS & Public Headless Storefront

An enterprise-grade Headless Content Management System designed with a strictly decoupled multi-module architecture. Built using a robust TypeScript stack, this project isolates administrative authoring systems from fast public storefront services.

---

## 📂 Project Architecture & Folder Structure

The project is structured into three clean, self-contained sub-applications:

```text
├── /backend            # Node.js/Express.js backend with Prisma ORM
│   ├── prisma/         # Prisma Database schemas and migration seeders
│   ├── src/            
│   │   ├── controllers/# Business logic and database operations
│   │   ├── routes/     # Express REST API routes
│   │   ├── middlewares/# JWT & Role authentication gates
│   │   ├── services/   # Prisma Client instances
│   │   └── utils/      # Security, hashers, and token generators
│   └── package.json
│
├── /admin              # React-based Admin console built with Material-UI (MUI)
│   ├── src/
│   │   ├── types/      # Shared typescript interfaces
│   │   ├── services/   # Axios client and JWT interceptors
│   │   └── App.tsx     # Console views (Dashboard, Blogs, Careers, Users, Settings)
│   ├── index.html
│   └── package.json
│
└── /frontend           # Next.js App Router public-facing website
    ├── src/
    │   ├── app/        # Server components (Home, About, Services, Blog, Careers, Contact, 404)
    │   ├── components/ # Shared UI layout cards (Navbar, Footer)
    │   └── lib/        # API fetch utilities with automated fallback safety
    └── package.json
```

---

## 🛠️ Technology Stack Overview

- **CMS Backend**: Node.js, Express.js, PostgreSQL, Prisma ORM, JSON Web Tokens (JWT), Bcrypt password hashing, Helmet & Rate Limiting.
- **Admin Console**: React v18, TypeScript, Material-UI (MUI), React Router, Axios, TanStack React Query, Dark Mode.
- **Storefront**: Next.js v14 (App Router), Tailwind CSS, Framer Motion animations, Server Components, Dynamic Metadata SEO, Responsive Layouts.

---

## ⚙️ Environment Configuration

Create a `.env` file within the `/backend` folder. Reference `/backend/.env.example`:

```env
# Server
NODE_ENV=development
BACKEND_PORT=5000

# Cryptography
JWT_SECRET=your_jwt_access_secret_key_string_here_32_chars_or_more
JWT_REFRESH_SECRET=your_jwt_refresh_secret_key_string_here_32_chars_or_more

# Database Connection (PostgreSQL)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/apex_cms?schema=public
```

---

## 🚀 Setup & Execution Guide

### 1. Database Setup (Prisma & PostgreSQL)

Navigate into the backend and synchronize schemas:

```bash
cd backend

# Install development dependencies
npm install

# Generate the static Prisma Client
npm run prisma:generate

# Execute migration scripts to set up PostgreSQL tables
npm run prisma:migrate

# Seed administrative accounts and initial records
npm run db:seed
```

### Seeding Accounts:
- **Administrator**: `admin123@gmail.com` | Password: `admin123` (Admin privileges)
- **Editor**: `editor123@gmail.com` | Password: `editor123` (Editor privileges)

---

### 2. Run the CMS Backend API

```bash
cd backend
npm run dev
```
The server will boot actively on **`http://localhost:5000`**.

---

### 3. Run the Admin Console

```bash
cd ../admin
npm install
npm run dev
```
The administration panel will start on **`http://localhost:3001`**. Log in using the administrator or editor credentials seeded above.

---

### 4. Run the Public Storefront (Next.js)

```bash
cd ../frontend
npm install
npm run dev
```
The client storefront will boot on **`http://localhost:3000`**, dynamically consuming the backend API or falling back gracefully to static mock indexes if the server is offline.

---

## 🔒 Security Implementations

- **Helmet**: Secures Express HTTP headers against vulnerability scans.
- **CORS Configuration**: Restricts cross-origin resource extraction to authenticated administrative panels.
- **Rate Limiter**: Blocks malicious brute-force attempts on API endpoints.
- **Role-Based Guards**: Restricts User Management views to `Admin` and content edits to `Editor/Admin`.
- **Stateless Tokens**: Prevents session leaks using JWT verification loops.
