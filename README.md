# DSVisualizer

An interactive data structure and algorithm visualizer built with the MERN stack. Visualize dynamic programming, graphs, trees, and more — step by step.

## Project Structure

```
DSVisualizer/
├── client/          # React frontend (Vite)
├── server/          # Express + MongoDB backend
│   ├── config/      # DB connection
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API routes
│   └── server.js    # Entry point
├── .env.example     # Environment variable template
├── .gitignore
└── package.json     # Root scripts (runs both client + server)
```

## Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)

### Installation

```bash
# Install all dependencies
npm run install-all

# Copy env template and fill in your values
cp .env.example server/.env
```

### Running Locally

```bash
# Run both client and server concurrently
npm run dev
```

- **Frontend**: http://localhost:5173  
- **Backend API**: http://localhost:5000/api

## Tech Stack

| Layer    | Tech                     |
|----------|--------------------------|
| Frontend | React, Vite              |
| Backend  | Node.js, Express         |
| Database | MongoDB, Mongoose        |
| DevTools | Nodemon, Concurrently    |

## API Endpoints

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/health           | Health check         |
| GET    | /api/problems         | List all problems    |
| GET    | /api/problems/:slug   | Get problem by slug  |
| POST   | /api/problems         | Create a problem     |