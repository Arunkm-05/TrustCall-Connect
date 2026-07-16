console.log("WEBRTC FILE LOADED");

let localStream;
let peerConnection;

const ROOM_ID = "TC-123456";

const localVideo =
document.getElementById("localVideo");

const remoteVideo =
document.getElementById("remoteVideo");

const configuration = {
    iceServers: [
        {
            urls: "stun:stun.l.google.com:19302"
        }
    ]
};

async function startCamera() {

    console.log(
        "startCamera called"
    );

    try {

        if (!navigator.mediaDevices ||
            !navigator.mediaDevices.getUserMedia) {

            console.log(
                "MediaDevices Not Supported"
            );

            return;
        }

        localStream =
        await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });

        localVideo.srcObject =
        localStream;

        await localVideo.play();

        console.log(
            "Camera Started"
        );

    }

    catch(error) {

        console.error(
            "CAMERA ERROR:",
            error
        );

    }

}

async function createPeerConnection() {


    if (!localStream) {

    console.log(
        "No Local Stream Yet"
    );


}
    if(peerConnection){
        return;
    }

    peerConnection =
    new RTCPeerConnection(
        configuration
    );
    console.log(
    "Peer Connection Created"
);

    window.peerConnection =
    peerConnection;

    if(localStream){
    localStream
    .getTracks()
    .forEach(track => {

        peerConnection.addTrack(
            track,
            localStream
        );

    });
}

    peerConnection.ontrack =
    (event) => {

        console.log(
            "Remote Stream Received"
        );

        remoteVideo.srcObject =
        event.streams[0];

        // remoteVideo.play();
    };

    peerConnection.onicecandidate =
    (event) => {

        if(event.candidate){

            socket.emit(
                "ice-candidate",
                {
                    roomId: ROOM_ID,
                    candidate:
                    event.candidate
                }
            );

        }

    };

}

window.createPeerConnection =
createPeerConnection;
startCamera();

