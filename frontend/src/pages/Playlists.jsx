import React, { useState, useEffect } from 'react';
import { playlistsAPI } from '../services/api';
import Loading from '../components/Loading';
import '../styles/Playlists.css';

const PlaylistsPage = () => {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const fetchPlaylists = async () => {
    setLoading(true);
    try {
      const response = await playlistsAPI.getAll();
      setPlaylists(response.data || []);
    } catch (error) {
      console.error('[v0] Fetch playlists error:', error);
      setPlaylists([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) return;

    try {
      const response = await playlistsAPI.create({
        name: newPlaylistName,
        description: 'My playlist',
        isPublic: false,
      });
      setPlaylists([...playlists, response.data]);
      setNewPlaylistName('');
    } catch (error) {
      console.error('[v0] Create playlist error:', error);
      alert('Failed to create playlist');
    }
  };

  const handleDeletePlaylist = async (id) => {
    if (!window.confirm('Delete this playlist?')) return;

    try {
      await playlistsAPI.delete(id);
      setPlaylists(playlists.filter(p => p._id !== id));
      if (selectedPlaylist?._id === id) setSelectedPlaylist(null);
    } catch (error) {
      console.error('[v0] Delete playlist error:', error);
      alert('Failed to delete playlist');
    }
  };

  return (
    <div className="page-container">
      <div className="back-nav">
        <a href="/">Home</a>
      </div>

      <main className="main-content">
        <h1>My Playlists</h1>

        <div className="create-playlist">
          <input
            type="text"
            value={newPlaylistName}
            onChange={(e) => setNewPlaylistName(e.target.value)}
            placeholder="New playlist name..."
            onKeyPress={(e) => e.key === 'Enter' && handleCreatePlaylist()}
          />
          <button onClick={handleCreatePlaylist}>Create Playlist</button>
        </div>

        {loading ? (
          <Loading text="Loading playlists..." />
        ) : playlists.length === 0 ? (
          <div className="empty">No playlists yet. Create one!</div>
        ) : (
          <div className="playlists-grid">
            {playlists.map(playlist => (
              <div key={playlist._id} className="playlist-card">
                <div className="playlist-header">
                  <h3>{playlist.name}</h3>
                  <button
                    className="delete-btn"
                    onClick={() => handleDeletePlaylist(playlist._id)}
                  >
                    Delete
                  </button>
                </div>
                <p>{playlist.songs?.length || 0} songs</p>
                <button
                  className="view-btn"
                  onClick={() => setSelectedPlaylist(playlist)}
                >
                  View
                </button>
              </div>
            ))}
          </div>
        )}

        {selectedPlaylist && (
          <div className="modal-overlay" onClick={() => setSelectedPlaylist(null)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>{selectedPlaylist.name}</h2>
              <button className="close-btn" onClick={() => setSelectedPlaylist(null)}>×</button>
              
              {selectedPlaylist.songs?.length === 0 ? (
                <p>No songs in this playlist</p>
              ) : (
                <ul className="songs-list">
                  {selectedPlaylist.songs?.map((song, idx) => (
                    <li key={idx}>
                      <span>{song.title}</span>
                      <span>{song.artist}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PlaylistsPage;
