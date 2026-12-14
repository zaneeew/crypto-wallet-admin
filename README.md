# Crypto Wallet Admin Dashboard (Next.js + TypeScript + Chart.js)

Web-based Admin Dashboard for monitoring cryptocurrency wallet balances, user transactions, and analytical metrics. Built with **Next.js (Pages Router)**, **TypeScript**, **Tailwind CSS**, **Axios**, and **Chart.js** using a **Feature-Driven Architecture**, integrated with the NestJS Crypto Wallet REST API.

## Key Features

- **JWT Authentication & Route Protection:** Admin login (`POST /auth/login`) with automatic Bearer token injection via Axios interceptors, `401` session expiration handling, and `AuthGuard` route protection.
- **Interactive Data Visualizations:**
  - **Bar Chart:** Compares Total Transaction Volume vs. Current Wallet Balance across top transacting users.
  - **Doughnut Chart:** Displays volume distribution between `DEPOSIT` and `TRANSFER` transactions.
- **Paginated Transactions Table:** Server-side pagination (`GET /wallets/transactions`) with real-time debounced search (by sender, receiver, or description) and transaction type filtering (`ALL`, `DEPOSIT`, `TRANSFER`).
- **Live Wallet Operations:** Built-in Deposit and Peer-to-Peer Transfer panels to test real-time balance, chart, and ledger updates directly from the dashboard.

## Tech Stack

- **Framework:** Next.js (Pages Router) + React + TypeScript
- **Styling:** Tailwind CSS + Lucide React Icons
- **HTTP Client:** Axios (with Request & Response Interceptors)
- **Data Visualization:** Chart.js + `react-chartjs-2`

## Project Architecture

```text
crypto-wallet-admin/
├── lib/
│   ├── core/                         # Shared infrastructure & reusable modules
│   │   ├── api/
│   │   │   └── axiosClient.ts        # Axios instance with JWT & 401 interceptors
│   │   ├── auth/
│   │   │   └── AuthGuard.tsx         # Protected & guest route wrapper
│   │   ├── components/
│   │   │   ├── Navbar.tsx            # Top navigation bar with refresh & logout
│   │   │   └── StatCard.tsx          # Reusable KPI metric card
│   │   ├── context/
│   │   │   └── AuthContext.tsx       # Global authentication session state
│   │   └── utils/
│   │       └── formatters.ts         # Currency, date, & API error helpers
│   └── feature/                      # Domain-isolated feature modules
│       ├── auth/
│       │   ├── components/
│       │   │   └── LoginForm.tsx     # Admin login form UI
│       │   ├── dto/
│       │   │   └── auth.dto.ts       # Login request/response contracts
│       │   └── services/
│       │       └── auth.service.ts   # Authentication API calls
│       └── wallet/
│           ├── components/
│           │   ├── TransactionCharts.tsx  # Bar & Doughnut Chart.js components
│           │   ├── TransactionsTable.tsx  # Paginated, searchable & filterable table
│           │   └── WalletActions.tsx      # Deposit & Transfer forms
│           ├── dto/
│           │   └── wallet.dto.ts          # Wallet & transaction DTOs
│           └── services/
│               └── wallet.service.ts      # Wallet & analytics API calls
├── pages/
│   ├── _app.tsx                      # Root wrapper with AuthProvider
│   ├── index.tsx                     # Root redirect handler (/login or /dashboard)
│   ├── login.tsx                     # Public admin login route
│   └── dashboard.tsx                 # Protected admin dashboard route
└── styles/
    └── globals.css                   # Tailwind CSS setup
```

## Getting Started

### 1. Prerequisites

- **Node.js** v18+
- **Backend API (`crypto-wallet-api`)** running locally on `http://localhost:3000` with PostgreSQL active and seeded.

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 4. Run the Application

Start the frontend on port `3001` (so it does not conflict with the backend on port `3000`):

```bash
# Development mode
npm run dev -- -p 3001

# Production build & start
npm run build
npm run start -- -p 3001

# Run linter
npm run lint
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Default Test Accounts (From Backend Seeder)

| Role    | Username | Password   | Description                         |
| :------ | :------- | :--------- | :---------------------------------- |
| `ADMIN` | `admin`  | `admin123` | Default Admin Dashboard account     |
| `USER`  | `alice`  | `user123`  | Sample recipient/sender wallet user |
| `USER`  | `bob`    | `user123`  | Sample recipient/sender wallet user |

## Backend API Integration

| Feature / UI Component                    | Method | Backend Endpoint                                      | Auth   |
| :---------------------------------------- | :----- | :---------------------------------------------------- | :----- |
| Admin Login (`LoginForm`)                 | `POST` | `/auth/login`                                         | Public |
| My Wallet Balance KPI (`DashboardPage`)   | `GET`  | `/wallets/balance`                                    | Bearer |
| Top Users Bar Chart (`TransactionCharts`) | `GET`  | `/wallets/transactions/top-users?limit=10`            | Bearer |
| Paginated Ledger (`TransactionsTable`)    | `GET`  | `/wallets/transactions?page=1&limit=10&search=&type=` | Bearer |
| Quick Deposit (`WalletActions`)           | `POST` | `/wallets/deposit`                                    | Bearer |
| Quick Transfer (`WalletActions`)          | `POST` | `/wallets/transfer`                                   | Bearer |
