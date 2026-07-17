// ======================================
// TRUSTCall AI - WebRTC Manager
// ======================================

// Video Elements
const localVideo = document.getElementById("localVideo");
const remoteVideo = document.getElementById("remoteVideo");

// Local Media Stream
let localStream = null;

// Remote Media Stream
let remoteStream = null;

// Peer Connection
let peerConnection = null;

// Current Connected Peer
let remotePeerId = null;

// STUN Server Configuration
const configuration = {
    iceServers: [
        {
            urls: "stun:stun.l.google.com:19302"
        }
    ]
};

// ======================================
// Get Camera + Microphone
// ======================================

async function initializeMedia() {

    console.log("===== MEDIA DEBUG =====");
    console.log("Secure Context:", window.isSecureContext);
    console.log("navigator.mediaDevices:", navigator.mediaDevices);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {

        alert("getUserMedia is not supported on this page.");

        console.error("navigator.mediaDevices is undefined");

        return false;

    }

    try {

        localStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });

        localVideo.srcObject = localStream;

        console.log("✅ Local media initialized.");

        return true;

    } catch (error) {

        console.error("Media Error:", error);

        alert(
            `${error.name}\n\n${error.message}`
        );

        return false;

    }

}

// ======================================
// Create Peer Connection
// ======================================

function createPeerConnection(targetId) {

    if (!localStream) {

        console.error("❌ Local stream is NULL");

        return;

    }

    remotePeerId = targetId;

    peerConnection = new RTCPeerConnection(configuration);

    // Add Local Tracks
    localStream.getTracks().forEach(track => {

        peerConnection.addTrack(track, localStream);

    });

    // Remote Stream
    remoteStream = new MediaStream();

    remoteVideo.srcObject = remoteStream;

    // Receive Remote Tracks
    peerConnection.ontrack = (event) => {

        event.streams[0].getTracks().forEach(track => {

            remoteStream.addTrack(track);

        });

    };

    // ICE Candidates
    peerConnection.onicecandidate = (event) => {

        if (event.candidate) {

            sendCandidate(remotePeerId, event.candidate);

        }

    };

    // Connection State
    peerConnection.onconnectionstatechange = () => {

        console.log(
            "Connection:",
            peerConnection.connectionState
        );

        updateConnectionStatus(
            peerConnection.connectionState
        );

    };

}

// ======================================
// Create Offer
// ======================================

async function createOffer(targetId) {

    createPeerConnection(targetId);

    if (!peerConnection) return;

    const offer = await peerConnection.createOffer();

    await peerConnection.setLocalDescription(offer);

    sendOffer(targetId, offer);

}

// ======================================
// Receive Offer
// ======================================

async function receiveOffer(sender, offer) {

    createPeerConnection(sender);

    if (!peerConnection) return;

    await peerConnection.setRemoteDescription(offer);

    const answer = await peerConnection.createAnswer();

    await peerConnection.setLocalDescription(answer);

    sendAnswer(sender, answer);

}

// ======================================
// Receive Answer
// ======================================

async function receiveAnswer(sender, answer) {

    if (!peerConnection) return;

    await peerConnection.setRemoteDescription(answer);

}

// ======================================
// Receive ICE Candidate
// ======================================

async function receiveCandidate(sender, candidate) {

    if (!peerConnection) return;

    try {

        await peerConnection.addIceCandidate(candidate);

    } catch (error) {

        console.error("ICE Error:", error);

    }

}