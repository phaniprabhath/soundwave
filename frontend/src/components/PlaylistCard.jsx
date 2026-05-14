import React from 'react';
import { resolveCoverUrl } from '../utils/media';

export default function PlaylistCard({
  playlist,
  onOpen,
  onRename,
  onDelete,
}) {
  const first = playlist.songs?.[0];
  const cover =
    playlist.coverImage && String(playlist.coverImage).startsWith('http')
      ? playlist.coverImage
      : first
        ? resolveCoverUrl(first)
        : 'https://via.placeholder.com/300x300?text=Playlist';

  const count = playlist.songs?.length ?? 0;

  return (
    <article className="playlist-card-square">
      <button
        type="button"
        className="playlist-card-open"
        onClick={() => onOpen?.(playlist)}
      >
        <div className="playlist-card-cover-wrap">
          <img src={cover} alt="" className="playlist-card-cover" loading="lazy" />
        </div>
        <div className="playlist-card-body">
          <h3 className="playlist-card-title">{playlist.name}</h3>
          <p className="playlist-card-count">
            {count} {count === 1 ? 'song' : 'songs'}
          </p>
        </div>
      </button>
      <div className="playlist-card-actions">
        <button type="button" className="btn-ghost sm" onClick={() => onRename?.(playlist)}>
          Rename
        </button>
        <button type="button" className="btn-ghost sm danger" onClick={() => onDelete?.(playlist)}>
          Delete
        </button>
      </div>
    </article>
  );
}
