# Full-Stack User Management App

A production-ready React + Express.js application with MongoDB for user management, optimized for deployment on Render.com.

## Features
- Full CRUD operations for user management
- React frontend with responsive design
- RESTful API built with Express.js
- MongoDB integration with Mongoose
- Single-service deployment on Render.com

## Local Development Setup

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation
1. Clone the repository
2. Install all dependencies:
   ```bash
   npm run install:all
   ```

3. Set environment variables:
   ```bash
   # In server/.env
   MONGODB_URI=mongodb://localhost:27017/user_management
   PORT=3000
   ```

4. Start development servers:
   ```bash
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:3000
- API: http://localhost:3000/api

## Render.com Deployment

### Prerequisites
- Render.com account
- MongoDB Atlas cluster (recommended for production)

### Deployment Steps

1. **Create New Web Service**
   - Connect your GitHub repository
   - Select the repository containing this code

2. **Environment Configuration**
   - **Name**: Choose a unique name (e.g., user-management-app)
   - **Environment**: Node
   - **Region**: Choose closest to your users
   - **Build Command**: `cd client && npm install && npm run build && cd ../server && npm install`
   - **Start Command**: `cd server && node app.js`

3. **Environment Variables**
   Add these in Render's Environment tab:
   ```
   MONGODB_URI=<your-mongodb-atlas-connection-string>
   NODE_ENV=production
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Render will automatically deploy your application

### Post-Deployment
- Your app will be available at `https://[your-app-name].onrender.com`
- API endpoints are accessible at `https://[your-app-name].onrender.com/api/users`

## Project Structure
```
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.js
├── server/                # Express backend
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── app.js
├── package.json          # Root package.json
└── README.md
```

## API Endpoints
- `GET    /api/users` - Get all users
- `GET    /api/users/:id` - Get user by ID
- `POST   /api/users` - Create new user
- `PUT    /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Technologies Used
- Frontend: React, Axios
- Backend: Express.js, Mongoose
- Database: MongoDB
- Deployment: Render.com