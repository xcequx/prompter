# Cognito v2.0: System Architecture & Technology Stack

This document outlines the proposed technical architecture and technology stack for building the Cognito v2.0 application. The choices prioritize scalability, developer experience, and rapid feature development.

---

## 1. System Architecture Diagram

This diagram illustrates the high-level architecture, showing how the different parts of the system interact.

```mermaid
graph TD
    subgraph "User's Device"
        A[Browser - Next.js/React Frontend]
    end

    subgraph "Cloud Infrastructure "
        B[Vercel - Hosting]
        C[Next.js API Routes - Backend]
        D[PostgreSQL Database]
        E[AI Service APIs]
        F[Desktop App - Electron/Tauri]
    end
    
    A -- "HTTP Requests" --> C
    C -- "Prisma Client" --> D
    C -- "API Calls" --> E
    B -- "Serves" --> A
    F -- "Listens for Global Shortcut" --> F
    F -- "Sends Captured Content via API" --> C
    
    subgraph E
      E1[OpenAI API]
      E2[Google Gemini API]
      E3[Anthropic Claude API]
    end

```

**Architecture Components:**

*   **Frontend (A):** A client-side application built with **React** and the **Next.js** App Router. It will be responsible for all UI rendering and state management.
*   **Hosting (B):** **Vercel** is the ideal platform for hosting a Next.js application, providing seamless deployments, scalability, and serverless functions.
*   **Backend (C):** The backend logic will reside in **Next.js API Routes**. This keeps the frontend and backend in a single monorepo, simplifying development. These API routes will handle everything from database queries to calls to external AI services.
*   **Database (D):** The current `SQLite` database is good for development but not for production. We will upgrade to a managed **PostgreSQL** database (e.g., Supabase, Neon, or Vercel Postgres) for its robustness and scalability. We will continue to use **Prisma** as the ORM.
*   **AI Services (E):** The backend will act as a proxy to various third-party AI model providers. This allows us to support multiple models and manage API keys securely on the server side.
*   **Desktop App (F):** To implement the global "Quick Capture" shortcut (`Ctrl+B`), a lightweight companion desktop app is required. This can be built with **Taurior** or **Electron**. Its sole job is to listen for the shortcut and send the captured content to our backend API.

---

## 2. Recommended Technology Stack

*   **Framework:** **Next.js (with App Router)** - It's already in use and is perfect for this project, offering server-side rendering, API routes, and a great developer experience.
*   **Language:** **TypeScript** - For type safety and maintainability.
*   **UI Library:** **React**
*   **UI Components:** **shadcn/ui** or **Radix UI** - These are unstyled, accessible component primitives that we can style according to our new Design System using **Tailwind CSS**. This gives us maximum flexibility.
*   **State Management:** **Zustand** (already in use as `useStore`) - It's a simple, powerful, and lightweight state management solution that fits well with React hooks.
*   **Database:** **PostgreSQL** - The production-grade standard for relational databases.
*   **ORM:** **Prisma** - Already in use, provides excellent type-safety and a clean API for database access.
*   **Desktop Companion App:** **Tauri** - A more modern and lightweight alternative to Electron for building the "Quick Capture" utility.
*   **AI Integration:** A server-side service that dynamically calls APIs from **OpenAI**, **Google (Gemini)**, and others based on user selection.