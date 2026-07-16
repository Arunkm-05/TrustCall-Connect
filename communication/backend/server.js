const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const setupSignaling =
require("./socket/signaling");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

io.on("connection", (socket) => {

    console.log(
        "User Connected:",
        socket.id
    );

    setupSignaling(
        io,
        socket
    );

});

app.get("/", (req,res)=>{
    res.send("TRUSTCall Backend Running");
});

server.listen(5000, () => {

    console.log(
        "Server running on port 5000"
    );

});