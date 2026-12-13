function changepage(page) {

    const scenes = document.querySelectorAll(".scene");

    scenes.forEach(scene => {
        scene.hidden = scene.id !== page;
    });
}