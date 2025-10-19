# EyeGo Dashboard

A Next.js dashboard application featuring user management with sorting, filtering, pagination, data visualization, and export options. The application is Dockerized for easy deployment and includes user authentication.

## Features

*   **User Table:** Displays a list of users with various details.
*   **Sorting:** Sort table data by any column (ascending/descending).
*   **Filtering:** Filter table data by specific columns using a collapsible filter panel.
*   **Pagination:** Navigate through large datasets with pagination controls.
*   **Data Visualization:** A bar chart visualizing user distribution by role, powered by Chart.js.
*   **Data Export:** Export table data to PDF and Excel (XLSX) formats.
*   **User Authentication:** Secure login using NextAuth.js with a Credentials Provider.
*   **Dockerization:** Docker setup for easy deployment and consistent development environments.

## Setup Instructions

Follow these steps to get the project up and running on your local machine.

### Prerequisites

*   Node.js (v18 or later)
*   npm or Yarn
*   Docker (optional, for Dockerized setup)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd dashboard
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Variables

Create a `.env.local` file in the root of the project and add the following:

```
NEXTAUTH_SECRET=YOUR_SECURE_RANDOM_STRING_HERE
```

You can generate a strong secret using `openssl rand -base64 32` or `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

### 4. Run the Application Locally

```bash
npm run dev
# or
yarn dev
```

The application will be accessible at `http://localhost:3000`.

### Authentication

*   **Login Page:** Access the login page at `http://localhost:3000/auth/signin`.
*   **Test Credentials:** Use `username: test` and `password: test` to log in.
*   **Sign Out:** A "Sign out" button will appear on the dashboard once you are logged in.

## Docker Setup

To run the application using Docker:

### 1. Build the Docker Image

```bash
docker build -t eyego-dashboard .
```

### 2. Run with Docker Compose (Development)

For development with hot-reloading (though changes inside the container might require rebuilding or specific volume mounts for live updates):

```bash
docker compose up --build
```

The application will be accessible at `http://localhost:3000`.

### 3. Run with Docker (Production Build)

To run the production-optimized build:

```bash
docker build -t eyego-dashboard-prod .
docker run -p 3000:3000 eyego-dashboard-prod
```

## Project Structure

```
.
├── .dockerignore
├── .gitignore
├── Dockerfile
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── README.md
├── tsconfig.json
├── app/
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.ts
│   ├── auth/
│   │   └── signin/
│   │       └── page.tsx
│   ├── components/
│   │   ├── ChartComponent.tsx
│   │   ├── ExportOptions.tsx
│   │   ├── Filter.tsx
│   │   └── Pagination.tsx
│   ├── icon.ico
│   ├── layout.tsx
│   ├── page.tsx
│   ├── providers.tsx
│   ├── StoreProvider.tsx
│   ├── styles/
│   │   ├── globals.css
│   │   └── layout.module.css
│   └── ...
├── lib/
│   ├── features/
│   │   ├── counter/
│   │   │   └── counterSlice.ts
│   │   ├── quotes/
│   │   │   └── quotesApiSlice.ts
│   │   └── users/
│   │       └── usersSlice.ts
│   ├── hooks.ts
│   └── store.ts
├── node_modules/
├── pages/
│   └── api/
│       └── users.js
└── public/
    └── logo.svg
```