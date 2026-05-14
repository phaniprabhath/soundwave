import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { useAuth } from './AuthContext';
import { likesAPI } from '../services/api';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const { token } = useAuth();
  const [currentSong, setCurrentSong] = useState(null);
  const [queue, setQueue] = useState([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [likedIds, setLikedIds] = useState({});
  const [seekRequest, setSeekRequest] = useState(null);
  const queueRef = useRef(queue);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  const fetchLikes = useCallback(async () => {
    try {
      if (!localStorage.getItem('token')) {
        setLikedIds({});
        return;
      }
      const res = await likesAPI.getAll();
      const next = {};
      (res.data.songIds || []).forEach((id) => {
        next[id] = true;
      });
      setLikedIds(next);
    } catch {
      setLikedIds({});
    }
  }, []);

  useEffect(() => {
    if (token) fetchLikes();
    else setLikedIds({});
  }, [token, fetchLikes]);

  const playSong = useCallback((song, newQueue = null) => {
    if (!song) return;
    if (Array.isArray(newQueue) && newQueue.length > 0) {
      const idx = newQueue.findIndex((s) => s._id === song._id);
      setQueue(newQueue);
      const i = idx >= 0 ? idx : 0;
      setQueueIndex(i);
      setCurrentSong(newQueue[i] || song);
    } else {
      setQueue([song]);
      setQueueIndex(0);
      setCurrentSong(song);
    }
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((p) => !p);
  }, []);

  const playNext = useCallback(() => {
    const q = queueRef.current;
    if (!q.length) return;
    setQueueIndex((i) => {
      const ni = (i + 1) % q.length;
      setCurrentSong(q[ni]);
      setIsPlaying(true);
      return ni;
    });
  }, []);

  const playPrev = useCallback(() => {
    const q = queueRef.current;
    if (!q.length) return;
    setQueueIndex((i) => {
      const pi = (i - 1 + q.length) % q.length;
      setCurrentSong(q[pi]);
      setIsPlaying(true);
      return pi;
    });
  }, []);

  const setVolume = useCallback((v) => {
    setVolumeState(Math.min(1, Math.max(0, v)));
  }, []);

  const seekTo = useCallback((t) => {
    if (typeof t !== 'number' || Number.isNaN(t)) return;
    setSeekRequest({ t, at: Date.now() });
  }, []);

  const setPlaying = useCallback((v) => {
    setIsPlaying(!!v);
  }, []);

  const toggleLike = useCallback(async (songId) => {
    try {
      const res = await likesAPI.toggle(songId);
      const liked = res.data.liked;
      setLikedIds((prev) => {
        const n = { ...prev };
        if (liked) n[songId] = true;
        else delete n[songId];
        return n;
      });
      return liked;
    } catch (e) {
      console.error(e);
      return null;
    }
  }, []);

  const isLiked = useCallback((id) => !!likedIds[id], [likedIds]);

  const clearSeekRequest = useCallback(() => setSeekRequest(null), []);

  const value = useMemo(
    () => ({
      currentSong,
      queue,
      queueIndex,
      isPlaying,
      volume,
      currentTime,
      duration,
      likedIds,
      seekRequest,
      playSong,
      togglePlay,
      playNext,
      playPrev,
      setVolume,
      setCurrentTime,
      setDuration,
      seekTo,
      clearSeekRequest,
      setPlaying,
      toggleLike,
      isLiked,
      refreshLikes: fetchLikes,
    }),
    [
      currentSong,
      queue,
      queueIndex,
      isPlaying,
      volume,
      currentTime,
      duration,
      likedIds,
      seekRequest,
      playSong,
      togglePlay,
      playNext,
      playPrev,
      setVolume,
      seekTo,
      clearSeekRequest,
      setPlaying,
      toggleLike,
      isLiked,
      fetchLikes,
    ]
  );

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
}
