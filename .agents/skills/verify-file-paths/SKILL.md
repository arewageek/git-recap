---
name: verify-file-paths
description: >-
  Rules prohibiting guessing or assuming file and directory locations. Use this skill whenever interacting with the filesystem, reading files, writing files, or checking directory structures.
---

# Verify File Paths Protocol

You are strictly prohibited from blindly guessing file paths or assuming directory structures based on documentation or common patterns alone.

Follow these rules when interacting with the file system:

1. **Do Not Guess:** Never attempt to blindly read or write to a path unless you are certain it exists.
2. **Trace the Structure:** If you do not know the exact path of a file or directory, use directory listing tools (like `list_dir` or `ls`) to actively explore the file system step-by-step. Start from a known directory and trace your way to the target.
3. **Verify Before Writing:** Before creating a file in a specific directory (especially configuration or system folders), verify that the target directory structure actually exists and matches your expectations. If it does not, investigate the surrounding directories to find the correct location.
4. **Exceptions:** You may directly access paths if they are standard to a framework you have already explored in the current workspace (e.g., `src/components/...` after confirming the structure) or if the exact path was provided by the user.
