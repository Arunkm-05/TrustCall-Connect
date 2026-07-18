// ======================================
// TRUSTCall AI - WebRTC Manager
// ======================================

// Video Elements
const localVideo = document.getElementById("localVideo");
const remoteVideo = document.getElementById("remoteVideo");

// Local Media Stream
let localStream = null;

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

        alert(`${error.name}\n\n${error.message}`);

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

    // Prevent creating multiple peer connections
    if (peerConnection) {

        console.log("⚠️ PeerConnection already exists");

        return;

    }

    remotePeerId = targetId;

    peerConnection = new RTCPeerConnection(configuration);

    console.log("✅ PeerConnection Created");

    // ------------------------------
    // Add Local Tracks
    // ------------------------------

    localStream.getTracks().forEach(track => {

        console.log("➕ Adding Local Track:", track.kind);

        peerConnection.addTrack(track, localStream);

    });

    // ------------------------------
    // Receive Remote Stream
    // ------------------------------

    peerConnection.ontrack = (event) => {

        console.log("🔥 ONTRACK FIRED");
        console.log(event);

        if (event.streams && event.streams[0]) {

            console.log("✅ Remote stream received");

            remoteVideo.srcObject = event.streams[0];

            remoteVideo.play().catch(console.error);

            if (typeof remoteName !== "undefined" && remoteName) {
                remoteName.textContent = "Participant Connected";
            }

        } else {

            console.warn("⚠️ No remote stream found");

        }

    };

    // ------------------------------
    // ICE Candidates
    // ------------------------------

    peerConnection.onicecandidate = (event) => {

        if (event.candidate) {

            console.log("📡 Sending ICE Candidate");

            sendCandidate(remotePeerId, event.candidate);

        }

    };

    // ------------------------------
    // ICE Connection State
    // ------------------------------

    peerConnection.oniceconnectionstatechange = () => {

        console.log(
            "ICE State:",
            peerConnection.iceConnectionState
        );

    };

    // ------------------------------
    // Signaling State
    // ------------------------------

    peerConnection.onsignalingstatechange = () => {

        console.log(
            "Signaling State:",
            peerConnection.signalingState
        );

    };

    // ------------------------------
    // Connection State
    // ------------------------------

    peerConnection.onconnectionstatechange = () => {

        console.log(
            "Connection:",
            peerConnection.connectionState
        );

        updateConnectionStatus(peerConnection.connectionState);

    };

}

// ======================================
// Create Offer
// ======================================

async function createOffer(targetId) {

    createPeerConnection(targetId);

    if (!peerConnection) return;

    console.log("📤 Creating Offer");

    const offer = await peerConnection.createOffer();

    await peerConnection.setLocalDescription(offer);

    sendOffer(targetId, offer);

}

// ======================================
// Receive Offer
// ======================================

async function receiveOffer(sender, offer) {

    console.log("📥 Received Offer");

    // If an old connection exists, close it first
    if (peerConnection) {

        console.log("♻️ Closing existing PeerConnection");

        peerConnection.close();
        peerConnection = null;

    }

    createPeerConnection(sender);

    if (!peerConnection) return;

    await peerConnection.setRemoteDescription(
        new RTCSessionDescription(offer)
    );

    const answer = await peerConnection.createAnswer();

    await peerConnection.setLocalDescription(answer);

    sendAnswer(sender, answer);

}

// ======================================
// Receive Answer
// ======================================

async function receiveAnswer(sender, answer) {

    if (!peerConnection) return;

    // Ignore duplicate answers
    if (peerConnection.signalingState !== "have-local-offer") {

        console.warn(
            "Ignoring duplicate answer. Current state:",
            peerConnection.signalingState
        );

        return;

    }

    console.log("📥 Received Answer");

    await peerConnection.setRemoteDescription(
        new RTCSessionDescription(answer)
    );

}

// ======================================
// Receive ICE Candidate
// ======================================

async function receiveCandidate(sender, candidate) {

    if (!peerConnection) return;

    try {

        console.log("📥 Adding ICE Candidate");

        await peerConnection.addIceCandidate(
            new RTCIceCandidate(candidate)
        );

    } catch (error) {

        console.error("ICE Error:", error);

    }

}