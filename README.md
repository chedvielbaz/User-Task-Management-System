# User & Task Directory

A small **React** front-end that lists people, drills into **todos** and **posts** per user, and supports **create / edit / delete** flows against a public demo API.

## Highlights

- **SPA routing** — home directory and a dedicated “new user” screen (`react-router-dom`)
- **Single source of truth** for the user list in app state (no duplicate fetches)
- **Per-user panels** — lazy-load todos & posts when a card is expanded
- **Responsive layout** — clear, readable UI (CSS grid for cards on wide screens)
- **Accessible patterns** — semantic regions, `aria-expanded`, keyboard-friendly controls where it matters

## Stack

React 18 · Vite 6 · React Router 7 · Axios · ESLint

## Run locally

```bash
git clone https://github.com/chedvielbaz/User-Task-Management-System.git
cd User-Task-Management-System
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build   # production build
npm run preview # preview the build
```

## API note

Data comes from **[JSONPlaceholder](https://jsonplaceholder.typicode.com)** — a **read-only / mock** REST API.  
`GET` always returns the same sample users; `POST`/`PUT`/`DELETE` are **simulated** (changes show in the UI until you refresh).

## Scripts

| Command        | Description        |
|----------------|--------------------|
| `npm run dev`  | Dev server + HMR    |
| `npm run build`| Production bundle   |
| `npm run lint` | ESLint              |

---

*Course / portfolio project — suitable as a compact example of React data flow, routing, and UI polish.*
