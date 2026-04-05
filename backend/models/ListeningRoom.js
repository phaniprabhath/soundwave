const mongoose = require('mongoose');

const listeningRoomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    hostId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    users: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    currentSong: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Song',
    },
    isPlaying: {
      type: Boolean,
      default: false,
    },
    currentTime: {
      type: Number,
      default: 0,
    },
    queue: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Song',
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('ListeningRoom', listeningRoomSchema);
