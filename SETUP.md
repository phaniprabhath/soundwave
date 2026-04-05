# SoundWave Music Streaming App - Setup Guide

Complete music streaming application with React frontend and Express/MongoDB backend.

## Prerequisites

- Node.js 14+
- MongoDB 4.4+ (local or cloud)
- npm or yarn

## Project Structure

```
music-app/
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── sockets/
│   ├── scripts/
│   ├── package.json
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── index.jsx
│   ├── public/
│   ├── package.json
│   └── .env.example
│
└── .gitignore
```

## Installation Steps

### 1. Start MongoDB

```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas cloud database
```

### 2. Setup Backend

```bash
cd backend

# Copy env file
cp .env.example .env

# Edit .env and update:
# - MONGODB_URI (if using cloud)
# - JWT_SECRET (change to random string)
# - PORT (default 5000)

# Install dependencies
npm install

# Seed database with sample data
npm run seed

# Start server
npm run dev
```

Server will run on http://localhost:5000

### 3. Setup Frontend

```bash
cd frontend

# Copy env file
cp .env.example .env

# Edit .env if needed:
# - REACT_APP_API_URL (should match backend URL)
# - REACT_APP_SOCKET_URL

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will run on http://localhost:3000

## Default Test Credentials

After running seed script:
- Email: test@example.com
- Password: test123456

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Songs
- `GET /api/songs?mood=Happy&language=English&limit=50` - Get songs with filters
- `GET /api/songs/:id` - Get song details
- `GET /api/songs/search?q=title` - Search songs
- `POST /api/songs` - Create song (admin, protected)
- `DELETE /api/songs/:id` - Delete song (admin, protected)

### Playlists
- `POST /api/playlists` - Create playlist (protected)
- `GET /api/playlists` - Get user playlists (protected)
- `GET /api/playlists/:id` - Get playlist details (protected)
- `POST /api/playlists/:id/songs` - Add song to playlist (protected)
- `DELETE /api/playlists/:id/songs` - Remove song from playlist (protected)
- `PUT /api/playlists/:id` - Update playlist (protected)
- `DELETE /api/playlists/:id` - Delete playlist (protected)

### Listening History
- `POST /api/history` - Record song play (protected)
- `GET /api/history?limit=20&page=1` - Get listening history (protected)
- `GET /api/history/stats` - Get statistics (protected)

### Listening Rooms
- `POST /api/rooms` - Create room (protected)
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/:id` - Get room details
- `POST /api/rooms/:id/join` - Join room (protected)
- `POST /api/rooms/:id/queue` - Add song to queue (protected)
- `GET /api/rooms/:id/messages` - Get room messages
- `DELETE /api/rooms/:id` - Delete room (protected)

## Features Implemented

### Backend
- MongoDB with Mongoose schemas
- Express.js REST API
- JWT Authentication with bcrypt password hashing
- Socket.io for real-time features
- Error handling and validation

### Frontend
- React 18 with hooks
- React Router for navigation
- Axios for API calls
- Socket.io client for real-time chat
- Context API for state management
- Responsive CSS Grid/Flexbox layout

### Features
- User Authentication (Register/Login)
- Music Library with 500+ songs
- 7 Languages support (English, Telugu, Hindi, Tamil, Kannada, Malayalam, Korean)
- 5 Mood filters (Happy, Sad, Focus, Party, Romantic)
- Playlist Management (Create/Edit/Delete)
- Listening Rooms with real-time chat
- Listening History & Statistics
- Admin Panel for song management
- User Profile & Preferences

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or cloud connection string is correct
- Check MONGODB_URI in backend .env file

### Port Already in Use
- Backend (5000): `lsof -i :5000` then kill process
- Frontend (3000): `lsof -i :3000` then kill process

### CORS Errors
- Ensure FRONTEND_URL in backend .env matches frontend URL
- Check Socket.io CORS settings in backend/server.js

### Socket.io Connection Issues
- Ensure backend server is running on port 5000
- Check REACT_APP_SOCKET_URL in frontend .env

## Seed Data

The seed script creates:
- 1 test user (test@example.com / test123456)
- 500 songs across 7 languages
- Random distribution of moods and genres
- All songs have placeholder audio URLs

To re-seed:
```bash
cd backend
npm run seed
```

## Production Deployment

### Backend (Vercel, Heroku, etc.)
1. Set environment variables in hosting platform
2. Ensure MongoDB cloud connection
3. Deploy backend code
4. Note the backend URL

### Frontend (Vercel, Netlify, etc.)
1. Set REACT_APP_API_URL to backend URL
2. Set REACT_APP_SOCKET_URL to backend URL
3. Deploy frontend code

## API Testing

Use Postman or similar tool:

1. Register: POST http://localhost:5000/api/auth/register
   ```json
   { "name": "Test", "email": "test@example.com", "password": "test123456" }
   ```

2. Login: POST http://localhost:5000/api/auth/login
   ```json
   { "email": "test@example.com", "password": "test123456" }
   ```

3. Copy token from response

4. Use token in Authorization header: `Bearer <token>`

## Notes

- Audio files are currently placeholder URLs
- For production, implement actual file upload with multer
- Add image upload functionality for user avatars
- Implement email verification
- Add password reset functionality
- Add rate limiting for API
- Implement caching with Redis for better performance
