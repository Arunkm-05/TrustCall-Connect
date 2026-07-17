const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const initializeSignaling = require("./socket/signaling");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
    res.send("TRUSTCall Signaling Server Running");
});

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

initializeSignaling(io);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});