const express = require('express');
const likeController = require('../controllers/likeController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, likeController.getLikedSongs);
router.post('/toggle', authMiddleware, likeController.toggleLike);

module.exports = router;
