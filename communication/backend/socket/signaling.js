const rooms = {};

function initializeSignaling(io) {

    io.on("connection", (socket) => {

        console.log("User Connected:", socket.id);

        socket.on("join-room", ({ roomId }) => {

            socket.join(roomId);

            if (!rooms[roomId]) {
                rooms[roomId] = [];
            }

            rooms[roomId].push(socket.id);

            console.log(`Room ${roomId}:`, rooms[roomId]);

            socket.emit(
                "existing-users",
                rooms[roomId].filter(id => id !== socket.id)
            );

            socket.to(roomId).emit("user-joined", socket.id);

        });

        socket.on("offer", ({ target, offer }) => {

            io.to(target).emit("offer", {
                sender: socket.id,
                offer
            });

        });

        socket.on("answer", ({ target, answer }) => {

            io.to(target).emit("answer", {
                sender: socket.id,
                answer
            });

        });

        socket.on("ice-candidate", ({ target, candidate }) => {

            io.to(target).emit("ice-candidate", {
                sender: socket.id,
                candidate
            });

        });

        socket.on("disconnect", () => {

            console.log("Disconnected:", socket.id);

            for (const room in rooms) {

                rooms[room] = rooms[room].filter(
                    id => id !== socket.id
                );

                socket.to(room).emit("user-left", socket.id);

                if (rooms[room].length === 0) {
                    delete rooms[room];
                }
            }

        });

    });

}

module.exports = initializeSignaling;