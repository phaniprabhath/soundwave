/**
 * Fixes songs that still use flat paths like /uploads/audio/song.mp3
 * after moving files into uploads/audio/{telugu,hindi,english}/.
 *
 * Run: node scripts/migrate-audio-paths.js
 */

const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Song = require('../models/Song');
const { FOLDER_TO_LANGUAGE, languageFromAudioUrl } = require('../utils/audioFolders');

const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/music-app';
const audioRoot = path.join(__dirname, '../uploads/audio');
const SUBFOLDERS = Object.keys(FOLDER_TO_LANGUAGE);

async function run() {
  await mongoose.connect(MONGO);
  const songs = await Song.find({});
  let updated = 0;

  for (const song of songs) {
    const url = song.audioUrl;
    if (!url || typeof url !== 'string') continue;

    const rel = url.replace(/^\/uploads\/audio\/?/i, '');
    if (!rel || rel.includes('/')) {
      const lang = languageFromAudioUrl(url);
      if (lang && song.language !== lang) {
        song.language = lang;
        await song.save();
        updated += 1;
      }
      continue;
    }

    const basename = path.basename(rel);
    let found = false;
    for (const sub of SUBFOLDERS) {
      const fp = path.join(audioRoot, sub, basename);
      if (fs.existsSync(fp)) {
        song.audioUrl = `/uploads/audio/${sub}/${basename}`;
        song.language = FOLDER_TO_LANGUAGE[sub];
        await song.save();
        console.log('Updated path:', song.title, '->', song.audioUrl, `(${song.language})`);
        updated += 1;
        found = true;
        break;
      }
    }
    if (!found) {
      console.warn('Not found on disk (skipped):', basename, '|', song.title);
    }
  }

  console.log(`Migration finished. ${updated} document(s) updated.`);
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
