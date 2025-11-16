# Lumibyte - Full Assignment (Frontend + Backend)

This bundle contains a frontend (React + Tailwind) and a backend (Node.js + Express) implementing the simplified Chat application described in the assignment.

## Contents
- backend/ - Express mock API
- frontend/ - React app (CRA-style file layout)

## How to run

### Backend
1. Open terminal and `cd backend`
2. Run `npm install`
3. Run `npm start`
The server runs on http://localhost:4000 by default.

### Frontend (development)
This project uses a Create-React-App file layout. To run locally:
1. Open terminal and `cd frontend`
2. Run `npm install`
3. Run `npm start`
The dev server will start (usually on http://localhost:3000). The frontend expects the backend at http://localhost:4000/api. You can set `REACT_APP_API_BASE` env variable to change this.

### Notes
- The backend stores sessions in-memory (mock). Restarting backend will reset data.
- Tailwind is configured in `tailwind.config.js` and PostCSS config is included.

## Project highlights implemented
- New chat creation (API: /api/new-chat)
- Session listing (API: /api/sessions)
- Session history (API: /api/session/:id)
- Chat endpoint returning structured table data (API: /api/chat/:id)
- Frontend components: Sidebar, ChatWindow, TableResponse, ChatInput, ThemeToggle, AnswerFeedback
- Theme toggling (light/dark) via adding `dark` class to document element.

If you want, I can also push this to a GitHub repo for you or create a build-optimized frontend that serves from Express. Let me know which you prefer.
