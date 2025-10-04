# Cognito v2.0: Wireframes & Core User Flows

This document uses Mermaid diagrams to visualize the wireframe layouts and key user flows for the Cognito v2.0 application. This approach helps to clarify the new, unified user experience.

---

## 1. The Main Unified Interface

This is the primary screen users will interact with. It merges the concepts of projects, notes (formerly "prompts"), and the editor into a single, cohesive view, eliminating the context switching identified in the UX audit.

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

**Flow Description:**
1.  The user navigates their workspace using the **Sidebar (A)**.
2.  Clicking a project in the tree populates the **Note List (B)** with that project's notes.
3.  Clicking a note in the list opens it for editing in the **Editor Panel (C)**.
4.  The **AI Chat Panel (D)** is always available, ready to work on the content of the currently active note or the entire workspace.

---

## 2. "Quick Capture" & "Refine" Flow

This flow is central to making Cognito v2.0 a frictionless tool for capturing and developing ideas.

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
    
    Note right of User: User later opens Cognito
    
    User->>CognitoApp: Navigates to "Inbox" and opens the captured note
    User->>CognitoApp: Clicks the "Refine" button in the editor toolbar
    
    CognitoApp->>CognitoApp: Analyzes note content
    CognitoApp->>User: Displays contextual AI suggestions [e.g., "Summarize", "Fix Grammar", "Turn into blog post"]
```

**Flow Description:**
1.  The user selects text anywhere on their computer and hits the global shortcut.
2.  The content is instantly added as a new note to the "Inbox" in Cognito, without the user needing to open the app.
3.  Later, the user opens the note and uses the "Refine" feature, which analyzes the raw text and suggests relevant AI actions from the prompt template library.

---

## 3. "One-Click Creation" Flow

This flow simplifies the process of creating a new note, addressing the "blank page" problem.

```mermaid
graph TD
    subgraph "New Note Creation"
        E["'New Note' button in Sidebar"] --> F{Is a project selected?};
        F -- "Yes" --> G["Create new, blank note inside current project & open in editor"];
        F -- "No" --> H["Create new, blank note inside 'Inbox' & open in editor"];
    end
```

**Flow Description:**
- Clicking the "New Note" button instantly creates a new note and focuses the cursor in the editor, ready for typing.
- The note is smartly placed in the currently selected project or the Inbox if no project is active. This removes the friction of having to name a file or choose a location before capturing an idea.