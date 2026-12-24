# Thinkboard

**A minimal space for your thoughts.**

[Thinkboard](https://thinkboard-sage.vercel.app/) is a full-stack note-taking application designed to help you capture ideas, organize thoughts, and keep everything in one place.

---

## Overview

It is built around a simple idea: note-taking should be effortless.

It provides a clean, distraction-free interface where users can create, edit, organize, favourite, and manage their notes. With secure authentication and user-specific data access, your notes stay organized and private.

## Features

- **User Authentication** — Register and log in securely using email and password.
- **Create Notes** — Capture ideas with titles and content.
- **Edit Notes** — Update your notes whenever needed.
- **Favourites** — Keep important notes easily accessible.
- **Trash Management** — Soft-delete notes and restore them when needed.
- **Automatic Cleanup** — Permanently remove trashed notes after 7 days.
- **Rate Limiting** — Protect API endpoints against excessive requests.
- **Responsive Interface** — Access your notes across desktop and mobile devices.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, HTTP-only Cookies, bcrypt |
| Rate Limiting | Upstash Redis |
| HTTP Client | Axios |
| Notifications | React Hot Toast |
| Routing | React Router |
| Deployment | Vercel, Render |


## Getting Started

Follow these instructions to run Thinkboard locally.

### Prerequisites

- Node.js and npm
- MongoDB database
- Upstash Redis account

### 1. Clone the repository

```bash
git clone https://github.com/samvesh-cs/thinkboard.git
cd Thinkboard
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
NODE_ENV=development

FRONTEND_URLS=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

UPSTASH_REDIS_REST_URL=your_upstash_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_token
```

Start the backend development server:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Project Structure

```text
Thinkboard/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── upstash.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── notes.controller.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   ├── error.middleware.js
│   │   │   └── ratelimiter.middleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── note.model.js
│   │   │   └── user.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── notes.routes.js
│   │   │
│   │   ├── utils/
│   │   │   ├── AppError.js
│   │   │   └── asyncHandler.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── package-lock.json
│
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── test/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── eslint.config.js
│   ├── vite.config.js
│   ├── vercel.json
│   ├── package.json
│   └── package-lock.json
│
└── .gitignore
```

## API Overview

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new account |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get current authenticated user |
| POST | `/api/auth/logout` | Logout |

### Notes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notes` | Fetch all notes |
| GET | `/api/notes/favourites` | Fetch favourite notes |
| GET | `/api/notes/trash` | Fetch trashed notes |
| GET | `/api/notes/:id` | Fetch a specific note |
| POST | `/api/notes` | Create a note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Move a note to trash |
| PATCH | `/api/notes/:id/favourite` | Toggle favourite |
| PATCH | `/api/notes/:id/restore` | Restore a note |
| DELETE | `/api/notes/:id/permanent` | Permanently delete a note |
| DELETE | `/api/notes/trash/empty` | Empty trash |

## Environment Variables

The application uses environment variables to manage configuration and sensitive credentials.

### Backend

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment |
| `FRONTEND_URLS` | Allowed frontend origins |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used for JWT signing |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis authentication token |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

**Security:** Never commit actual `.env` files or expose backend secrets in frontend code.

## Deployment

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Rate Limiting | Upstash Redis |


## Author

**Samvesh Patil**

- GitHub: [@samvesh-cs](https://github.com/samvesh-cs)
- LinkedIn: [Samvesh Patil](https://www.linkedin.com/in/samvesh-patil-b0488234a/)

---

*Built with a focus on simplicity, organization, and thoughtful design.*