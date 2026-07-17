// ======================================
// TRUSTCall AI - Room Controller
// ======================================

// Read URL Parameters
const params = new URLSearchParams(window.location.search);

const ROOM_ID = params.get("room");
const USER_NAME = params.get("name") || "Guest";

// UI Elements
const roomDisplay = document.getElementById("roomDisplay");
const localName = document.getElementById("localName");
const remoteName = document.getElementById("remoteName");

// Display Room Information
if (roomDisplay) {
    roomDisplay.textContent = `Room : ${ROOM_ID}`;
}

if (localName) {
    localName.textContent = USER_NAME;
}

if (remoteName) {
    remoteName.textContent = "Waiting for participant...";
}

// ======================================
// Initialize Meeting
// ======================================

(async function () {

    try {

        // Start Camera & Microphone
        await initializeMedia();

        console.log("✅ Media initialized");

        // Join Meeting
        joinRoom(ROOM_ID);

        console.log("✅ Joined Room:", ROOM_ID);

    } catch (error) {

        console.error("Initialization Error:", error);

    }

})();