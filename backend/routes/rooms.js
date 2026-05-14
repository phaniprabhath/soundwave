const express = require('express');
const roomController = require('../controllers/roomController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, roomController.createRoom);
router.get('/', roomController.getAllRooms);
router.post('/:id/join', authMiddleware, roomController.joinRoom);
router.post('/:id/leave', authMiddleware, roomController.leaveRoom);
router.patch('/:id/playback', authMiddleware, roomController.updatePlayback);
router.post('/:id/queue', authMiddleware, roomController.addSongToQueue);
router.get('/:id/messages', roomController.getRoomMessages);
router.get('/:id', roomController.getRoomById);
router.delete('/:id', authMiddleware, roomController.deleteRoom);

module.exports = router;
