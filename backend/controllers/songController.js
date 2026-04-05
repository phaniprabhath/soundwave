const Song = require('../models/Song');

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

    const songs = await Song.find(filter)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .exec();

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
    res.json(song);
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

    // Simulated file URLs - in production, use multer for actual uploads
    const audioUrl = req.files?.audio
      ? `/uploads/audio/${req.files.audio[0].filename}`
      : `/uploads/audio/${title.replace(/\s+/g, '-').toLowerCase()}.mp3`;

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
    res.status(201).json(song);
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

    const songs = await Song.find({
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { artist: { $regex: q, $options: 'i' } },
        { genre: { $regex: q, $options: 'i' } },
      ],
    }).limit(20);

    res.json(songs);
  } catch (error) {
    console.error('[v0] Search songs error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
};
