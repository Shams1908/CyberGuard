const express = require('express');
const leaderboardRoutes = require('./routes/leaderboard');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.use('/', leaderboardRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
