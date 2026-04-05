const mongoose = require('mongoose');

const listeningHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    songId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Song',
      required: true,
    },
    playedAt: {
      type: Date,
      default: Date.now,
    },
    duration: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Index for faster queries
listeningHistorySchema.index({ userId: 1, playedAt: -1 });

module.exports = mongoose.model('ListeningHistory', listeningHistorySchema);
