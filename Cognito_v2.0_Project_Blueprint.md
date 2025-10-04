# Cognito v2.0: Comprehensive Project Blueprint

**Version:** 1.0
**Date:** 2025-10-04

**Project Goal:** To conduct a comprehensive analysis of the existing 'Cognito' application and design an enhanced "v2.0" version that is aesthetic, intuitive, highly functional, and innovative.

---

## Part 1: Strategy & Analysis

This section covers the strategic foundation for the project, including user definition and market positioning.

### 1.1 User Personas

Based on our analysis, we will target two primary user personas for the redesigned Cognito application. These personas represent the bridge from the current user base to the desired mainstream audience.

#### Persona 1: The "AI-Curious Professional" (Target Growth Audience)
*   **Name:** Alex
*   **Role:** Content Marketer / UX Writer / Product Manager
*   **Bio:** Alex is a tech-savvy professional who is organized and productive. They use note-taking apps like Notion, Evernote, or Apple Notes daily to manage projects, draft content, and organize ideas. They are intrigued by the potential of AI to speed up their workflow but find the process of writing "good" prompts to be intimidating and time-consuming. They want AI to feel like a natural extension of their existing tools, not a separate, complex discipline.
*   **Goals:**
    *   Quickly capture ideas, links, and text snippets from anywhere without friction.
    *   Transform rough notes into structured documents, emails, or marketing copy with AI assistance.
    *   Organize and easily find notes and AI-generated content.
    *   Learn how to use AI more effectively without having to become a "prompt engineer."
*   **Frustrations (Pain Points):**
    *   "Blank page" syndrome, both for writing notes and for writing AI prompts.
    *   Juggling multiple apps: one for notes, another for AI chat (like ChatGPT), and another for project management.
    *   Losing context when copying and pasting between applications.
    *   AI prompts feel like a "black box"; results are often inconsistent.

#### Persona 2: The "Prompt Engineer" (Existing Power User)
*   **Name:** Ben
*   **Role:** Developer / Data Analyst / AI Hobbyist
*   **Bio:** Ben is a technical user who is comfortable with code and complex software. He uses the current version of Cognito to create, test, and manage a library of sophisticated prompts for his work or personal projects. He values precision, control, and the ability to version and compare prompt outputs.
*   **Goals:**
    *   Maintain a version-controlled library of prompts.
    *   Easily test prompts with different variables and models.
    *   Organize prompts into logical projects and tag them for easy retrieval.
    *   Integrate his prompts with other workflows, possibly via API.
*   **Frustrations (Pain Points):**
    *   The UI can be clunky for managing hundreds of prompts.
    *   Lack of advanced testing and comparison features.
    *   It's difficult to share and collaborate on prompt libraries with a team.
    *   The application feels isolated from other developer tools.

### 1.2 Competitive Analysis & Market Opportunity

This analysis examines key competitors in the note-taking and AI-assisted productivity space.

*   **Notion AI:** Strengths are its unified experience and contextual AI. Weakness is its complexity. **Takeaway for Cognito:** Strive for a unified experience.
*   **Mem / Mem X:** Strength is its automatic, AI-driven organization. Weakness is that the "magic" can be confusing. **Takeaway for Cognito:** Our "Quick Capture" and "Refine" features will be a more user-directed way to achieve similar results.
*   **Bear / SimpleNote:** Strengths are simplicity, speed, and minimalist aesthetics. Weakness is the lack of AI. **Takeaway for Cognito:** Adopt a minimalist aesthetic and prioritize speed.

#### Market Opportunity for Cognito v2.0
There is a clear gap between complex all-in-one workspaces, minimalist note-takers, and fully-automated tools. **Cognito's opportunity is to be the bridge:** An application that is as simple and fast as a minimalist note-taker on the surface but offers powerful, user-directed AI assistance just below it.

---

## Part 2: Design & User Experience

This section details the visual language, layout, and core user flows for the new application.

### 2.1 Design System

The goal is a modern, clean, and minimalist aesthetic that promotes focus and clarity.

*   **Color Palette:** A calm, professional palette with distinct light and dark modes. The primary accent is a vibrant blue (`#3B82F6`).
*   **Typography:** Based on the 'Inter' font family for its high readability on screens.
*   **Core Components:** Buttons, forms, and icons (from `lucide-react`) are designed to be clean and consistent.
*   **Spacing:** An 8px base unit is used for all spacing to ensure a harmonious layout.
*   **Design Principles:** Clarity over Clutter, Consistency is Key, Guided by Content, Accessible by Default.

### 2.2 Wireframes & Core User Flows

#### The Main Unified Interface
A three-panel layout (Sidebar, Note List, Editor) with a persistent AI Chat panel to create a cohesive, single-screen experience.
```mermaid
graph TD
    subgraph "Cognito v2.0 Main UI"
        direction LR
        subgraph "A[Sidebar]"
            direction TB
            A1["Search & New Note button"]
            A2["Inbox 'Quick Capture'"]
            A3["Favorites"]
            A4["Project Tree list"]
        end
        subgraph "B[Note List Panel]"
            direction TB
            B1["Current Project Title"]
            B2["List of notes in project"]
        end
        subgraph "C[Editor Panel]"
            direction TB
            C1["Note Title"]
            C2["Note Content/Editor Area"]
            C3["'Refine' & AI Tools Toolbar"]
        end
        subgraph "D[AI Chat Panel]"
            direction TB
            D1["Contextual Toggle 'This Note' vs 'Workspace'"]
            D2["Chat History"]
            D3["Prompt Input with Template button"]
        end
    end
    A -- "Selects Project" --> B
    B -- "Selects Note" --> C
    C -- "Uses AI Tool" --> D
```

#### "Quick Capture" & "Refine" Flow
A global keyboard shortcut (`Ctrl+B`) allows instant content capture to an "Inbox", which can later be developed using contextual AI suggestions.
```mermaid
sequenceDiagram
    participant User
    participant OS
    participant CognitoApp
    User->>+OS: Presses global shortcut [Ctrl+B]
    OS->>CognitoApp: Activates "Quick Capture"
    CognitoApp->>OS: Gets selected text/image
    CognitoApp->>CognitoApp: Creates new note in "Inbox"
    CognitoApp-->>-User: Shows subtle notification ["Captured!"]
    Note right of User: User later opens Cognito and the note
    User->>CognitoApp: Clicks "Refine" button
    CognitoApp->>User: Displays contextual AI suggestions
```

#### "One-Click Creation" Flow
A "New Note" button instantly creates a note in the active context (project or inbox), eliminating friction.

---

## Part 3: Technical Architecture & Schema

This section outlines the proposed technology stack and data structures.

### 3.1 System Architecture & Technology Stack

The architecture is designed to be scalable and maintainable.

*   **Framework:** Next.js (with App Router)
*   **Language:** TypeScript
*   **UI Library:** React with Tailwind CSS, using `shadcn/ui` or `Radix UI` components.
*   **State Management:** Zustand
*   **Database:** PostgreSQL
*   **ORM:** Prisma
*   **Desktop Companion App:** Tauri (for "Quick Capture")
*   **AI Integration:** Server-side proxy to manage API calls to services like OpenAI, Google Gemini, etc.

#### Architecture Diagram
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
```

### 3.2 Proposed Database Schema

The schema evolves the existing structure to be more flexible, renaming `Prompt` to `Note` and introducing `PromptTemplate` for power-user features. `Note.content` is changed to `Json` to support rich text.

```prisma
// Datasource and generator remain the same
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
generator client {
  provider = "prisma-client-js"
}
// Models
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  projects  Project[]
}
model Project {
  id          String  @id @default(cuid())
  name        String
  description String?
  userId      String
  color       String?
  icon        String?
  user        User    @relation(fields: [userId], references: [id])
  notes       Note[]
}
enum NoteType {
  NOTE
  TEMPLATE
}
model Note {
  id          String   @id @default(cuid())
  title       String
  content     Json // For rich text editor content
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  projectId   String?
  project     Project? @relation(fields: [projectId], references: [id])
  type        NoteType @default(NOTE)
  isFavorite  Boolean  @default(false)
  isArchived  Boolean  @default(false)
  noteTags    NoteTag[]
  sourceTemplateId String?
  sourceTemplate   PromptTemplate? @relation("TemplateInstances", fields: [sourceTemplateId], references: [id])
}
model Tag {
  id       String    @id @default(cuid())
  name     String    @unique
  color    String?
  noteTags NoteTag[]
}
model NoteTag {
  noteId String
  tagId  String
  note   Note   @relation(fields: [noteId], references: [id])
  tag    Tag    @relation(fields: [tagId], references: [id])
  @@id([noteId, tagId])
}
// The new home for Prompt Engineering power features
model PromptTemplate {
  id          String   @id @default(cuid())
  name        String
  description String?
  content     String   // The template string with {{variables}}
  version     Int      @default(1)
  templateTags  PromptTemplateTag[]
  templateInstances Note[] @relation("TemplateInstances")
  versions    PromptTemplateVersion[]
  testResults TestResult[]
}
model PromptTemplateTag {
  templateId String
  tagId      String
  template   PromptTemplate @relation(fields: [templateId], references: [id])
  tag        Tag            @relation(fields: [tagId], references: [id])
  @@id([templateId, tagId])
}
model PromptTemplateVersion {
  id         String   @id @default(cuid())
  templateId String
  content    String
  changedAt  DateTime @default(now())
  changeNote String?
  template   PromptTemplate @relation(fields: [templateId], references: [id])
}
model TestResult {
  id        String   @id @default(cuid())
  templateId String
  input     Json?    // Can store multiple variables for a test run
  output    String?
  modelUsed String?
  timestamp DateTime @default(now())
  template  PromptTemplate @relation(fields: [templateId], references: [id])
}