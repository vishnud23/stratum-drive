# Stratum Drive — Cloud File Storage App

A Google Drive–style file storage web app built with **React 19**, **Vite** and **Ant Design**. Users can sign up, upload files, organise them in folders and manage them through a clean, modern interface.

## Features

- **Authentication**: register and log in
- **File upload** with type detection (images, PDFs, videos, documents)
- **Folders**: create folders and move files between them
- **Grid and list views** with a search bar
- **File preview** in a modal
- **Rename, move and delete** through a right-click context menu
- **Trash**: restore deleted files or empty the trash
- **Share links** for files
- **Storage usage** indicator in the sidebar

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite |
| UI | Ant Design, Lucide icons |
| API layer | REST service (`src/services/api.js`) |

## Simulation mode

The app runs **without a backend**. In `src/services/api.js`, `USE_SIMULATION = true` stores users and files in the browser's `localStorage` and adds a short delay to imitate network calls.

To connect a real backend, set `USE_SIMULATION = false` and point `VITE_API_BASE_URL` at your API (default `http://localhost:5000/api`). The service already calls these endpoints:

`/auth/login` · `/auth/register` · `/files` · `/files/upload` · `/files/:id/rename` · `/files/:id/move` · `/files/:id/restore` · `/trash` · `/trash/empty`

## Getting started

```bash
npm install
npm run dev
```

Then open the local address Vite prints (usually http://localhost:5173).

## Project structure

```
src/
├── App.jsx              # Main layout and state
├── components/          # Sidebar, header, grid/list views, modals, auth page
├── services/api.js      # API layer with simulation mode
└── assets/
```

## Author

**Vishnu Vardhan Darapaneni**: [GitHub](https://github.com/vishnud23) · [LinkedIn](https://www.linkedin.com/in/vishnu-darapaneni)
