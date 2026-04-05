const express = require('express');
const songController = require('../controllers/songController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', songController.getAllSongs);
router.get('/search', songController.searchSongs);
router.get('/:id', songController.getSongById);
router.post('/', authMiddleware, songController.createSong);
router.delete('/:id', authMiddleware, songController.deleteSong);

module.exports = router;
