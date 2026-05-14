import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { songsAPI, clearSongsCache } from '../services/api';
import '../styles/Admin.css';

const AdminPage = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    genre: '',
    mood: 'Happy',
    duration: 0,
  });

  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    setLoading(true);
    try {
      const response = await songsAPI.getAll({ limit: 100 });
      setSongs(response.data.songs || []);
    } catch (error) {
      console.error('[v0] Fetch songs error:', error);
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSong = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.artist || !formData.genre) {
      alert('Please fill all required fields');
      return;
    }

    try {
      await songsAPI.create(formData);
      clearSongsCache();
      setFormData({
        title: '',
        artist: '',
        genre: '',
        mood: 'Happy',
        duration: 0,
      });
      fetchSongs();
    } catch (error) {
      console.error('[v0] Add song error:', error);
      alert('Failed to add song');
    }
  };

  const handleDeleteSong = async (id) => {
    if (!window.confirm('Delete this song?')) return;

    try {
      await songsAPI.delete(id);
      clearSongsCache();
      setSongs(songs.filter(s => s._id !== id));
    } catch (error) {
      console.error('[v0] Delete song error:', error);
      alert('Failed to delete song');
    }
  };

  return (
    <div className="page-container">
      <div className="back-nav">
        <Link to="/">Home</Link>
      </div>

      <main className="main-content">
        <h1>Admin Panel</h1>

        <div className="admin-section">
          <h2>Upload New Song</h2>
          <form onSubmit={handleAddSong} className="upload-form">
            <div className="form-row">
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Song title"
                  required
                />
              </div>
              <div className="form-group">
                <label>Artist *</label>
                <input
                  type="text"
                  value={formData.artist}
                  onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                  placeholder="Artist name"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Genre *</label>
                <input
                  type="text"
                  value={formData.genre}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                  placeholder="Genre"
                  required
                />
              </div>
              <div className="form-group">
                <label>Mood</label>
                <select
                  value={formData.mood}
                  onChange={(e) => setFormData({ ...formData, mood: e.target.value })}
                >
                  <option>Happy</option>
                  <option>Sad</option>
                  <option>Focus</option>
                  <option>Party</option>
                  <option>Romantic</option>
                </select>
              </div>
              <div className="form-group">
                <label>Duration (seconds)</label>
                <input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                  placeholder="180"
                />
              </div>
            </div>

            <button type="submit" className="submit-btn">Add Song</button>
          </form>
        </div>

        <div className="admin-section">
          <h2>Songs Library</h2>
          {loading ? (
            <div className="loading">Loading songs...</div>
          ) : songs.length === 0 ? (
            <div className="empty">No songs in library</div>
          ) : (
            <div className="songs-table">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Artist</th>
                    <th>Genre</th>
                    <th>Mood</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {songs.map(song => (
                    <tr key={song._id}>
                      <td>{song.title}</td>
                      <td>{song.artist}</td>
                      <td>{song.genre}</td>
                      <td>{song.mood}</td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDeleteSong(song._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminPage;
