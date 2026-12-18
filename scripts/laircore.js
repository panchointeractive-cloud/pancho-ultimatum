const knock = new Audio("music/knock.mp3");
const walk = new Audio ("music/lair/walking.mp3")
const carpet = new Audio ("music/lair/carpet.mp3")
const key = new Audio ("music/lair/key.mp3")
const door = new Audio ("music/lair/door.mp3")


function keyprobe(target) {

    if (target === "door") {
        if (inventory.includes("key")) {
            changepage("inside")
            door.play();

            door.addEventListener("ended", () => {
                window.location.href = "rackvorld.html";
            }, { once: true });
            
        } else if (knock.paused) {
            knock.play();
        }
    }

    else if (target === "carpet2") {
        if (inventory.includes("key")) {
            changepage("laircarpet3");
        } else { 
            changepage("laircarpet2")
        }
    }
}

function musicman() {
    document.querySelector(".door").addEventListener("click", () => {
        walk.play();
    }); 
    document.querySelector(".carpet2").addEventListener("click", () => {
        carpet.play();
    });
    document.querySelector(".key").addEventListener("click", () => {
        key.play();
    });
}

musicman();