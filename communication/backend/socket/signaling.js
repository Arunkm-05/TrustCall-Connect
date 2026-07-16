module.exports = (io, socket) => {

    socket.on("join-room", (roomId) => {

        socket.join(roomId);

        console.log(
            `${socket.id} joined ${roomId}`
        );

        socket.to(roomId).emit(
            "user-joined",
            socket.id
        );

    });

    socket.on("offer", (data) => {

        socket.to(data.roomId).emit(
            "offer",
            {
                offer: data.offer,
                sender: socket.id
            }
        );

    });

    socket.on("answer", (data) => {

        socket.to(data.roomId).emit(
            "answer",
            {
                answer: data.answer,
                sender: socket.id
            }
        );

    });

    socket.on("ice-candidate", (data) => {

        socket.to(data.roomId).emit(
            "ice-candidate",
            {
                candidate: data.candidate,
                sender: socket.id
            }
        );

    });

    socket.on("disconnect", () => {

        console.log(
            "User Disconnected:",
            socket.id
        );

    });

};