# SoundWave - Music Streaming Application

A full-stack music streaming application built with React, Express.js, and MongoDB. Stream music across 7 languages with features like playlists, listening rooms, and real-time chat.

## Features

✨ **Core Features**
- Browse 500+ songs across 7 languages (English, Hindi, Telugu, Tamil, Kannada, Malayalam, Korean)
- Filter by mood (Happy, Sad, Focus, Party, Romantic) and language
- Create and manage personalized playlists
- Listening history and statistics
- User authentication with JWT tokens
- Protected routes (dashboard, playlists, profile)

🎵 **Music Player**
- Play/pause controls
- Song navigation
- Display current song info
- Track listening history

👥 **Social Features**
- Real-time listening rooms with chat using Socket.io
- Share listening experience with other users
- Live messaging in rooms

📊 **Dashboard**
- View listening statistics
- Track favorite genres and artists
- Monitor listening history

🔒 **Security**
- JWT-based authentication
- Protected routes
- Password hashing with bcrypt
- CORS configuration
- Comprehensive error handling

## Project Structure

```
soundwave/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── User.js
│   │   ├── Song.js
│   │   ├── Playlist.js
│   │   ├── ListeningHistory.js
│   │   ├── ListeningRoom.js
│   │   └── Message.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── songController.js
│   │   ├── playlistController.js
│   │   ├── historyController.js
│   │   └── roomController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── songs.js
│   │   ├── playlists.js
│   │   ├── history.js
│   │   └── rooms.js
│   ├── middleware/
│   │   └── auth.js
│   ├── sockets/
│   │   └── roomSocket.js
│   ├── scripts/
│   │   └── seed.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Playlists.jsx
│   │   │   ├── ListeningRooms.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Admin.jsx
│   │   │   └── Profile.jsx
│   │   ├── components/
│   │   │   └── Loading.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── Home.css
│   │   │   ├── Auth.css
│   │   │   ├── Loading.css
│   │   │   ├── Playlists.css
│   │   │   ├── ListeningRooms.css
│   │   │   ├── Dashboard.css
│   │   │   ├── Admin.css
│   │   │   └── Profile.css
│   │   ├── App.jsx
│   │   └── index.jsx
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (local or Atlas)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your MongoDB URI:
   ```
   MONGODB_URI=mongodb://localhost:27017/soundwave
   JWT_SECRET=your-secret-key
   PORT=5000
   FRONTEND_URL=http://localhost:3000
   ```

4. **Seed database with sample data**
   ```bash
   npm run seed
   ```
   Creates 10 featured songs + 490 random songs (500 total)

5. **Start backend server**
   ```bash
   npm run dev
   ```
   Server runs on http://localhost:5000

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env`:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start frontend application**
   ```bash
   npm start
   ```
   App runs on http://localhost:3000

## Test Account

After seeding:
- **Email:** test@example.com
- **Password:** test123456
- **Role:** Admin

## Key Implementation Details

### 1. CORS Configuration
✅ Express CORS middleware enabled with frontend origin
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
```

### 2. Error Handling Middleware
✅ Global error handler catches all errors and returns proper responses
- Handles JWT errors (401)
- Handles validation errors (400)
- Handles server errors (500)
- Development stack traces available

### 3. Loading States
✅ Frontend includes loading spinners for all async operations
- Created `Loading.jsx` component
- Used in Home and Playlists pages
- Shows "Loading..." message with spinner

### 4. Protected Routes
✅ Frontend implements JWT-based route protection
- `ProtectedRoute` component checks for valid token
- Redirects to login if no token
- All pages except login/register are protected

### 5. Sample Data
✅ Seed script creates 10 featured songs automatically
```javascript
const sampleSongs = [
  { title: 'Midnight Dreams', artist: 'Taylor Swift', ... },
  { title: 'Blinding Lights', artist: 'The Weeknd', ... },
  // ... 10 featured songs with real artist names
];
```

### 6. Documentation
✅ Comprehensive README with setup, features, and API docs

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Songs
- `GET /api/songs` - Get songs with filters
- `POST /api/songs` - Upload new song (admin)
- `DELETE /api/songs/:id` - Delete song (admin)

### Playlists
- `GET /api/playlists` - Get user playlists (protected)
- `POST /api/playlists` - Create playlist (protected)
- `PUT /api/playlists/:id` - Update playlist (protected)
- `DELETE /api/playlists/:id` - Delete playlist (protected)

### Listening Rooms
- `GET /api/rooms` - Get all rooms
- `POST /api/rooms` - Create room (protected)
- `POST /api/rooms/:id/join` - Join room (protected)

### Listening History
- `GET /api/history` - Get user history (protected)
- `POST /api/history` - Add to history (protected)

## Tech Stack

**Backend:**
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Socket.io
- bcryptjs

**Frontend:**
- React 18
- React Router
- Context API
- Axios
- Socket.io Client
- CSS3 with animations

## Troubleshooting

### MongoDB Connection Error
```
[v0] Error: connect ECONNREFUSED
```
Make sure MongoDB is running and MONGODB_URI is correct in .env

### Frontend API Connection Error
Verify backend runs on port 5000 and REACT_APP_API_URL is set correctly

### Authentication Issues
Clear localStorage and refresh page if token issues occur

## Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- CORS protection
- Protected API routes
- Comprehensive error handling
- Input validation
- Safe error messages

## Deployment

### Backend (Vercel/Heroku)
- Set environment variables in platform
- Run `npm run dev` or `npm start`
- Connect to MongoDB Atlas

### Frontend (Vercel/Netlify)
- Set REACT_APP_API_URL to backend URL
- Run `npm run build`
- Deploy build folder

## Support & Documentation

See SETUP.md for detailed setup instructions and IMPLEMENTATION_SUMMARY.md for technical details.

---

Built with React, Express, and MongoDB for optimal performance and scalability.
