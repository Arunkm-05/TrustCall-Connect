const socket = io("http://localhost:5000");

socket.on("connect", () => {

    console.log(
        "Connected:",
        socket.id
    );

    socket.emit(
        "join-room",
        ROOM_ID
    );

});

socket.on("user-joined", async (userId) => {

    console.log(
        "New User Joined:",
        userId
    );

    await createPeerConnection();

    const offer =
    await peerConnection.createOffer();

    await peerConnection
    .setLocalDescription(
        offer
    );

    socket.emit(
        "offer",
        {
            roomId: ROOM_ID,
            offer
        }
    );

});

socket.on("offer", async (data) => {

    console.log(
        "Offer Received"
    );

    if (!peerConnection) {

        await createPeerConnection();

    }

    await peerConnection
    .setRemoteDescription(
        new RTCSessionDescription(
            data.offer
        )
    );

    const answer =
    await peerConnection.createAnswer();

    await peerConnection
    .setLocalDescription(
        answer
    );

    socket.emit(
        "answer",
        {
            roomId: ROOM_ID,
            answer
        }
    );

});

socket.on("answer", async (data) => {

    console.log(
        "Answer Received"
    );

    await peerConnection
    .setRemoteDescription(
        new RTCSessionDescription(
            data.answer
        )
    );

    console.log(
        "Remote Description Applied"
    );

});