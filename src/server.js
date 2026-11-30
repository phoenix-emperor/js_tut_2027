const express = require('express');

const app = express();

app.get("/hello", (req, res) => {
    res.json({ message: "Hello from the Server!"});
});

const PORT = 5001;
const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

// GET, POST, PUT, DELETE