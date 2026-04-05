const mongoose = require('mongoose');

const songSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    artist: {
      type: String,
      required: true,
    },
    genre: {
      type: String,
      required: true,
    },
    mood: {
      type: String,
      enum: ['Happy', 'Sad', 'Focus', 'Party', 'Romantic'],
      default: 'Happy',
    },
    duration: {
      type: Number,
      required: true,
    },
    lyrics: {
      type: String,
      default: '',
    },
    audioUrl: {
      type: String,
      required: true,
    },
    coverImage: {
      type: String,
      default: 'https://via.placeholder.com/300?text=Album+Art',
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    language: {
      type: String,
      enum: ['English', 'Telugu', 'Hindi', 'Tamil', 'Kannada', 'Malayalam', 'Korean'],
      default: 'English',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Song', songSchema);
