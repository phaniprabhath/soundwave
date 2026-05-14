const jwt = require('jsonwebtoken');
const ListeningRoom = require('../models/ListeningRoom');
const Message = require('../models/Message');

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

async function closeExpiredRooms() {
  const now = new Date();
  await ListeningRoom.updateMany(
    { isActive: true, expiresAt: { $ne: null, $lte: now } },
    { $set: { isActive: false, isPlaying: false } }
  );
}

function parseOptionalUserId(req) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return null;
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded.userId;
  } catch {
    return null;
  }
}

exports.createRoom = async (req, res) => {
  try {
    const { name, isPrivate, maxMembers, durationType, durationMinutes } =
      req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: 'Room name required' });
    }

    let cap = parseInt(maxMembers, 10);
    if (Number.isNaN(cap) || cap < 2) cap = 10;
    if (cap > 200) cap = 200;

    const limited = durationType === 'limited';
    let minutes = parseInt(durationMinutes, 10);
    if (limited) {
      if (Number.isNaN(minutes) || minutes < 1) minutes = 30;
      if (minutes > 24 * 60) minutes = 24 * 60;
    }

    const expiresAt =
      limited && minutes > 0
        ? new Date(Date.now() + minutes * 60 * 1000)
        : null;

    const room = new ListeningRoom({
      name: String(name).trim(),
      hostId: req.userId,
      users: [req.userId],
      queue: [],
      isPrivate: Boolean(isPrivate),
      maxMembers: cap,
      expiresAt,
      isActive: true,
      isPlaying: false,
      currentTime: 0,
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
    await closeExpiredRooms();

    const userId = parseOptionalUserId(req);
    const activeOrLegacy = {
      $or: [{ isActive: true }, { isActive: { $exists: false } }],
    };
    const publicOrLegacy = {
      $or: [{ isPrivate: false }, { isPrivate: { $exists: false } }],
    };

    let filter;
    if (userId) {
      filter = {
        $and: [
          activeOrLegacy,
          {
            $or: [
              publicOrLegacy,
              { hostId: userId },
              { users: userId },
            ],
          },
        ],
      };
    } else {
      filter = {
        $and: [activeOrLegacy, publicOrLegacy],
      };
    }

    const rooms = await ListeningRoom.find(filter)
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
    await closeExpiredRooms();

    const room = await ListeningRoom.findById(req.params.id)
      .populate('hostId', 'name')
      .populate('users', 'name')
      .populate('currentSong')
      .populate('queue')
      .exec();

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (room.isActive && room.expiresAt && new Date(room.expiresAt) <= new Date()) {
      room.isActive = false;
      room.isPlaying = false;
      await room.save();
    }

    res.json(room);
  } catch (error) {
    console.error('[v0] Get room error:', error);
    res.status(500).json({ error: 'Failed to fetch room' });
  }
};

exports.joinRoom = async (req, res) => {
  try {
    await closeExpiredRooms();

    const room = await ListeningRoom.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (room.isActive === false) {
      return res.status(400).json({ error: 'Room is closed' });
    }

    if (room.expiresAt && new Date(room.expiresAt) <= new Date()) {
      room.isActive = false;
      room.isPlaying = false;
      await room.save();
      return res.status(400).json({ error: 'Room has expired' });
    }

    const uid = req.userId.toString();
    const already = room.users.some((id) => id.toString() === uid);

    if (!already && room.users.length >= room.maxMembers) {
      return res.status(403).json({ error: 'Room is full' });
    }

    if (!already) {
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

exports.leaveRoom = async (req, res) => {
  try {
    const room = await ListeningRoom.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    const uid = req.userId.toString();
    if (room.hostId.toString() === uid) {
      return res.status(400).json({
        error: 'Host cannot leave — close the room instead',
      });
    }

    room.users = room.users.filter((id) => id.toString() !== uid);
    await room.save();
    await room.populate(['hostId', 'users', 'currentSong', 'queue']);
    res.json(room);
  } catch (error) {
    console.error('[v0] Leave room error:', error);
    res.status(500).json({ error: 'Failed to leave room' });
  }
};

exports.updatePlayback = async (req, res) => {
  try {
    const { currentSong, isPlaying, currentTime } = req.body;
    const room = await ListeningRoom.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (room.hostId.toString() !== req.userId.toString()) {
      return res.status(403).json({ error: 'Only the host can control playback' });
    }

    if (!room.isActive) {
      return res.status(400).json({ error: 'Room is closed' });
    }

    if (currentSong !== undefined) {
      room.currentSong = currentSong || null;
    }
    if (typeof isPlaying === 'boolean') {
      room.isPlaying = isPlaying;
    }
    if (typeof currentTime === 'number' && !Number.isNaN(currentTime)) {
      room.currentTime = Math.max(0, currentTime);
    }

    await room.save();
    await room.populate(['hostId', 'users', 'currentSong', 'queue']);
    res.json(room);
  } catch (error) {
    console.error('[v0] Update playback error:', error);
    res.status(500).json({ error: 'Failed to update playback' });
  }
};

exports.addSongToQueue = async (req, res) => {
  try {
    const { songId } = req.body;
    const room = await ListeningRoom.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (!room.isActive) {
      return res.status(400).json({ error: 'Room is closed' });
    }

    if (!room.queue.some((id) => id.toString() === songId)) {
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
