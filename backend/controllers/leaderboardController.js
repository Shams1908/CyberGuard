let leaderboard = [];

const getLeaderboard = (req, res) => {
    const topScores = leaderboard
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);
        
    res.json({
        success: true,
        data: topScores
    });
};

const addScore = (req, res) => {
    const { name, score } = req.body;

    if (!name || typeof name !== 'string' || typeof score !== 'number') {
        return res.status(400).json({
            success: false,
            message: 'Invalid input. Name must be a string and score must be a number.'
        });
    }

    const newEntry = {
        name,
        score,
        timestamp: Date.now()
    };

    leaderboard.push(newEntry);

    res.status(201).json({
        success: true,
        data: newEntry
    });
};

module.exports = {
    getLeaderboard,
    addScore
};
