const ListeningRoom = require('../models/ListeningRoom');
const Message = require('../models/Message');

exports.createRoom = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Room name required' });
    }

    const room = new ListeningRoom({
      name,
      hostId: req.userId,
      users: [req.userId],
      queue: [],
    });

    await room.save();
    await room.populate(['hostId', 'users', 'currentSong', 'queue']);
    res.status(201).json(room);
  } catch (error) {
    console.error('[v0] Create room error:', error);
    res.status(500).json({ error: 'Failed to create room' });
  }
};

exports.getAllRooms = async (req, res) => {
  try {
    const rooms = await ListeningRoom.find()
      .populate('hostId', 'name')
      .populate('users', 'name')
      .populate('currentSong')
      .exec();

    res.json(rooms);
  } catch (error) {
    console.error('[v0] Get rooms error:', error);
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
};

exports.getRoomById = async (req, res) => {
  try {
    const room = await ListeningRoom.findById(req.params.id)
      .populate('hostId', 'name')
      .populate('users', 'name')
      .populate('currentSong')
      .populate('queue')
      .exec();

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    res.json(room);
  } catch (error) {
    console.error('[v0] Get room error:', error);
    res.status(500).json({ error: 'Failed to fetch room' });
  }
};

exports.joinRoom = async (req, res) => {
  try {
    const room = await ListeningRoom.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (!room.users.includes(req.userId)) {
      room.users.push(req.userId);
      await room.save();
    }

    await room.populate(['hostId', 'users', 'currentSong', 'queue']);
    res.json(room);
  } catch (error) {
    console.error('[v0] Join room error:', error);
    res.status(500).json({ error: 'Failed to join room' });
  }
};

exports.addSongToQueue = async (req, res) => {
  try {
    const { songId } = req.body;
    const room = await ListeningRoom.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (!room.queue.includes(songId)) {
      room.queue.push(songId);
      await room.save();
    }

    await room.populate(['queue', 'currentSong']);
    res.json(room);
  } catch (error) {
    console.error('[v0] Add to queue error:', error);
    res.status(500).json({ error: 'Failed to add to queue' });
  }
};

exports.getRoomMessages = async (req, res) => {
  try {
    const messages = await Message.find({ roomId: req.params.id })
      .populate('userId', 'name')
      .sort({ timestamp: 1 })
      .limit(50)
      .exec();

    res.json(messages);
  } catch (error) {
    console.error('[v0] Get messages error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const room = await ListeningRoom.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (room.hostId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Only host can delete room' });
    }

    await ListeningRoom.findByIdAndDelete(req.params.id);
    await Message.deleteMany({ roomId: req.params.id });

    res.json({ message: 'Room deleted' });
  } catch (error) {
    console.error('[v0] Delete room error:', error);
    res.status(500).json({ error: 'Failed to delete room' });
  }
};
