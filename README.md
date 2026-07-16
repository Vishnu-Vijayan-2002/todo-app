# TaskMaster (Todo Application)

## Project overview
This is a modern, responsive Todo application built with the MERN stack (using SQLite/Prisma for simplicity). It was developed to meet the requirements of a Full Stack developer coding challenge. It features a robust multi-page setup, inline editing, task searching, status filtering, and an optimistic UI for a snappier user experience.

## Tech stack
### Frontend
- **React** (with TypeScript)
- **Vite** (Build tool)
- **React Router** (Routing for MPA simulation)
- **Tailwind CSS** (Styling)
- **Axios** (HTTP client)

### Backend
- **Node.js & Express**
- **TypeScript**
- **Prisma** (ORM)
- **SQLite** (Database)
- **Zod** (Input Validation)
- **Vitest & Supertest** (Unit testing)

## Installation steps
Ensure you have Node.js (v18+) installed.

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ziptrrip-todo
   ```
2. Install Frontend Dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Install Backend Dependencies:
   ```bash
   cd ../Backend
   npm install
   ```
4. Setup Database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

## Folder structure
```
todo-app/
│
├── Backend/                 # Express backend server
│   ├── prisma/              # Prisma schema & SQLite DB
│   ├── src/                 # Backend source code
│   │   ├── controllers/     # Route logic
│   │   ├── middleware/      # Error & validation middlewares
│   │   ├── routes/          # API endpoints & Unit tests
│   │   ├── validators/      # Zod schemas
│   │   ├── app.ts           # Express app setup
│   │   └── server.ts        # Server entry point
│   ├── api.http             # REST Client file for API testing
│   └── package.json         
│
├── frontend/                # React Vite application
│   ├── src/                 
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Application views (Todos, TodoDetails)
│   │   ├── services/        # API integration (Axios)
│   │   ├── types/           # TypeScript interfaces
│   │   ├── App.tsx          # Main Router setup
│   │   └── main.tsx         # React entry point
│   └── package.json         
│
├── README.md                # Project documentation (You are here)
├── FEATURES.md              # Detailed feature list
└── API_DOCUMENTATION.md     # API endpoints reference
```

## How to run frontend
1. Open a terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on http://localhost:5173*

## How to run backend
1. Open a new terminal and navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   *The backend will run on http://localhost:5000*
