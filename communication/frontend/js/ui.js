// ======================================
// TRUSTCall AI - UI Controller
// ======================================

// Buttons
const muteBtn = document.getElementById("muteBtn");
const cameraBtn = document.getElementById("cameraBtn");
const leaveBtn = document.getElementById("leaveBtn");

// Status Label
const connectionLabel = document.getElementById("connectionStatus");

// States
let micEnabled = true;
let cameraEnabled = true;

// ======================================
// Update Connection Status
// ======================================

function updateConnectionStatus(status) {

    connectionLabel.textContent = status;

}

// ======================================
// Mute / Unmute
// ======================================

muteBtn.addEventListener("click", () => {

    if (!localStream) return;

    const audioTrack = localStream.getAudioTracks()[0];

    if (!audioTrack) return;

    micEnabled = !micEnabled;

    audioTrack.enabled = micEnabled;

    muteBtn.textContent = micEnabled
        ? "🎤 Mute"
        : "🔇 Unmute";

});

// ======================================
// Camera On / Off
// ======================================

cameraBtn.addEventListener("click", () => {

    if (!localStream) return;

    const videoTrack = localStream.getVideoTracks()[0];

    if (!videoTrack) return;

    cameraEnabled = !cameraEnabled;

    videoTrack.enabled = cameraEnabled;

    cameraBtn.textContent = cameraEnabled
        ? "📹 Camera"
        : "📷 Camera Off";

});

// ======================================
// Leave Meeting
// ======================================

leaveBtn.addEventListener("click", () => {

    // Stop Media

    if (localStream) {

        localStream.getTracks().forEach(track => {

            track.stop();

        });

    }

    // Close Peer Connection

    if (peerConnection) {

        peerConnection.close();

    }

    // Disconnect Socket

    if (socket) {

        socket.disconnect();

    }

    // Redirect

    window.location.href = "joinMeeting.html";

});