const express = require('express');
const playlistController = require('../controllers/playlistController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, playlistController.createPlaylist);
router.get('/', authMiddleware, playlistController.getUserPlaylists);
router.get('/:id', authMiddleware, playlistController.getPlaylistById);
router.post('/:id/songs', authMiddleware, playlistController.addSongToPlaylist);
router.delete('/:id/songs', authMiddleware, playlistController.removeSongFromPlaylist);
router.put('/:id', authMiddleware, playlistController.updatePlaylist);
router.delete('/:id', authMiddleware, playlistController.deletePlaylist);

module.exports = router;
