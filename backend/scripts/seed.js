const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const axios = require("axios");

mongoose.connect("mongodb://127.0.0.1:27017/music-app");

const Song = mongoose.model(
  "Song",
  new mongoose.Schema({
    title: String,
    artist: String,
    genre: String,
    mood: String,
    audioUrl: String,
    coverImage: String
  })
);

const audioFolder = path.join(__dirname, "../uploads/audio");

async function fetchSongData(songName) {

  try {

    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(songName)}&limit=1`;

    const res = await axios.get(url);

    if (res.data.results.length > 0) {

      const track = res.data.results[0];

      return {

        artist: track.artistName,

        cover: track.artworkUrl100.replace("100x100", "600x600")

      };

    }

  } catch {}

  return {

    artist: "Unknown Artist",

    cover: null

  };

}

async function seedSongs() {

  const files = fs.readdirSync(audioFolder)
    .filter(f => f.endsWith(".mp3"));

  await Song.deleteMany({});

  const songs = [];

  for (const file of files) {

    const title = file.replace(".mp3", "");

    const data = await fetchSongData(title);

    songs.push({

      title,

      artist: data.artist,

      genre: "Bollywood",

      mood: "romantic",

      audioUrl: `/uploads/audio/${file}`,

      coverImage: data.cover

    });

    console.log("added:", title);

  }

  await Song.insertMany(songs);

  console.log("done");

  process.exit();

}

seedSongs();