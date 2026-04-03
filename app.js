const express = require('express');
const app = express();

app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('To-Do List App is Running 🚀');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
console.log("App started");