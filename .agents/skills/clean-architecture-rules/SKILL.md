---
name: clean-architecture-rules
description: Enforces strict adherence to KISS, DRY, YAGNI, SOLID principles, and simple, atomic variable naming without unnecessary chaining.
---

# Clean Architecture and Naming Rules

You must strictly adhere to the following coding practices at all times:

## 1. Core Principles (KISS, DRY, YAGNI, SOLID)
- **KISS (Keep It Simple, Stupid)**: Keep your code and logic as simple as possible. Do not over-engineer.
- **DRY (Don't Repeat Yourself)**: Avoid duplicating code. Abstract shared logic where appropriate without violating KISS.
- **YAGNI (You Aren't Gonna Need It)**: Do not add functionality, components, or abstractions until they are strictly necessary.
- **SOLID**: Follow single responsibility, open/closed, Liskov substitution, interface segregation, and dependency inversion principles to keep code atomic and maintainable.

## 2. Naming Conventions
- Keep variable names **very simple and atomic**.
- Use the simplest clean names possible. 
- **DO NOT** chain words or sentences into a variable name when the scope clearly has no reason to conflict with other names.
- Example: Inside a `Group` component, use `name` instead of `groupNameText`, or `users` instead of `listOfAssociatedGroupUsers`.
- Do not ever create long chained names.

## 3. Code Clarity
- The code must be self-documenting, simple, atomic, and easy to understand **even without comments**. Structure the logic cleanly so that comments are largely unnecessary.
