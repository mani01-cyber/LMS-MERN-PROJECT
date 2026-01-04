# Learning Management System (LMS)

A full-stack MERN (MongoDB, Express, React, Node.js) Learning Management System with separate dashboards for teachers and students.

## Features

- **Authentication**: Register and login for teachers and students
- **Teacher Dashboard**: Create, manage, and view courses
- **Student Dashboard**: Browse and enroll in courses
- **Progress Tracking**: Both students and teachers can track learning progress
- **Role-based Access**: Different permissions for teachers and students

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT
- **Frontend**: React, React Router, Axios
- **Styling**: Modern CSS with responsive design

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lms
JWT_SECRET=your_secret_key_here_change_in_production
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get single course
- `POST /api/courses` - Create course (teacher only)
- `PUT /api/courses/:id` - Update course (teacher only)
- `DELETE /api/courses/:id` - Delete course (teacher only)
- `GET /api/courses/instructor/my-courses` - Get instructor's courses

### Enrollments
- `POST /api/enrollments` - Enroll in course (student only)
- `GET /api/enrollments/my-courses` - Get student's enrollments
- `GET /api/enrollments/course/:courseId` - Get course enrollments (teacher only)

### Progress
- `PUT /api/progress/:enrollmentId` - Update progress (student only)
- `GET /api/progress/student/my-progress` - Get student progress
- `GET /api/progress/course/:courseId` - Get course progress (teacher only)

## User Roles

### Teacher
- Create and manage courses
- View student enrollments
- Track student progress for their courses

### Student
- Browse available courses
- Enroll in courses
- Track personal learning progress
- Mark lessons as completed

## License

ISC

