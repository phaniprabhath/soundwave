const ListeningHistory = require('../models/ListeningHistory');

exports.addToHistory = async (req, res) => {
  try {
    const { songId, duration } = req.body;

    if (!songId) {
      return res.status(400).json({ error: 'Song ID required' });
    }

    const history = new ListeningHistory({
      userId: req.userId,
      songId,
      duration: duration || 0,
      playedAt: new Date(),
    });

    await history.save();
    res.status(201).json(history);
  } catch (error) {
    console.error('[v0] Add to history error:', error);
    res.status(500).json({ error: 'Failed to record history' });
  }
};

exports.getUserHistory = async (req, res) => {
  try {
    const { limit = 50, page = 1 } = req.query;

    const history = await ListeningHistory.find({ userId: req.userId })
      .populate('songId')
      .sort({ playedAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .exec();

    const total = await ListeningHistory.countDocuments({ userId: req.userId });

    res.json({ history, total, page, limit });
  } catch (error) {
    console.error('[v0] Get history error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const userId = req.userId;

    const totalListens = await ListeningHistory.countDocuments({ userId });
    
    const topSongs = await ListeningHistory.aggregate([
      { $match: { userId: require('mongoose').Types.ObjectId(userId) } },
      { $group: { _id: '$songId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $lookup: { from: 'songs', localField: '_id', foreignField: '_id', as: 'song' } },
    ]);

    res.json({ totalListens, topSongs });
  } catch (error) {
    console.error('[v0] Get stats error:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};
