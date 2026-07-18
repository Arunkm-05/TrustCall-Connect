// ==============================
// TRUSTCall AI - Socket Manager
// ==============================

const socket = io("https://trustcall-connect.onrender.com");

let socketConnected = false;

// ------------------------------
// Connection Events
// ------------------------------

socket.on("connect", () => {

    socketConnected = true;

    console.log("✅ Connected to Signaling Server");

    updateConnectionStatus("Connected");

});

socket.on("disconnect", () => {

    socketConnected = false;

    console.log("❌ Disconnected");

    updateConnectionStatus("Disconnected");

});

// ------------------------------
// Room Events
// ------------------------------

socket.on("existing-users", async (users) => {

    console.log("Existing users:", users);

    // The joining user creates the offer
    for (const userId of users) {

        await createOffer(userId);

    }

});

// DO NOT create an offer here.
// This event is only to notify that someone joined.
socket.on("user-joined", (userId) => {

    console.log("User joined:", userId);

});

// ------------------------------
// Offer
// ------------------------------

socket.on("offer", async ({ sender, offer }) => {

    console.log("📥 Received Offer");

    await receiveOffer(sender, offer);

});

// ------------------------------
// Answer
// ------------------------------

socket.on("answer", async ({ sender, answer }) => {

    console.log("📥 Received Answer");

    await receiveAnswer(sender, answer);

});

// ------------------------------
// ICE Candidate
// ------------------------------

socket.on("ice-candidate", async ({ sender, candidate }) => {

    console.log("📥 Received ICE Candidate");

    await receiveCandidate(sender, candidate);

});

// ------------------------------
// User Left
// ------------------------------

socket.on("user-left", (userId) => {

    console.log("👋 User Left:", userId);

    if (peerConnection) {

        peerConnection.close();
        peerConnection = null;

    }

    if (remoteVideo) {

        remoteVideo.srcObject = null;

    }

    if (typeof remoteName !== "undefined" && remoteName) {

        remoteName.textContent = "Waiting for participant...";

    }

    updateConnectionStatus("Waiting");

});

// ==============================
// Emit Functions
// ==============================

function joinRoom(roomId) {

    socket.emit("join-room", {

        roomId

    });

}

function sendOffer(target, offer) {

    socket.emit("offer", {

        target,
        offer

    });

}

function sendAnswer(target, answer) {

    socket.emit("answer", {

        target,
        answer

    });

}

function sendCandidate(target, candidate) {

    socket.emit("ice-candidate", {

        target,
        candidate

    });

}