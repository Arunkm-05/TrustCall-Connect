const createBtn = document.getElementById("createMeetingBtn");

if(createBtn){

    createBtn.addEventListener("click",()=>{

        const roomId = "TC-" + Math.random().toString(36).substring(2,8).toUpperCase();

        document.getElementById("meetingLink").innerHTML =
        `
        <p style="margin-top:20px;">
            Meeting ID:
            <strong>${roomId}</strong>
        </p>
        `;
    });

}