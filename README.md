# B2B Partner Portal

A comprehensive web application for managing B2B partner registrations and customer claims. This portal enables a "First Claim" system where partners can register leads to secure exclusive selling rights.

## Features

-   **Authentication Module**: Secure partner registration and login using HttpOnly cookies.
-   **Partner Portal**:
    -   Dashboard to view claimed customers.
    -   "Claim Customer" form to register new leads.
    -   Real-time status tracking (Pending, Approved, Rejected).
-   **Admin Portal**:
    -   Overview of all partner claims.
    -   Approval workflow to Accept or Reject claims.
-   **Premium UI/UX**:
    -   Dark mode aesthetic with custom CSS variables.
    -   Responsive design for all devices.

## Tech Stack

-   **Framework**: Next.js (React)
-   **Database**: SQLite (via `better-sqlite3`)
-   **Styling**: Vanilla CSS with CSS Variables
-   **Authentication**: `bcryptjs` & `cookie`

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open Browser**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## Default Credentials

The system automatically seeds a default admin user on first run:

-   **Username**: `admin`
-   **Password**: `admin123`

## Deployment

This project uses SQLite, which requires a persistent file system.
-   **VPS/VM (DigitalOcean, EC2)**: Recommended. The `data/b2b.db` file will persist.
-   **Serverless (Vercel/Netlify)**: **NOT Recommended** with SQLite. The database will reset on every deployment/function invocation. For serverless deployment, migrate to PostgreSQL or MySQL.

## Project Structure

-   `pages/`: Next.js routes (UI).
-   `pages/api/`: API endpoints.
-   `lib/`: Shared utilities (Database connection).
-   `components/`: Reusable UI components (Navbar).
-   `styles/`: Global styles and variables.
