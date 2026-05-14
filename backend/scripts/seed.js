const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const Song = require('../models/Song');
const { buildAudioUrl } = require('../utils/audioFolders');

mongoose.connect('mongodb://127.0.0.1:27017/music-app');

const audioRoot = path.join(__dirname, '../uploads/audio');

/** @type {{ dir: string, language: string }[]} */
const LANG_FOLDERS = [
  { dir: 'telugu', language: 'Telugu' },
  { dir: 'hindi', language: 'Hindi' },
  { dir: 'english', language: 'English' },
];

async function fetchSongData(songName) {
  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(songName)}&limit=1`;
    const res = await axios.get(url);
    if (res.data.results.length > 0) {
      const track = res.data.results[0];
      return {
        artist: track.artistName,
        cover: track.artworkUrl100.replace('100x100', '600x600'),
      };
    }
  } catch {
    /* ignore */
  }
  return { artist: 'Unknown Artist', cover: null };
}

function collectTracksFromDisk() {
  const tracks = [];

  for (const { dir, language } of LANG_FOLDERS) {
    const folderPath = path.join(audioRoot, dir);
    if (!fs.existsSync(folderPath)) {
      console.warn(`[seed] Missing folder (skipped): ${folderPath}`);
      continue;
    }
    const files = fs
      .readdirSync(folderPath)
      .filter((f) => /\.(mp3|m4a|wav)$/i.test(f));
    for (const file of files) {
      const title = file.replace(/\.(mp3|m4a|wav)$/i, '');
      tracks.push({
        title,
        language,
        audioUrl: buildAudioUrl(file, language),
        filePath: path.join(folderPath, file),
      });
    }
  }

  // Optional: legacy flat files directly under uploads/audio/
  if (fs.existsSync(audioRoot)) {
    const rootFiles = fs
      .readdirSync(audioRoot, { withFileTypes: true })
      .filter((d) => d.isFile() && /\.(mp3|m4a|wav)$/i.test(d.name));
    for (const d of rootFiles) {
      const title = d.name.replace(/\.(mp3|m4a|wav)$/i, '');
      tracks.push({
        title,
        language: 'English',
        audioUrl: `/uploads/audio/${d.name}`,
        filePath: path.join(audioRoot, d.name),
      });
    }
  }

  return tracks;
}

async function seedSongs() {
  const tracks = collectTracksFromDisk();
  if (tracks.length === 0) {
    console.error(
      '[seed] No audio files found. Add .mp3 files under uploads/audio/telugu, hindi, and/or english.'
    );
    process.exit(1);
  }

  await Song.deleteMany({});

  const songs = [];
  for (const track of tracks) {
    const data = await fetchSongData(track.title);
    songs.push({
      title: track.title,
      artist: data.artist,
      genre: track.language === 'Hindi' ? 'Bollywood' : 'Pop',
      mood: 'Happy',
      duration: 200,
      lyrics: '',
      language: track.language,
      audioUrl: track.audioUrl,
      coverImage: data.cover || 'https://via.placeholder.com/300?text=Album+Art',
    });
    console.log('added:', track.language, track.title, '->', track.audioUrl);
  }

  await Song.insertMany(songs);
  console.log(`done — ${songs.length} songs`);
  process.exit(0);
}

seedSongs().catch((err) => {
  console.error(err);
  process.exit(1);
});
