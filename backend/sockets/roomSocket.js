const Message = require('../models/Message');
const ListeningRoom = require('../models/ListeningRoom');

const initializeSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('[v0] User connected:', socket.id);

    socket.on('join_room', async (roomId, userId) => {
      socket.join(`room_${roomId}`);
      console.log(`[v0] User ${userId} joined room ${roomId}`);
      io.to(`room_${roomId}`).emit('user_joined', { roomId, userId, timestamp: new Date() });
    });

    socket.on('leave_room', (roomId, userId) => {
      socket.leave(`room_${roomId}`);
      io.to(`room_${roomId}`).emit('user_left', { roomId, userId });
    });

    socket.on('send_message', async (data) => {
      try {
        const message = new Message({
          roomId: data.roomId,
          userId: data.userId,
          message: data.message,
          timestamp: new Date(),
        });

        await message.save();
        io.to(`room_${data.roomId}`).emit('new_message', {
          id: message._id,
          roomId: data.roomId,
          userId: data.userId,
          message: data.message,
          timestamp: message.timestamp,
        });
      } catch (error) {
        console.error('[v0] Message error:', error);
      }
    });

    socket.on('play_song', (data) => {
      io.to(`room_${data.roomId}`).emit('song_playing', {
        roomId: data.roomId,
        songId: data.songId,
        timestamp: data.timestamp || 0,
      });
    });

    socket.on('pause_song', (data) => {
      io.to(`room_${data.roomId}`).emit('song_paused', {
        roomId: data.roomId,
        timestamp: data.timestamp || 0,
      });
    });

    socket.on('sync_timestamp', (data) => {
      io.to(`room_${data.roomId}`).emit('timestamp_sync', {
        roomId: data.roomId,
        timestamp: data.timestamp,
      });
    });

    socket.on('queue_updated', (data) => {
      io.to(`room_${data.roomId}`).emit('queue_changed', {
        roomId: data.roomId,
        queue: data.queue,
      });
    });

    socket.on('disconnect', () => {
      console.log('[v0] User disconnected:', socket.id);
    });
  });
};

module.exports = initializeSocket;
