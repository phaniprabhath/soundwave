import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PlayerProvider } from './context/PlayerContext';
import './App.css';

import HomePage from './pages/Home';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import PlaylistsPage from './pages/Playlists';
import ListeningRoomsPage from './pages/ListeningRooms';
import RoomDetailPage from './pages/RoomDetail';
import LikedSongsPage from './pages/LikedSongs';
import AdminPage from './pages/Admin';
import ProfilePage from './pages/Profile';
import PlayerBar from './components/PlayerBar';

function ProtectedLayout() {
  const { token } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  return <Outlet />;
}

function PlayerHost() {
  const { token } = useAuth();
  const location = useLocation();
  if (!token) return null;
  if (location.pathname === '/login' || location.pathname === '/register') return null;
  return <PlayerBar />;
}

function AppRoutes() {
  const { token } = useAuth();

  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/playlists" element={<PlaylistsPage />} />
          <Route path="/rooms" element={<ListeningRoomsPage />} />
          <Route path="/room/:id" element={<RoomDetailPage />} />
          <Route path="/liked-songs" element={<LikedSongsPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/dashboard" element={<Navigate to="/liked-songs" replace />} />
          <Route path="/listening-rooms" element={<Navigate to="/rooms" replace />} />
        </Route>

        <Route path="*" element={<Navigate to={token ? '/' : '/login'} replace />} />
      </Routes>
      <PlayerHost />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <PlayerProvider>
          <AppRoutes />
        </PlayerProvider>
      </Router>
    </AuthProvider>
  );
}

export default App;
