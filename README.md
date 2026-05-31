# Smart Expense Tracker Web App (MERN Stack)

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.x-brightgreen.svg)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/database-MongoDB-green.svg)](https://www.mongodb.com)
[![React](https://img.shields.io/badge/frontend-React.js-blue.svg)](https://react.dev)
[![Express](https://img.shields.io/badge/backend-Express.js-lightgrey.svg)](https://expressjs.com)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A secure, responsive, full-stack personal finance and budgeting tracker built using the **MERN** stack (MongoDB, Express, React, Node.js) styled with **custom glassmorphic CSS** and interactive visualizations using **Recharts**.

---

## 📖 Project Overview

Managing personal finance can be overwhelming. The **Smart Expense Tracker Web App** acts as a user's digital ledger and budget manager. Users can securely register accounts, record incomes/expenses, categorize transactions, set spending budgets, monitor historical savings trends, and receive visual budget notifications when they exceed their limits.

### The Problem It Solves
1. **Financial Blind Spots**: Helps users see exactly where their cash goes instead of wondering where it was spent.
2. **Impulse Spending**: Acts as a watchdog by tracking category expenditure limits and sending warnings *before* limits are exceeded.
3. **Manual Bookkeeping**: Replaces error-prone paper logs or complex spreadsheets with a simple web interface.

### Who is it for?
* **Students** looking to manage monthly stipends, rent, and utility expenses.
* **Employees** seeking to increase savings rates through budget category limits.
* **Freelancers** who need a simple ledger to track variable revenues and work expenses.

---

## ✨ Features

* 🔐 **Token-Based Authentication**: Secure signups and logins using hashed passwords (`bcryptjs`) and state-free verification via JSON Web Tokens (JWT).
* 💼 **Comprehensive CRUD Logs**: Create, read, update, and delete transactional records (income vs. expense).
* 📊 **Interactive Analytics Dashboard**: Responsive SVG visuals depicting expense category weightings (donut chart) and monthly trends (cash flow history Area Chart) using **Recharts**.
* 🚨 **Smart Budget Watchdog**: Sets spending thresholds for expense categories, changing color dynamically:
  * 🟢 **Normal**: Under 80% usage.
  * 🟡 **Warning**: 80%-100% usage (warning notification).
  * 🔴 **Alert**: Above 100% usage (exceeded banner).
* 🔍 **Multi-Level Filters**: Sort and filter transactions dynamically by category, type (income/expense), dates, and amounts.
* 🌌 **Vibrant Glassmorphic Aesthetics**: Modern dark mode layouts featuring background blurs, gradients, and micro-interactions.

---

## 🛠️ Tech Stack

* **Frontend**: React.js (Hooks, Context API), React Router DOM (Route protection), Lucide-React Icons.
* **Data Visualization**: Recharts (Responsive SVG React Charts).
* **Backend**: Node.js, Express.js (REST API architecture, routing, request validations).
* **Database**: MongoDB & Mongoose ODM (Relational schema modeling, aggregate query pipelines).
* **Security & Auth**: JWT (Stateless token authorizations), bcryptjs (Salted password hashing), CORS.
* **Build System**: Vite (Next-generation, fast dev compiler).

---

## 📐 Project Architecture & Flow

```text
User Actions ──► React SPA (Vite) ──► HTTP Fetch Clients ──► JWT Auth Guard (Middleware) 
                                                                    │
   ┌────────────────────────────────────────────────────────────────┘
   ▼
Express Routers ──► Route Controllers ──► Mongoose Models ──► MongoDB Document DB
```

### Key API Endpoint Matrix

| Method | Endpoint | Authorization | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Public | Create new user account and returns JWT |
| **POST** | `/api/auth/login` | Public | Authenticates user credentials and returns JWT |
| **GET** | `/api/auth/me` | Protected (JWT) | Retrieves current logged-in user profile details |
| **GET** | `/api/transactions` | Protected (JWT) | Returns user transactions list (supports category filters) |
| **POST** | `/api/transactions` | Protected (JWT) | Logs a new transaction entry |
| **PUT** | `/api/transactions/:id` | Protected (JWT) | Updates fields of an owned transaction |
| **DELETE**| `/api/transactions/:id` | Protected (JWT) | Deletes a transaction from the database |
| **GET** | `/api/budgets` | Protected (JWT) | Fetches active category limits for the user |
| **POST** | `/api/budgets` | Protected (JWT) | Upserts category budget limits |
| **DELETE**| `/api/budgets/:id` | Protected (JWT) | Removes a category budget |
| **GET** | `/api/dashboard` | Protected (JWT) | Returns overall totals, trends, category and budget percentages |

---

## 📂 Folder Structure

```text
Smart-Expense-Tracker-Web-App/
├── client/                     # React Frontend App
│   ├── public/                 # Static asset builds
│   └── src/
│       ├── components/         # Reusable UI Blocks (Navbar, StatCard, Chart panels, forms)
│       ├── contexts/           # React Context API (Auth session states)
│       ├── pages/              # Views (Login, Register, Dashboard)
│       ├── services/           # Fetch API network client
│       ├── App.jsx             # Main routes declaration
│       └── index.css           # Global glassmorphism stylesheet
│
├── server/                     # Node.js REST API Backend
│   ├── config/                 # DB connections & seed scripts
│   ├── controllers/            # Request handlers
│   ├── middleware/             # JWT validators
│   ├── models/                 # Mongoose schemas
│   └── routes/                 # Express route maps
```

---

## 🚀 How to Run Locally

### 1. Prerequisites
Ensure you have **Node.js (v18+)** and **MongoDB Community Server** installed and running on your local machine.

### 2. Backend Setup
1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` configuration file in the `server/` folder:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/smart-expense-tracker
   JWT_SECRET=yoursecrettokenkeychangeinproduction
   NODE_ENV=development
   ```
4. Run the seed script to populate mock user data and transactions:
   ```bash
   npm run seed
   # (Wait for "Database seeding successfully finished." output)
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
The backend server runs at `http://localhost:5000/`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the `client/` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development compiler:
   ```bash
   npm run dev
   ```
The frontend is available at `http://localhost:5173/`.

### 4. Default Seed Login
Use the seeded credentials to log in:
* **Email**: `test@example.com`
* **Password**: `password123`

---

## 🎮 Virtual Simulation Flow & Verification

Once logged in, verify the app features:
1. **Dashboard Indicators**: Check that Net Balance, Total Income, and Total Expenses load correctly.
2. **Interactive Visualization**:
   * Inspect the donut chart showing spending category allocations.
   * View the cash flow history chart showing multi-month income vs. expense trends.
3. **Budget Warning Verification**:
   * Inspect the `Food` budget bar. Notice it is at 81% capacity and displays a **yellow** warning banner.
   * Inspect the `Shopping` budget bar. It exceeds 100% capacity and displays a **red** warning alert.
4. **CRUD Actions**:
   * Submit an expense under `Food` for `$60`. Verify the progress bar increases and triggers the budget warning.
   * Delete or edit a transaction and check that stats update instantly.

---

## 🎓 Learning Outcomes & Key Skills

* **State Management**: Managing persistent login sessions with React Context API and synchronization across tabs.
* **REST API & Middlewares**: Constructing standard API endpoints with JWT guards and Express error-handling routines.
* **Aggregation Pipelines**: Utilizing MongoDB grouping methods to return structured analytics from large document collections.
* **Design Systems**: Building high-fidelity user experiences using CSS custom properties, grid layouts, and custom blurs.
