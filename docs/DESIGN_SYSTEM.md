# Cognito v2.0: Design System

This document outlines the visual and interactive foundation for the Cognito v2.0 application. The goal is a modern, clean, and minimalist aesthetic that promotes focus and clarity, while being accessible and visually pleasing.

---

## 1. Color Palette

The palette is designed to be calm and professional, with a primary accent color for actions and branding. It includes full support for both light and dark modes.

### Light Mode
- **Background:** `#FFFFFF` (White)
- **Secondary Background / Panels:** `#F7F7F7` (Light Gray)
- **Borders / Dividers:** `#EAEAEA`
- **Primary Text:** `#212121`
- **Secondary Text:** `#666666`
- **Accent / Primary Action:** `#3B82F6` (A vibrant blue)
- **Success:** `#10B981` (Green)
- **Warning:** `#F59E0B` (Amber)
- **Error:** `#EF4444` (Red)

### Dark Mode
- **Background:** `#121212` (Near Black)
- **Secondary Background / Panels:** `#1E1E1E` (Dark Gray)
- **Borders / Dividers:** `#2C2C2C`
- **Primary Text:** `#E5E5E5`
- **Secondary Text:** `#9E9E9E`
- **Accent / Primary Action:** `#60A5FA` (A lighter, more vibrant blue for dark backgrounds)
- **Success:** `#34D399`
- **Warning:** `#FBBF24`
- **Error:** `#F87171`

---

## 2. Typography

We will use a modern, sans-serif typeface that is highly readable on screens.

- **Font Family:** Inter (or a similar system font like -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif)
- **Headings (h1, h2, h3):**
    - `h1`: 32px, Bold (700)
    - `h2`: 24px, Bold (700)
    - `h3`: 20px, Semi-Bold (600)
- **Body Text:** 16px, Regular (400)
- **Secondary / UI Text:** 14px, Regular (400)
- **Line Height:** 1.6 for body text to ensure readability.

---

## 3. Core Components & Style

### Buttons
- **Primary:** Solid background (`Accent`), white text, rounded corners (8px). Subtle shadow on hover.
- **Secondary:** Light gray background (`Secondary Background`), black/white text, rounded corners (8px).
- **Tertiary/Text:** No background, `Accent` color text. Underline on hover.

### Forms
- **Inputs:** Light gray background, rounded corners (8px), 1px solid border. The border should change to the `Accent` color on focus.
- **Labels:** `Secondary Text` color, 14px size.

### Icons
- **Library:** Lucide Icons (`lucide-react`) for its clean, modern, and consistent style.
- **Size:** Default 20px for UI elements.
- **Weight:** Use a thin stroke weight to maintain the minimalist aesthetic.

### Spacing & Layout
- **Base Unit:** 8px. All padding, margins, and gaps should be multiples of this unit (e.g., 8px, 16px, 24px, 32px).
- **Max Width:** Content areas should have a max width (e.g., 800px) to ensure readability on large screens.
- **Layout:** A main sidebar for navigation, a central content area, and a possible right-hand panel for contextual information (like the AI chat).

---

## 4. Design Principles

- **Clarity over Clutter:** Every element must have a purpose. If it's not essential, remove it.
- **Consistency is Key:** Components and styles must be applied consistently throughout the app.
- **Guided by Content:** The design should elevate the user's content, not compete with it.
- **Accessible by Default:** Ensure sufficient color contrast and support for keyboard navigation.