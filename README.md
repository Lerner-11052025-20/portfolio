# MERN Portfolio Application

A full-stack portfolio web application built with the MERN stack (MongoDB, Express, React, Node.js).

## Project Structure

```
portfolio/
├── backend/           # Node.js + Express backend
│   ├── config/       # Database and other configurations
│   ├── controllers/  # Route controllers (MVC)
│   ├── middleware/   # Custom middleware (auth, error handling)
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   ├── .env.example  # Environment variables template
│   ├── server.js     # Entry point
│   └── package.json
│
└── frontend/         # React + Vite frontend
    ├── src/
    │   ├── assets/       # Images, icons, etc.
    │   ├── components/   # React components
    │   │   ├── layout/   # Layout components (Navbar, Footer)
    │   │   ├── sections/ # Page sections (Hero, About, etc.)
    │   │   └── ui/       # Reusable UI components
    │   ├── context/      # React Context (Auth, etc.)
    │   ├── pages/        # Page components
    │   ├── utils/        # Utility functions (API, helpers)
    │   ├── App.jsx       # Main App component
    │   ├── main.jsx      # Entry point
    │   └── index.css     # Global styles
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB URI and JWT secret

5. Start development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client
- **Framer Motion** - Animations

## Features (To Be Implemented)

- [ ] User authentication (JWT)
- [ ] Admin dashboard
- [ ] Project showcase
- [ ] Contact form
- [ ] Responsive design
- [ ] Modern UI/UX with animations
- [ ] Dark theme

## Development

- Backend runs on `http://localhost:5000`
- Frontend runs on `http://localhost:3000`
- API proxy configured in Vite for `/api` routes

## License

MIT
