const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const userData = {
    name: "John Doe",
    referralCode: "johndoe2025",
    donations: 1500
};

const leaderboardData = [
    { name: "John Doe", donations: 1500 },
    { name: "Jane Smith", donations: 1200 },
    { name: "Alex Brown", donations: 900 },
    { name: "Sarah Wilson", donations: 600 },
    { name: "Mike Johnson", donations: 300 }
];

app.get('/api/user', (req, res) => {
    res.json(userData);
});

app.get('/api/leaderboard', (req, res) => {
    res.json(leaderboardData);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});