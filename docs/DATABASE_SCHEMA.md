# Cognito v2.0: Proposed Database Schema

This document presents the redesigned Prisma schema for Cognito v2.0. The new model abstracts the concept of a "Prompt" into a more generic "Note", while introducing a dedicated "PromptTemplate" model to retain and enhance the power-user features.

---

## Key Changes from v1.0

1.  **`Prompt` becomes `Note`**: The core data model is renamed to `Note`. This makes the application more intuitive for the "AI-Curious Professional" (Alex), as it aligns with familiar note-taking concepts. A `Note` can be anything from a simple text clipping to a structured document.
2.  **Introduction of `PromptTemplate`**: The functionality of the original `Prompt` model is moved to a new `PromptTemplate` model. This is where reusable, version-controlled prompts live. This serves the "Prompt Engineer" (Ben) and powers the "Refine" feature for Alex.
3.  **`NoteType` Enumeration**: A new `NoteType` enum (`NOTE` or `TEMPLATE`) is added to the `Note` model to distinguish between general notes and instances of a prompt template being used.
4.  **`content` is now `JSON`**: The `content` field in the `Note` model will be `Json`. This allows for storing rich text (e.g., using a format like TipTap/ProseMirror) and other structured data, not just plain text.
5.  **`isFavorite` and `isArchived` fields**: These are added to the `Note` model to support common note-taking features.

---

## Proposed `schema.prisma`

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

  // Relation to the template it might have been created from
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
  
  // A template can have its own tags
  templateTags  PromptTemplateTag[]
  
  // Track which notes were created from this template
  templateInstances Note[] @relation("TemplateInstances")

  // For testing and versioning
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
```
