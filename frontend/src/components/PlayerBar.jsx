import React, { useRef, useEffect } from 'react';
import { SkipBack, SkipForward, Play, Pause, Heart } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { resolveAudioUrl, resolveCoverUrl } from '../utils/media';

function formatTime(sec) {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function PlayerBar() {
  const audioRef = useRef(null);
  const {
    currentSong,
    isPlaying,
    volume,
    currentTime,
    duration,
    togglePlay,
    playNext,
    playPrev,
    setVolume,
    setCurrentTime,
    setDuration,
    seekTo,
    seekRequest,
    clearSeekRequest,
    toggleLike,
    isLiked,
  } = usePlayer();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;
    const url = resolveAudioUrl(currentSong);
    if (audio.src !== url) {
      audio.src = url;
      audio.load();
    }
  }, [currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;
    if (isPlaying) {
      const p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !seekRequest) return;
    audio.currentTime = seekRequest.t;
    clearSeekRequest();
  }, [seekRequest, clearSeekRequest]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => setDuration(audio.duration || 0);
    const onEnd = () => playNext();
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('ended', onEnd);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('ended', onEnd);
    };
  }, [setCurrentTime, setDuration, playNext]);

  useEffect(() => {
    if (currentSong) document.body.classList.add('has-player');
    else document.body.classList.remove('has-player');
    return () => document.body.classList.remove('has-player');
  }, [currentSong]);

  if (!currentSong) return null;

  const liked = isLiked(currentSong._id);

  return (
    <div className="player-bar">
      <audio ref={audioRef} preload="metadata" />
      <div className="player-bar-inner">
        <div className="player-track">
          <img
            className="player-cover"
            src={resolveCoverUrl(currentSong)}
            alt=""
            loading="lazy"
          />
          <div className="player-meta">
            <div className="player-title">{currentSong.title}</div>
            <div className="player-artist">{currentSong.artist}</div>
          </div>
          <button
            type="button"
            className={`player-like ${liked ? 'on' : ''}`}
            aria-label={liked ? 'Unlike' : 'Like'}
            onClick={() => toggleLike(currentSong._id)}
          >
            <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="player-controls">
          <button type="button" className="player-icon-btn" onClick={playPrev} aria-label="Previous">
            <SkipBack size={22} />
          </button>
          <button
            type="button"
            className="player-play-btn"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={26} /> : <Play size={26} />}
          </button>
          <button type="button" className="player-icon-btn" onClick={playNext} aria-label="Next">
            <SkipForward size={22} />
          </button>
        </div>

        <div className="player-progress-wrap">
          <span className="player-time">{formatTime(currentTime)}</span>
          <input
            type="range"
            className="player-progress"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={(e) => {
              const t = parseFloat(e.target.value);
              seekTo(t);
            }}
            aria-label="Seek"
          />
          <span className="player-time">{formatTime(duration)}</span>
        </div>

        <div className="player-volume">
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            aria-label="Volume"
          />
        </div>
      </div>
    </div>
  );
}
