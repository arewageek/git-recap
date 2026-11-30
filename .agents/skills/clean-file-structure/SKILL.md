---
name: clean-file-structure
description: Enforces simple, decongested components and clean, highly readable file architecture.
---

# Clean File Structure & Decongestion Protocol

This skill dictates how to structure files and write components to ensure maximum readability and maintainability. It was explicitly requested by the user to ensure the codebase remains simple and uncluttered.

## 1. Feature-Based Architecture (FBD)
- **Do not dump everything into a global `components/` folder.** 
- Organize code by features (e.g., `src/features/onboarding/`).
- Break complex UIs into highly cohesive, neatly managed internal feature components (`features/feature-name/components/`).
- Only genuinely reusable, cross-feature atomic components (like Buttons, Text fields, Icons) belong in the global `components/` folder.

## 2. Single Responsibility & Decongestion
- **Never over-complicate a file.** A single file should have one primary task.
- If a component grows too large (e.g., handling animations, layout, and logic), break it down into modular pieces and co-locate them inside the feature directory.

## 3. Clean Root Files
- Root files (like `index.tsx` or `App.tsx`) must be kept strictly for orchestration and high-level routing. 
- They should delegate the actual UI and business logic to specialized feature components to keep the file decongested and clean to read.

## 4. Readability & Simplicity
- Prioritize simple, clean code over overly clever, convoluted logic.
- Avoid deeply nested ternaries or massive inline prop definitions. Extract logic into small helper functions when necessary.
- Repeated API/service logic should be abstracted centrally (e.g., via generic axios instances) to avoid rewrite repetition.

## 5. Naming Conventions (No Domain Redundancy)
- Use simple, concise names for files and components.
- **Do not repeat the domain or feature name** inside the file or component name if it is already implied by the parent directory.
- *Example:* Inside `features/onboarding/components/`, name the file `illustration.tsx` (and the component `<Illustration />`) rather than `onboarding-illustration.tsx`. Inside a `features/auth/` folder, use `login.tsx` instead of `auth-login.tsx`.

**Activation:** Enforce this skill strictly on all file creation, renaming, refactors, and project structuring tasks.
