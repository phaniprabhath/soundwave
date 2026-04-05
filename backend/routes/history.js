const express = require('express');
const historyController = require('../controllers/historyController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, historyController.addToHistory);
router.get('/', authMiddleware, historyController.getUserHistory);
router.get('/stats', authMiddleware, historyController.getStats);

module.exports = router;
