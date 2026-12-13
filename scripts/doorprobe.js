const knock = new Audio("music/knock.mp3");

function keyprobe() {
    if (inventory.includes("key")) {
        changepage("inside");
    } else {   
        if (knock.paused) {
            knock.play();
        }

    }
}