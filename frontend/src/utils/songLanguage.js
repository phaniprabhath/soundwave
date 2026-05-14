/**
 * Match backend: language from audio path wins, then song.language.
 * Returns lowercase key for filtering: telugu | hindi | english | ...
 */

export function resolvedLangKey(song) {
  const url = String(song?.audioUrl || '').toLowerCase();
  const fromPath =
    url.match(/\/uploads\/audio\/(telugu|hindi|english)\//)?.[1] ||
    url.match(/\/audio\/(telugu|hindi|english)\//)?.[1];
  if (fromPath) return fromPath;

  const raw = String(song?.language ?? '')
    .trim()
    .toLowerCase();
  if (raw === 'telugu' || raw === 'te') return 'telugu';
  if (raw === 'hindi' || raw === 'hi') return 'hindi';
  if (raw === 'english' || raw === 'en') return 'english';
  if (raw) return raw;
  return 'english';
}
