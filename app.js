const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

console.log(collisions);

canvas.width = 1024;
canvas.height = 512;

const mazeImage = new Image();
mazeImage.src = "./assets/Maze.png";

const playerImage = new Image();
playerImage.src = "./assets/PacmanDown.png";

class Sprite {
  constructor({ image, position, offset }) {
    this.image = image;
    this.position = position;
    this.offset = offset;
  }
  render() {
    if (this.offset != null) {
      ctx.drawImage(
        this.image,
        0,
        0,
        this.offset.x,
        this.offset.y,
        this.position.x,
        this.position.y,
        this.offset.x,
        this.offset.y
      );
    } else {
      ctx.drawImage(this.image, this.position.x, this.position.y);
    }
  }
}

playerImage.onload = () => {
  console.log(playerImage.width);
  console.log(playerImage.height);
};

mazeImage.onload = () => {
  console.log(mazeImage.width);
  console.log(mazeImage.height);
};

const background = new Sprite({ image: mazeImage, position: { x: 0, y: 0 } });
const player = new Sprite({
  image: playerImage,
  position: { x: 5, y: 5 },
  offset: { x: 20, y: 20 },
});

const keys = {
  w: {
    pressed: false,
  },
  a: {
    pressed: false,
  },
  s: {
    pressed: false,
  },
  d: {
    pressed: false,
  },
};

function animate() {
  window.requestAnimationFrame(animate);
  background.render();
  player.render();

  if (keys.w.pressed) player.position.y -= 1;
  else if (keys.a.pressed) player.position.x -= 1;
  else if (keys.s.pressed) player.position.y += 1;
  else if (keys.d.pressed) player.position.x += 1;
}

animate();

window.addEventListener("keydown", (e) => {
  console.log(e.key);
  switch (e.key) {
    case "ArrowUp":
      keys.w.pressed = true;
    case "ArrowLeft":
      keys.a.pressed = true;
    case "ArrowDown":
      keys.s.pressed = true;
    case "ArrowRight":
      keys.d.pressed = true;
      resetKeys(e.key);
  }
});

function resetKeys(key) {
  if (key !== "ArrowUp") keys.w.pressed = false;
  if (key !== "ArrowLeft") keys.a.pressed = false;
  if (key !== "ArrowDown") keys.s.pressed = false;
  if (key !== "ArrowRight") keys.d.pressed = false;
}

// window.addEventListener("keyup", (e) => {
//   switch (e.key) {
//     case "w":
//       keys.w.pressed = false;
//     case "a":
//       keys.a.pressed = false;
//     case "s":
//       keys.s.pressed = false;
//     case "d":
//       keys.d.pressed = false;
//   }
// });
