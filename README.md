# React CRUD - User Management (Config-driven, Extensible)

This is a simple React-based CRUD (Create, Read, Update, Delete) web application to manage user data via an API.

It is designed for **future extensibility**: adding a new field requires editing a single configuration file (`src/core/config/userFields.js`), with no major UI or API logic rewrites.

---

## Features

- Create a new user
- List all users
- Update an existing user
- Delete a user
- Validation:
  - First Name, Last Name: required
  - Phone: **exactly 10 digits** (numeric-only input, maxLength 10)
  - Email: valid email format (trimmed + lowercased)
- Clean UI using Tailwind CSS
- Loading + error feedback
- API provider switch:
  - Mock API using JSON-server (default)
  - Switch to original API later by changing `.env` and updating one provider file

---

## Tech Stack

- React (Vite)
- Tailwind CSS
- react-hook-form + Zod (schema validation)
- Axios (API calls)
- JSON-server (mock API)

---

## Project Structure (3-tier)

- **ui/**: presentation layer (pages + reusable components)
- **core/**: business/config layer (field config + validation)
- **api/**: data layer (API client + provider implementations)

