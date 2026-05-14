import React from 'react';
import { Play, Heart, Download } from 'lucide-react';
import { resolveCoverUrl } from '../utils/media';

export default function SongCard({
  song,
  onPlay,
  showLike = true,
  liked = false,
  onToggleLike,
  showDownload = false,
  onDownload,
}) {
  return (
    <div className="song-card-square">
      <div className="song-card-cover-wrap">
        <img
          className="song-card-cover"
          src={resolveCoverUrl(song)}
          alt=""
          loading="lazy"
        />
        <div className="song-card-overlay">
          <button
            type="button"
            className="song-card-play"
            onClick={(e) => {
              e.stopPropagation();
              onPlay?.(song);
            }}
            aria-label={`Play ${song.title}`}
          >
            <Play size={28} fill="currentColor" />
          </button>
        </div>
        {showLike && (
          <button
            type="button"
            className={`song-card-heart ${liked ? 'on' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleLike?.(song);
            }}
            aria-label="Like"
          >
            <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
          </button>
        )}
        {showDownload && (
          <button
            type="button"
            className="song-card-dl"
            onClick={(e) => {
              e.stopPropagation();
              onDownload?.(song);
            }}
            title="Save offline"
          >
            <Download size={16} />
          </button>
        )}
      </div>
      <div className="song-card-info">
        <div className="song-card-title" title={song.title}>
          {song.title}
        </div>
        <div className="song-card-artist" title={song.artist}>
          {song.artist}
        </div>
      </div>
    </div>
  );
}
