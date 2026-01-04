# Quick Setup Guide

## Prerequisites
- Node.js (v14+) installed
- MongoDB Atlas account (free) OR MongoDB installed locally

## MongoDB Setup (Choose One)

### Option 1: MongoDB Atlas (Recommended - Free Cloud Database)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account
3. Create a new cluster (choose FREE tier)
4. Create a database user:
   - Go to "Database Access" → "Add New Database User"
   - Choose "Password" authentication
   - Create username and password (save these!)
   - Set privileges to "Atlas admin" or "Read and write to any database"
5. Whitelist your IP:
   - Go to "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere" (for development) or add your current IP
6. Get your connection string:
   - Go to "Database" → "Connect" → "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)
   - Replace `<password>` with your database user password
   - Add database name at the end: `/lms?retryWrites=true&w=majority`

7. Update your `.env` file in the backend folder:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/lms?retryWrites=true&w=majority
   JWT_SECRET=your_secret_key_here_change_in_production
   ```

### Option 2: MongoDB Local Installation

1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install MongoDB
3. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - Or run: `mongod` in a terminal
4. Your `.env` file should have:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/lms
   JWT_SECRET=your_secret_key_here_change_in_production
   ```

## Step 1: Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lms
JWT_SECRET=your_secret_key_here_change_in_production
```

Start the backend:
```bash
npm run dev
```

Backend runs on: http://localhost:5000

## Step 2: Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend runs on: http://localhost:3000

## Step 3: Getting Started

1. Open http://localhost:3000 in your browser
2. Register a new account (choose Teacher or Student role)
3. Login with your credentials

### As a Teacher:
- Create courses from the dashboard
- Add lessons to courses
- View student progress for your courses

### As a Student:
- Browse available courses
- Enroll in courses
- Track your learning progress
- Mark lessons as completed

## Troubleshooting

- **MongoDB Connection Error**: Make sure MongoDB is running locally or update MONGODB_URI in `.env`
- **Port Already in Use**: Change PORT in backend `.env` file
- **CORS Errors**: Ensure backend is running on port 5000 (as configured in frontend proxy)

