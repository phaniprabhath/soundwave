import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function TopNav({ showSearch, search, onSearchChange }) {
  const { user, logout } = useAuth();

  return (
    <header className="top-nav">
      <div className="top-nav-inner">
        <NavLink to="/" className="brand">
          SoundWave
        </NavLink>

        {showSearch && (
          <div className="nav-search">
            <input
              type="search"
              placeholder="Search songs, artists..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search"
            />
          </div>
        )}

        <nav className="nav-links" aria-label="Main">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/playlists"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Playlists
          </NavLink>
          <NavLink
            to="/rooms"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Rooms
          </NavLink>
          <NavLink
            to="/liked-songs"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Liked Songs
          </NavLink>
        </nav>

        <div className="nav-user">
          <span className="user-pill">{user?.name || 'Listener'}</span>
          <button type="button" className="btn-logout" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
