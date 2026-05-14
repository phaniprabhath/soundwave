import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { playlistsAPI, songsAPI } from '../services/api';
import TopNav from '../components/TopNav';
import PlaylistCard from '../components/PlaylistCard';
import SongCard from '../components/SongCard';
import Loading from '../components/Loading';
import { usePlayer } from '../context/PlayerContext';

const OFFLINE_DEFAULT = 'Offline downloads';

const PlaylistsPage = () => {
  const { playSong, toggleLike, isLiked } = usePlayer();
  const [tab, setTab] = useState('online');
  const [playlists, setPlaylists] = useState([]);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [selected, setSelected] = useState(null);
  const [renameOpen, setRenameOpen] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const [addSongId, setAddSongId] = useState('');

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [plRes, sRes] = await Promise.all([
        playlistsAPI.getAll(),
        songsAPI.getAll({ limit: 500, page: 1 }),
      ]);
      setPlaylists(plRes.data || []);
      setSongs(sRes.data.songs || []);
    } catch (e) {
      console.error(e);
      setPlaylists([]);
      setSongs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const online = useMemo(
    () => playlists.filter((p) => !p.isOffline),
    [playlists]
  );
  const offline = useMemo(
    () => playlists.filter((p) => p.isOffline),
    [playlists]
  );

  const ensureOfflinePlaylist = async () => {
    const existing = playlists.find((p) => p.isOffline);
    if (existing) return existing;
    const res = await playlistsAPI.create({
      name: OFFLINE_DEFAULT,
      description: 'Downloaded for offline listening',
      isPublic: false,
      isOffline: true,
    });
    await loadAll();
    return res.data;
  };

  const handleCreate = async () => {
    if (!newName.trim()) return;
    try {
      await playlistsAPI.create({
        name: newName.trim(),
        description: '',
        isPublic: false,
        isOffline: tab === 'offline',
      });
      setNewName('');
      await loadAll();
    } catch {
      alert('Could not create playlist');
    }
  };

  const handleDelete = async (pl) => {
    if (!window.confirm(`Delete “${pl.name}”?`)) return;
    try {
      await playlistsAPI.delete(pl._id);
      if (selected?._id === pl._id) setSelected(null);
      await loadAll();
    } catch {
      alert('Could not delete playlist');
    }
  };

  const openRename = (pl) => {
    setRenameOpen(pl);
    setRenameValue(pl.name);
  };

  const submitRename = async () => {
    if (!renameOpen || !renameValue.trim()) return;
    try {
      await playlistsAPI.update(renameOpen._id, { name: renameValue.trim() });
      setRenameOpen(null);
      await loadAll();
    } catch {
      alert('Could not rename playlist');
    }
  };

  const openPlaylist = async (pl) => {
    try {
      const res = await playlistsAPI.getById(pl._id);
      setSelected(res.data);
    } catch {
      setSelected(pl);
    }
  };

  const handleAddSong = async () => {
    if (!selected || !addSongId) return;
    try {
      const res = await playlistsAPI.addSong(selected._id, addSongId);
      setSelected(res.data);
      setAddSongId('');
      await loadAll();
    } catch {
      alert('Could not add song');
    }
  };

  const handleRemoveSong = async (songId) => {
    if (!selected) return;
    try {
      const res = await playlistsAPI.removeSong(selected._id, songId);
      setSelected(res.data);
      await loadAll();
    } catch {
      alert('Could not remove song');
    }
  };

  const handleDownloadSong = async (song) => {
    try {
      const pl = await ensureOfflinePlaylist();
      await playlistsAPI.addSong(pl._id, song._id);
      await loadAll();
    } catch {
      alert('Could not save offline');
    }
  };

  const list = tab === 'offline' ? offline : online;

  const songsNotInPlaylist = useMemo(() => {
    if (!selected?.songs) return songs;
    const ids = new Set(selected.songs.map((s) => s._id || s));
    return songs.filter((s) => !ids.has(s._id));
  }, [selected, songs]);

  return (
    <div className="app-page">
      <TopNav />

      <main className="page-pad playlists-page">
        <h1 className="page-title">Your Library</h1>

        <div className="tabs">
          <button
            type="button"
            className={tab === 'online' ? 'tab active' : 'tab'}
            onClick={() => setTab('online')}
          >
            Online playlists
          </button>
          <button
            type="button"
            className={tab === 'offline' ? 'tab active' : 'tab'}
            onClick={() => setTab('offline')}
          >
            Offline playlists
          </button>
        </div>

        <p className="page-lead muted">
          {tab === 'online'
            ? 'Playlists from streaming — liked songs, custom mixes, and more.'
            : 'Tracks saved for offline listening (stored in your account).'}
        </p>

        <div className="playlist-toolbar">
          <input
            className="input-dark"
            placeholder="New playlist name..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
          />
          <button type="button" className="btn-primary" onClick={handleCreate}>
            Create playlist
          </button>
        </div>

        {tab === 'offline' && (
          <section className="offline-shelf">
            <h2 className="section-label">Add tracks offline</h2>
            <div className="section-row-scroll">
              {songs.slice(0, 24).map((song) => (
                <SongCard
                  key={song._id}
                  song={song}
                  showLike
                  liked={isLiked(song._id)}
                  onToggleLike={(s) => toggleLike(s._id)}
                  showDownload
                  onDownload={handleDownloadSong}
                  onPlay={(s) => playSong(s, songs)}
                />
              ))}
            </div>
          </section>
        )}

        {loading ? (
          <Loading text="Loading playlists..." />
        ) : list.length === 0 ? (
          <p className="muted">No playlists in this tab yet.</p>
        ) : (
          <div className="playlist-grid">
            {list.map((pl) => (
              <PlaylistCard
                key={pl._id}
                playlist={pl}
                onOpen={openPlaylist}
                onRename={openRename}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {selected && (
          <div
            className="modal-overlay"
            role="presentation"
            onClick={() => setSelected(null)}
          >
            <div
              className="modal modal-lg"
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-head">
                <h2>{selected.name}</h2>
                <button type="button" className="icon-close" onClick={() => setSelected(null)}>
                  ×
                </button>
              </div>

              <div className="modal-add-row">
                <select
                  className="input-dark"
                  value={addSongId}
                  onChange={(e) => setAddSongId(e.target.value)}
                >
                  <option value="">Add a song…</option>
                  {songsNotInPlaylist.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.title} — {s.artist}
                    </option>
                  ))}
                </select>
                <button type="button" className="btn-primary" onClick={handleAddSong}>
                  Add
                </button>
              </div>

              <ul className="pl-detail-list">
                {!selected.songs?.length && <li className="muted">No songs yet.</li>}
                {selected.songs?.map((song) => (
                  <li key={song._id} className="pl-detail-item">
                    <button
                      type="button"
                      className="pl-play"
                      onClick={() => playSong(song, selected.songs)}
                    >
                      {song.title}
                    </button>
                    <span className="muted">{song.artist}</span>
                    <button
                      type="button"
                      className="btn-ghost sm danger"
                      onClick={() => handleRemoveSong(song._id)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {renameOpen && (
          <div className="modal-overlay" role="presentation" onClick={() => setRenameOpen(null)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h3>Rename playlist</h3>
              <input
                className="input-dark"
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
              />
              <div className="modal-actions">
                <button type="button" className="btn-ghost" onClick={() => setRenameOpen(null)}>
                  Cancel
                </button>
                <button type="button" className="btn-primary" onClick={submitRename}>
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PlaylistsPage;
