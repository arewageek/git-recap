---
name: validate-existence
description: Enforces that every piece of code written, dependency added, or file created must strictly validate its necessity before being introduced. Prohibits bloat, redundant packages, and throwaway dependencies when existing runtime capabilities can accomplish the task.
---

# Validate Existence Mandate (Global Rule)

Before installing any third-party package or writing new helper code, abstractions, or files, you MUST validate that it is genuinely indispensable.

## 1. Zero Redundant Packages
- **Use Existing Runtime First**: Exhaustively check if existing dependencies, built-in language APIs (Web standard APIs, `fetch`, Node/Bun built-ins), or current architecture already solve the problem.
- **No Single-Use CLI Overhead**: Never add third-party packages to dependencies or devDependencies simply to satisfy a secondary CLI convenience if existing runtime tools or lightweight scripts already do the job cleanly.
- **Check Monorepo Dependencies**: Before adding anything, inspect what is already installed in the workspace. Never duplicate libraries across workspaces when a single unified primitive exists.

## 2. Zero Unnecessary Code & Abstractions
- **Justify Every File**: Every file, function, and helper must have a concrete, unambiguous responsibility. Never create boilerplate wrappers, redundant proxy functions, or anticipatory utilities that are not needed right now (YAGNI).
- **No Dummy or Obscure Artifacts**: All code artifacts, database migrations, configuration names, and commit artifacts must use explicit, meaningful, and self-documenting terminology. Never generate dummy words, placeholders, or cryptic identifiers.

## 3. Strict Pre-Installation Checklist
Before running any package installation command, answer:
1. *Can existing runtime dependencies or native APIs do this?* If yes, DO NOT install.
2. *Is this solving an active, immediate requirement or an unrequested scenario?* If not immediate, DO NOT install.
3. *Does this introduce competing or overlapping paradigms into the codebase?* If yes, align with existing architecture instead.
