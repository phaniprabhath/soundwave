const API_ORIGIN =
  (typeof process !== 'undefined' &&
    process.env.REACT_APP_API_ORIGIN?.replace(/\/api\/?$/, '')) ||
  'http://localhost:5000';

export function resolveCoverUrl(song) {
  if (!song?.coverImage) {
    return 'https://via.placeholder.com/300x300?text=Music';
  }
  const c = song.coverImage;
  if (typeof c === 'string' && c.startsWith('http')) return c;
  return `${API_ORIGIN}${c}`;
}

export function resolveAudioUrl(song) {
  if (!song?.audioUrl) return '';
  const u = song.audioUrl;
  if (typeof u === 'string' && u.startsWith('http')) return u;
  return `${API_ORIGIN}${u}`;
}
