# Cognifyz Full Stack Development Internship

This repository contains separate, runnable implementations of Tasks 1–4 from the supplied Cognifyz brief. Level 1 contains Tasks 1 and 2; Level 2 contains Tasks 3 and 4. Each task is an Express and EJS application based on an internship registration portal.

## Setup

Install Node.js, then run `npm install` once from this folder. Start one task at a time:

```bash
npm run task1
npm run task2
npm run task3
npm run task4
```

Open the local URL printed in the terminal (usually `http://localhost:3000`). Stop a server with Ctrl+C before starting another task.

| Folder | Brief requirements covered |
| --- | --- |
| `level1/task1` | HTML form, Express routes, form submission, EJS server rendering |
| `level1/task2` | Expanded form, inline client validation, server validation, temporary storage |
| `level2/task3` | Multi-section layout, responsive CSS, transitions and animations |
| `level2/task4` | Stronger validation, dynamic DOM updates, history-based client-side navigation |

Task 2's data is stored in memory and is cleared whenever its server restarts. This is intentional temporary storage, not a persistent database.
