/**
 * Audio files live under uploads/audio/{telugu|hindi|english}/filename.mp3
 * Song.language (Mongo enum) maps to these folder names.
 */

const LANGUAGE_TO_FOLDER = {
  Telugu: 'telugu',
  Hindi: 'hindi',
  English: 'english',
  Tamil: 'english',
  Kannada: 'english',
  Malayalam: 'english',
  Korean: 'english',
};

const FOLDER_TO_LANGUAGE = {
  telugu: 'Telugu',
  hindi: 'Hindi',
  english: 'English',
};

function languageToFolder(language) {
  if (!language) return 'english';
  return LANGUAGE_TO_FOLDER[language] || 'english';
}

/** @param {string} filename - basename only, e.g. "song.mp3" */
function buildAudioUrl(filename, language) {
  const base = String(filename).replace(/^\/+/, '').split('/').pop();
  const folder = languageToFolder(language);
  return `/uploads/audio/${folder}/${base}`;
}

/** Infer Song.language from telugu|hindi|english folder segment in URL */
function languageFromAudioUrl(audioUrl) {
  if (!audioUrl || typeof audioUrl !== 'string') return null;
  const lower = audioUrl.toLowerCase();
  const m =
    lower.match(/\/uploads\/audio\/(telugu|hindi|english)\//) ||
    lower.match(/\/audio\/(telugu|hindi|english)\//);
  if (!m) return null;
  const key = m[1].toLowerCase();
  return FOLDER_TO_LANGUAGE[key] || null;
}

/**
 * Prefer folder in audioUrl (source of truth on disk); else DB field.
 * Returns enum: English | Telugu | Hindi | ...
 */
function resolveSongLanguage(song) {
  const fromPath = languageFromAudioUrl(song.audioUrl);
  if (fromPath) return fromPath;
  return song.language || 'English';
}

/** Plain object for JSON with language corrected for clients */
function songWithResolvedLanguage(doc) {
  const o = doc.toObject ? doc.toObject() : { ...doc };
  o.language = resolveSongLanguage(o);
  return o;
}

module.exports = {
  LANGUAGE_TO_FOLDER,
  FOLDER_TO_LANGUAGE,
  languageToFolder,
  buildAudioUrl,
  languageFromAudioUrl,
  resolveSongLanguage,
  songWithResolvedLanguage,
};
