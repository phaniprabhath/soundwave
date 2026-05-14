import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Play } from 'lucide-react';
import { songsAPI, clearSongsCache } from '../services/api';
import { resolvedLangKey } from '../utils/songLanguage';
import { usePlayer } from '../context/PlayerContext';
import TopNav from '../components/TopNav';
import SectionRow from '../components/SectionRow';
import SongCard from '../components/SongCard';
import Loading from '../components/Loading';

function normMood(m) {
  return String(m || '').toLowerCase();
}

const HomePage = () => {
  const { playSong, toggleLike, isLiked } = usePlayer();
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchSongs = useCallback(async () => {
    setLoading(true);
    try {
      clearSongsCache();
      const res = await songsAPI.getAll({ limit: 500, page: 1 });
      setSongs(res.data.songs || []);
    } catch {
      setSongs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSongs();
  }, [fetchSongs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return null;
    return songs.filter(
      (s) =>
        (s.title || '').toLowerCase().includes(q) ||
        (s.artist || '').toLowerCase().includes(q)
    );
  }, [search, songs]);

  const trending = useMemo(() => songs.slice(0, 12), [songs]);
  const recommended = useMemo(() => {
    if (songs.length <= 12) return songs;
    return songs.slice(12, 24);
  }, [songs]);

  const teluguHits = useMemo(
    () => songs.filter((s) => resolvedLangKey(s) === 'telugu').slice(0, 12),
    [songs]
  );
  const hindiHits = useMemo(
    () => songs.filter((s) => resolvedLangKey(s) === 'hindi').slice(0, 12),
    [songs]
  );
  const englishHits = useMemo(
    () => songs.filter((s) => resolvedLangKey(s) === 'english').slice(0, 12),
    [songs]
  );

  const workout = useMemo(
    () =>
      songs
        .filter(
          (s) =>
            /workout|gym|energy/i.test(s.genre || '') ||
            /workout|gym/i.test(s.title || '')
        )
        .slice(0, 12),
    [songs]
  );

  const focus = useMemo(
    () => songs.filter((s) => normMood(s.mood) === 'focus').slice(0, 12),
    [songs]
  );
  const romantic = useMemo(
    () => songs.filter((s) => normMood(s.mood) === 'romantic').slice(0, 12),
    [songs]
  );
  const party = useMemo(
    () => songs.filter((s) => normMood(s.mood) === 'party').slice(0, 12),
    [songs]
  );
  const sad = useMemo(
    () => songs.filter((s) => normMood(s.mood) === 'sad').slice(0, 12),
    [songs]
  );

  const hero = trending[0] || songs[0];

  const renderRow = (title, list, key) =>
    list.length > 0 ? (
      <SectionRow key={key} title={title}>
        {list.map((song) => (
          <SongCard
            key={song._id}
            song={song}
            onPlay={(s) => playSong(s, list)}
            liked={isLiked(song._id)}
            onToggleLike={(s) => toggleLike(s._id)}
          />
        ))}
      </SectionRow>
    ) : null;

  return (
    <div className="app-page">
      <TopNav showSearch search={search} onSearchChange={setSearch} />

      {loading ? (
        <div className="page-pad">
          <Loading text="Loading your library..." />
        </div>
      ) : (
        <main className="home-main">
          {hero && (
            <section className="hero-banner">
              <div className="hero-gradient" />
              <div className="hero-inner">
                <div className="hero-copy">
                  <p className="hero-kicker">Featured</p>
                  <h1 className="hero-title">{hero.title}</h1>
                  <p className="hero-artist">{hero.artist}</p>
                  <button
                    type="button"
                    className="btn-hero-play"
                    onClick={() => playSong(hero, trending.length ? trending : songs)}
                  >
                    <Play size={22} fill="currentColor" />
                    Play
                  </button>
                </div>
              </div>
            </section>
          )}

          {filtered && (
            <section className="page-pad">
              <h2 className="page-section-title">Search results</h2>
              <div className="section-row-scroll search-results">
                {filtered.map((song) => (
                  <SongCard
                    key={song._id}
                    song={song}
                    onPlay={(s) => playSong(s, filtered)}
                    liked={isLiked(song._id)}
                    onToggleLike={(s) => toggleLike(s._id)}
                  />
                ))}
              </div>
              {filtered.length === 0 && (
                <p className="muted">No songs match your search.</p>
              )}
            </section>
          )}

          {!search.trim() && (
            <div className="home-sections">
              {renderRow('Trending Now', trending, 'trend')}
              {renderRow('Recommended for You', recommended, 'rec')}
              {renderRow('Telugu Hits', teluguHits, 'te')}
              {renderRow('Hindi Hits', hindiHits, 'hi')}
              {renderRow('English Hits', englishHits, 'en')}
              {renderRow('Workout', workout, 'wo')}
              {renderRow('Focus', focus, 'fo')}
              {renderRow('Romantic', romantic, 'ro')}
              {renderRow('Party', party, 'pa')}
              {renderRow('Sad', sad, 'sa')}
            </div>
          )}
        </main>
      )}
    </div>
  );
};

export default HomePage;
