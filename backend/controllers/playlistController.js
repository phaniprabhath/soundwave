const Playlist = require('../models/Playlist');
const Song = require('../models/Song');

exports.createPlaylist = async (req, res) => {
  try {
    const { name, description, isPublic, isOffline, coverImage } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Playlist name required' });
    }

    const playlist = new Playlist({
      name,
      description,
      isPublic: isPublic ?? false,
      isOffline: Boolean(isOffline),
      coverImage: coverImage || '',
      userId: req.userId,
      songs: [],
    });

    await playlist.save();
    res.status(201).json(playlist);
  } catch (error) {
    console.error('[v0] Create playlist error:', error);
    res.status(500).json({ error: 'Failed to create playlist' });
  }
};

exports.getUserPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find({ userId: req.userId })
      .populate('songs')
      .exec();
    res.json(playlists);
  } catch (error) {
    console.error('[v0] Get playlists error:', error);
    res.status(500).json({ error: 'Failed to fetch playlists' });
  }
};

exports.getPlaylistById = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id)
      .populate('songs')
      .populate('userId', 'name email')
      .exec();

    if (!playlist) {
      return res.status(404).json({ error: 'Playlist not found' });
    }

    res.json(playlist);
  } catch (error) {
    console.error('[v0] Get playlist error:', error);
    res.status(500).json({ error: 'Failed to fetch playlist' });
  }
};

exports.addSongToPlaylist = async (req, res) => {
  try {
    const { songId } = req.body;
    const playlistId = req.params.id;

    const playlist = await Playlist.findById(playlistId);
    if (!playlist) {
      return res.status(404).json({ error: 'Playlist not found' });
    }

    if (playlist.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    const song = await Song.findById(songId);
    if (!song) {
      return res.status(404).json({ error: 'Song not found' });
    }

    if (!playlist.songs.includes(songId)) {
      playlist.songs.push(songId);
      await playlist.save();
    }

    await playlist.populate('songs');
    res.json(playlist);
  } catch (error) {
    console.error('[v0] Add song error:', error);
    res.status(500).json({ error: 'Failed to add song' });
  }
};

exports.removeSongFromPlaylist = async (req, res) => {
  try {
    const { songId } = req.body;
    const playlistId = req.params.id;

    const playlist = await Playlist.findById(playlistId);
    if (!playlist) {
      return res.status(404).json({ error: 'Playlist not found' });
    }

    if (playlist.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    playlist.songs = playlist.songs.filter(id => id.toString() !== songId);
    await playlist.save();
    await playlist.populate('songs');

    res.json(playlist);
  } catch (error) {
    console.error('[v0] Remove song error:', error);
    res.status(500).json({ error: 'Failed to remove song' });
  }
};

exports.updatePlaylist = async (req, res) => {
  try {
    const { name, description, isPublic, isOffline, coverImage } = req.body;
    const playlistId = req.params.id;

    const playlist = await Playlist.findById(playlistId);
    if (!playlist) {
      return res.status(404).json({ error: 'Playlist not found' });
    }

    if (playlist.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    if (name) playlist.name = name;
    if (description !== undefined) playlist.description = description;
    if (isPublic !== undefined) playlist.isPublic = isPublic;
    if (isOffline !== undefined) playlist.isOffline = Boolean(isOffline);
    if (coverImage !== undefined) playlist.coverImage = coverImage;

    await playlist.save();
    await playlist.populate('songs');
    res.json(playlist);
  } catch (error) {
    console.error('[v0] Update playlist error:', error);
    res.status(500).json({ error: 'Failed to update playlist' });
  }
};

exports.deletePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);
    if (!playlist) {
      return res.status(404).json({ error: 'Playlist not found' });
    }

    if (playlist.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    await Playlist.findByIdAndDelete(req.params.id);
    res.json({ message: 'Playlist deleted' });
  } catch (error) {
    console.error('[v0] Delete playlist error:', error);
    res.status(500).json({ error: 'Failed to delete playlist' });
  }
};
