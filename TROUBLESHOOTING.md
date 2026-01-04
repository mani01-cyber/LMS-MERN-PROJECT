# Troubleshooting Guide

## MongoDB Connection Errors

### Error: `MongooseServerSelectionError: connect ECONNREFUSED`

This means MongoDB is not running or not accessible.

**Solutions:**

1. **If using MongoDB Atlas (Cloud):**
   - Verify your connection string in `.env` file
   - Make sure you replaced `<password>` with your actual password
   - Check that your IP is whitelisted in MongoDB Atlas Network Access
   - Ensure the database name is correct in the connection string

2. **If using local MongoDB:**
   - Check if MongoDB is running:
     - Windows: Open Services (services.msc) and look for "MongoDB"
     - Or run `mongod` in a terminal
   - Verify MongoDB is installed correctly
   - Check if port 27017 is available

3. **Quick Fix - Use MongoDB Atlas:**
   - Sign up at https://www.mongodb.com/cloud/atlas/register (free)
   - Create a cluster and get your connection string
   - Update MONGODB_URI in your `.env` file

## Port Already in Use

**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
- Change the PORT in your `.env` file to a different port (e.g., 5001)
- Or stop the process using port 5000

## Module Not Found Errors

**Error:** `Cannot find module 'xxx'`

**Solution:**
```bash
cd backend
npm install
```

## CORS Errors in Frontend

**Error:** CORS policy errors in browser console

**Solution:**
- Make sure backend is running on port 5000
- Verify the proxy in `frontend/package.json` points to `http://localhost:5000`
- Check that CORS middleware is enabled in backend (it should be)

## Authentication Errors

**Error:** Token errors or unauthorized access

**Solution:**
- Clear browser localStorage
- Logout and login again
- Check that JWT_SECRET is set in `.env` file

