# Task Tracker (MERN)

Full-stack task tracker: Node.js/Express/Mongoose backend + React (Vite) + Tailwind frontend.

## Project Structure

```
task-tracker/
├── backend/
│   ├── config/db.js
│   ├── controllers/taskController.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/taskApi.js
    │   ├── components/TaskForm.jsx
    │   ├── components/TaskList.jsx
    │   ├── components/TaskItem.jsx
    │   ├── components/EditTaskModal.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── package.json
    └── .env.example
```

## Backend Setup

```bash
cd backend
npm init -y
npm install express mongoose dotenv cors
npm install --save-dev nodemon
```

(The `package.json` in this project already has these dependencies listed — running `npm install` inside `backend/` will install everything in one shot.)

Then:
```bash
cd backend
npm install
cp .env.example .env
# edit .env if your MongoDB URI / port differ
npm run dev        # starts with nodemon on http://localhost:5000
# or: npm start
```

Make sure MongoDB is running locally, or replace `MONGO_URI` in `.env` with a MongoDB Atlas connection string.

### API Endpoints

| Method | Endpoint          | Description         |
|--------|-------------------|----------------------|
| GET    | /api/tasks        | Get all tasks (optional `?status=pending`) |
| GET    | /api/tasks/:id    | Get single task     |
| POST   | /api/tasks        | Create a task        |
| PUT    | /api/tasks/:id    | Update a task        |
| DELETE | /api/tasks/:id    | Delete a task         |

## Frontend Setup

```bash
cd frontend
npm create vite@latest . -- --template react
npm install
npm install axios
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

(Again, this project's `frontend/package.json` already lists these — `npm install` in `frontend/` installs everything.)

Then:
```bash
cd frontend
npm install
cp .env.example .env
# edit VITE_API_URL if your backend runs on a different port
npm run dev         # starts on http://localhost:5173
```

## Run Both

Open two terminals:

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Visit `http://localhost:5173` in your browser.
