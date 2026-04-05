const express = require('express');
const router = express.Router();
const { getLeaderboard, addScore } = require('../controllers/leaderboardController');

router.get('/leaderboard', getLeaderboard);
router.post('/score', addScore);

module.exports = router;
