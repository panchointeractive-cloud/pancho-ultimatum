//sistema de páginas

function changepage(page) {

    const scenes = document.querySelectorAll(".scene");

    scenes.forEach(scene => {
        scene.hidden = true;
    });

    setTimeout(() => {
        scenes.forEach(scene => {
            scene.hidden = scene.id !== page;
        });
    }, 500);
}

//sistema de inventario

let inventory = [];

function pickupItem(item) {

    inventory.push(item) 

    console.log(inventory);
}