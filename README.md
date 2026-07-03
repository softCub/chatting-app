# Chatting App

A basic real-time chatting app where users enter a username and send messages in a shared chat room. Messages are stored locally so chat history survives server restarts.

![screenshot](./ss.png)
## Tech Stack

| Layer      | Technology                          |
| ---------- | ----------------------------------- |
| Frontend   | React (Vite)                        |
| Backend    | Node.js, Express                    |
| Real-time  | Socket.IO                           |
| Database   | SQLite (`better-sqlite3`)           |

## Project Structure

```
chatting app/
├── backend/
│   ├── server.js      # Express + Socket.IO server
│   ├── db.js          # SQLite setup and queries
│   └── chat.db        # Local database (created on first run)
└── frontend/
    └── src/
        ├── App.jsx    # Chat UI
        └── App.css    # Styles
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- npm

## How to Run

You need **two terminals** — one for the backend and one for the frontend.

### 1. Backend

```bash
cd backend
npm install
npm start
```

The server runs at **http://localhost:8081**.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser, enter a username, and click **Join Chat**.

To test real-time messaging, open a second browser tab (or incognito window) with a different username.

## How It Works

1. User opens the app and enters a username.
2. The frontend connects to the backend over Socket.IO.
3. On join, the server sends recent message history from SQLite.
4. When a user sends a message, the server saves it to the database and broadcasts it to everyone connected.
5. Join and leave events show as system messages in the chat.

## REST API

Base URL: `http://localhost:8081`

### `GET /api/messages`

Returns the last 100 stored messages.

**Response example:**

```json
[
  {
    "id": 1,
    "username": "Alice",
    "content": "Hello!",
    "createdAt": "2026-07-03 18:30:00"
  }
]
```

### `GET /api/users`

Returns a list of usernames currently connected via Socket.IO.

**Response example:**

```json
["Alice", "Bob"]
```

## Socket.IO Events

Connection URL: `http://localhost:8081`

### Client → Server

| Event           | Payload   | Description                          |
| --------------- | --------- | ------------------------------------ |
| `join`          | `string`  | Username to join the chat            |
| `send_message`  | `string`  | Message text to send                 |

### Server → Client

| Event              | Payload   | Description                                      |
| ------------------ | --------- | ------------------------------------------------ |
| `message_history`  | `array`   | Past messages sent to the user on join           |
| `new_message`      | `object`  | A new chat message `{ id, username, content, createdAt }` |
| `user_list`        | `array`   | Updated list of online usernames                 |
| `system_message`   | `string`  | Join/leave notifications                         |

## Database

SQLite database file: `backend/chat.db`

**`messages` table:**

| Column       | Type    | Description              |
| ------------ | ------- | ------------------------ |
| `id`         | INTEGER | Primary key              |
| `username`   | TEXT    | Sender's display name    |
| `content`    | TEXT    | Message body             |
| `created_at` | TEXT    | Timestamp (UTC)          |

The database file is created automatically the first time the server starts.

## Scripts

### Backend

| Command       | Description              |
| ------------- | ------------------------ |
| `npm start`   | Start the server         |

### Frontend

| Command         | Description                    |
| --------------- | ------------------------------ |
| `npm run dev`   | Start dev server (port 5173)   |
| `npm run build` | Build for production           |
| `npm run preview` | Preview production build     |

## Notes

- There is no authentication — usernames are chosen freely on join.
- Online users are tracked in memory on the server; only messages are persisted in SQLite.
- CORS is configured to allow requests from `http://localhost:5173`.
