const LikedSong = require('../models/LikedSong');
const Song = require('../models/Song');

exports.getLikedSongs = async (req, res) => {
  try {
    const likes = await LikedSong.find({ userId: req.userId })
      .populate('songId')
      .exec();
    const songs = likes.map((l) => l.songId).filter(Boolean);
    const songIds = songs.map((s) => s._id.toString());
    res.json({ songs, songIds });
  } catch (error) {
    console.error('[likes] Get liked songs error:', error);
    res.status(500).json({ error: 'Failed to fetch liked songs' });
  }
};

exports.toggleLike = async (req, res) => {
  try {
    const { songId } = req.body;
    if (!songId) {
      return res.status(400).json({ error: 'songId required' });
    }

    const song = await Song.findById(songId);
    if (!song) {
      return res.status(404).json({ error: 'Song not found' });
    }

    const existing = await LikedSong.findOne({
      userId: req.userId,
      songId,
    });

    if (existing) {
      await existing.deleteOne();
      return res.json({ liked: false });
    }

    await LikedSong.create({ userId: req.userId, songId });
    return res.json({ liked: true });
  } catch (error) {
    console.error('[likes] Toggle like error:', error);
    res.status(500).json({ error: 'Failed to toggle like' });
  }
};
