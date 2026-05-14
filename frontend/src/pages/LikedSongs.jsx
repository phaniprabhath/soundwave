import React, { useEffect, useState, useCallback } from 'react';
import { likesAPI } from '../services/api';
import TopNav from '../components/TopNav';
import SongCard from '../components/SongCard';
import Loading from '../components/Loading';
import { usePlayer } from '../context/PlayerContext';

export default function LikedSongsPage() {
  const { playSong, toggleLike, isLiked, refreshLikes } = usePlayer();
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await likesAPI.getAll();
      setSongs(res.data.songs || []);
      await refreshLikes();
    } catch {
      setSongs([]);
    } finally {
      setLoading(false);
    }
  }, [refreshLikes]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="app-page">
      <TopNav />
      <main className="page-pad">
        <h1 className="page-title">Liked Songs</h1>
        <p className="page-lead muted">Songs you have saved with the heart icon.</p>

        {loading ? (
          <Loading text="Loading liked songs..." />
        ) : songs.length === 0 ? (
          <p className="muted">No liked songs yet. Tap the heart on any track.</p>
        ) : (
          <div className="liked-grid">
            {songs.map((song) => (
              <SongCard
                key={song._id}
                song={song}
                onPlay={(s) => playSong(s, songs)}
                liked={isLiked(song._id)}
                onToggleLike={async (s) => {
                  await toggleLike(s._id);
                  load();
                }}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
