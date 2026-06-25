# JavaScript Engineering Monorepo

Welcome to the consolidated JavaScript engineering monorepo. This repository demonstrates strict separation of concerns, modern tooling, advanced system design patterns, and professional testing standards.

## 🏗 Architecture

The codebase is structured into root directories:
- **`algorithms/`**: Contains core Data Structures and Algorithms implementations.
- **`core-concepts/`**: Contains advanced JS concepts (OOP, Async, Closures, APIs).
  - **`advanced-patterns/`**: Contains complex polyfills and system design implementations (Custom Promise, EventEmitter, Deep Clone, Debounce/Throttle).
- **`curriculum/`**: Contains sequential learning modules and exercises.
- **`projects/`**: Contains full application builds.
  - **`state-manager/`**: A custom, from-scratch Redux-like global state manager.
- **`tests/`**: Contains comprehensive Jest unit test suites for the advanced architectural patterns.

## ⚙️ Engineering Standards
This repository utilizes standard Node.js tooling:
- **Jest** is configured for rigorous automated unit testing.
- **Prettier** is configured to enforce perfect code formatting across all `.js` and `.html` files.
- **ESLint** is configured for static code analysis.

## 🚀 Setup Instructions

1. Clone the repository.
2. Install the necessary development dependencies:
   ```bash
   npm install
   ```
3. To automatically format the entire codebase, run:
   ```bash
   npx prettier --write "**/*.{js,html}"
   ```
4. To run the automated test suite, run:
   ```bash
   npm test
   ```
