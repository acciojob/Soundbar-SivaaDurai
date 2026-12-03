//your JS code here. If required.

const buttons = document.getElementById("buttons");
const stopButton = document.querySelector(".stop");

let currentAudio = null;

buttons.addEventListener("click", function(event) {

    if (event.target.classList.contains("btn")) {

        const soundName = event.target.dataset.sound;

        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        currentAudio = new Audio(`sounds/${soundName}.mp3`);

        currentAudio.play();
    }

});

stopButton.addEventListener("click", function() {

    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

});
