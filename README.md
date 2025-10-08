# Student Management System

A full-stack student management system built with React (JavaScript) frontend and Express (JavaScript) backend.

## Features

- Dashboard with quick access to all modules
- Course management with enrollment tracking
- Assignment submission and tracking
- Faculty directory
- Student information management
- Timetable scheduling
- Notice board
- Attendance tracking
- Academic reports and analytics

## Tech Stack

### Backend
- Node.js + Express (JavaScript)
- In-memory storage (with optional database support)
- Session-based authentication
- RESTful API endpoints

### Frontend
- React (JavaScript, Create React App)
- React Query for data fetching
- Wouter for routing
- Tailwind CSS + shadcn/ui components
- Dark mode support

## Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Install root dependencies:
```bash
npm install
```

2. Install client dependencies:
```bash
cd client
npm install
cd ..
```

### Running on Replit

1. Set environment variables if needed (see `.env.example`)
2. Click the "Run" button (runs `npm run dev` automatically)
3. The app will be available on port 5000

### Running Locally (Windows CMD / PowerShell)

1. Install dependencies:
```cmd
npm install
cd client && npm install && cd ..
```

2. Start development servers:
```cmd
npm run dev
```

This runs:
- Backend server on port 5000
- Frontend dev server on port 3000 (proxied through backend)

3. Open your browser to `http://localhost:5000`

### Running in Production

1. Build the client:
```cmd
npm run build
```

2. Start the production server:
```cmd
npm start
```

The server will serve the built client files from port 5000.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Assignments
- `GET /api/courses/:courseId/assignments` - List course assignments
- `POST /api/courses/:courseId/assignments` - Create assignment
- `GET /api/assignments/:id` - Get assignment details
- `PUT /api/assignments/:id` - Update assignment
- `DELETE /api/assignments/:id` - Delete assignment
- `POST /api/assignments/:id/submissions` - Submit assignment
- `GET /api/assignments/:id/submissions` - List assignment submissions

### Students
- `GET /api/students` - List all students
- `POST /api/students` - Create student
- `GET /api/students/:id` - Get student details
- `POST /api/courses/:courseId/enroll` - Enroll student in course
- `GET /api/courses/:courseId/students` - List enrolled students

### Faculty
- `GET /api/faculty` - List all faculty
- `POST /api/faculty` - Create faculty member

### Timetable
- `GET /api/timetable` - Get timetable
- `POST /api/timetable` - Create timetable entry

### Notices
- `GET /api/notices` - List all notices
- `POST /api/notices` - Create notice
- `DELETE /api/notices/:id` - Delete notice

### Attendance
- `GET /api/courses/:courseId/attendance` - Get course attendance
- `POST /api/courses/:courseId/attendance` - Mark attendance

### Reports
- `GET /api/reports/grades?courseId=...` - Get grades report
- `GET /api/reports/attendance?studentId=...` - Get attendance report

## Storage

The application uses in-memory storage by default, which includes sample seed data for development.

### Switching to Database

To use a SQL database instead:

1. Set `DATABASE_URL` in `.env`:
```
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

2. Implement database queries in `server/storage.js` (see TODO comments)

## Default Test Accounts

- Admin: `admin` / `admin123`
- Teacher: `teacher` / `teacher123`
- Student: `student1` / `student123`

## Project Structure

```
├── server/
│   ├── index.js          # Express server setup
│   ├── routes.js         # API route handlers
│   └── storage.js        # In-memory storage & data helpers
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── lib/          # Utilities
│   │   ├── App.jsx       # Main app component
│   │   └── index.js      # Entry point
│   └── package.json
├── package.json          # Root package file
└── .env.example          # Environment variables template
```

## Environment Variables

See `.env.example` for all available configuration options.

## Development Notes

- Backend uses `nodemon` for auto-restart on file changes
- Frontend uses Create React App's hot reload
- All API routes are prefixed with `/api`
- Frontend proxies API requests to backend via `proxy` in client/package.json
