const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const image = document.getElementById("bild");

let spelare = {
    image: image, 
    x: canvas.width / 2,
    y: canvas.height / 2,
    width: 150,
    height: 250,
    speed: 5,
    direction : {
        up: false,
        down: false,
        left: false,
        right: false
    }
}




document.addEventListener("keydown", function(event) {
    if (event.code === "ArrowUp") {
        spelare.direction.up = true;
    } else if (event.code === "ArrowDown") {
        spelare.direction.down = true;
    } else if (event.code === "ArrowLeft") {
        spelare.direction.left = true;
    } else if (event.code === "ArrowRight") {
        spelare.direction.right = true;
    }
});

document.addEventListener("keyup", function(event) {
    if (event.code === "ArrowUp") {
        spelare.direction.up = false;
    } else if (event.code === "ArrowDown") {
        spelare.direction.down = false;
    } else if (event.code === "ArrowLeft") {
        spelare.direction.left = false;
    } else if (event.code === "ArrowRight") {
        spelare.direction.right = false;
    }
});

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "red";
   
    //ctx.fillRect(spelare.x, spelare.y, spelare.width, spelare.height);
    ctx.drawImage(spelare.x, spelare.y, spelare.width, spelare.height);

    if (spelare.direction.up) {
        spelare.y -= spelare.speed;
    }
    if (spelare.direction.down) {
        spelare.y += spelare.speed;
    }
    if (spelare.direction.left) {
        spelare.x -= spelare.speed;
    }  
    if (spelare.direction.right) {
        spelare.x += spelare.speed;
    }
    if (spelare.x + spelare.width> canvas.width || spelare.x < 0) {
      spelare.x = -spelare.x;
    }
    if (spelare.y + spelare.height > canvas.height || spelare.y < 0) {
      spelare.y = -spelare.y;
    }
  requestAnimationFrame(gameLoop);
}

gameLoop();
