const Song = require('../models/Song');
const {
  buildAudioUrl,
  languageToFolder,
  songWithResolvedLanguage,
} = require('../utils/audioFolders');

exports.getAllSongs = async (req, res) => {
  try {
    const { mood, language, search, limit = 50, page = 1 } = req.query;
    
    let filter = {};
    if (mood) filter.mood = mood;
    if (language) filter.language = language;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { artist: { $regex: search, $options: 'i' } },
      ];
    }

    const docs = await Song.find(filter)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .exec();

    const songs = docs.map((d) => songWithResolvedLanguage(d));

    const total = await Song.countDocuments(filter);

    res.json({ songs, total, page, limit });
  } catch (error) {
    console.error('[v0] Get songs error:', error);
    res.status(500).json({ error: 'Failed to fetch songs' });
  }
};

exports.getSongById = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) {
      return res.status(404).json({ error: 'Song not found' });
    }
    res.json(songWithResolvedLanguage(song));
  } catch (error) {
    console.error('[v0] Get song error:', error);
    res.status(500).json({ error: 'Failed to fetch song' });
  }
};

exports.createSong = async (req, res) => {
  try {
    const { title, artist, genre, mood, duration, lyrics, language } = req.body;

    if (!title || !artist || !genre || !duration) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const lang = language || 'English';
    const slugFile = `${title.replace(/\s+/g, '-').toLowerCase()}.mp3`;
    const audioUrl = req.files?.audio
      ? `/uploads/audio/${languageToFolder(lang)}/${req.files.audio[0].filename}`
      : buildAudioUrl(slugFile, lang);

    const coverImage = req.files?.cover
      ? `/uploads/images/${req.files.cover[0].filename}`
      : 'https://via.placeholder.com/300?text=Album+Art';

    const song = new Song({
      title,
      artist,
      genre,
      mood,
      duration,
      lyrics,
      language,
      audioUrl,
      coverImage,
      uploadedBy: req.userId,
    });

    await song.save();
    res.status(201).json(songWithResolvedLanguage(song));
  } catch (error) {
    console.error('[v0] Create song error:', error);
    res.status(500).json({ error: 'Failed to create song' });
  }
};

exports.deleteSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) {
      return res.status(404).json({ error: 'Song not found' });
    }
    res.json({ message: 'Song deleted successfully' });
  } catch (error) {
    console.error('[v0] Delete song error:', error);
    res.status(500).json({ error: 'Failed to delete song' });
  }
};

exports.searchSongs = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Search query required' });
    }

    const docs = await Song.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { artist: { $regex: q, $options: 'i' } },
        { genre: { $regex: q, $options: 'i' } },
      ],
    }).limit(20);

    res.json(docs.map((d) => songWithResolvedLanguage(d)));
  } catch (error) {
    console.error('[v0] Search songs error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
};
