const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 1024;
canvas.height = 512;

const MAP_WIDTH = 127;
const TILE_SIZE = 5;

const MAZE_OFFSET_X = 10;
const MAZE_OFFSET_Y = 10;

const collisionsMap = [];
for (let i = 0; i < collisions.length; i += MAP_WIDTH) {
  collisionsMap.push(collisions.slice(i, i + MAP_WIDTH));
}

class Boundary {
  static width = TILE_SIZE;
  static height = TILE_SIZE;

  constructor({ position }) {
    this.position = position;
    this.width = TILE_SIZE;
    this.height = TILE_SIZE;
  }

  render() {
    ctx.fillStyle = "red";
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
  }
}

const boundaries = [];
const mapOffset = {
  x: MAZE_OFFSET_X,
  y: MAZE_OFFSET_Y,
};

collisionsMap.forEach((row, i) => {
  row.forEach((boundaryData, j) => {
    if (boundaryData === 10547) {
      boundaries.push(
        new Boundary({
          position: {
            x: j * Boundary.width + mapOffset.x,
            y: i * Boundary.height + mapOffset.y,
          },
        })
      );
    }
  });
});

console.log(collisionsMap);

const mazeImage = new Image();
mazeImage.src = "./assets/Maze.png";

const playerImage = new Image();
playerImage.src = "./assets/PacmanRight.png";

class Sprite {
  constructor({ image, position, frames = { max: 1 } }) {
    this.image = image;
    this.position = position;
    this.frames = frames;

    this.image.onload = () => {
      this.width = this.image.width / this.frames.max;
      this.height = this.image.height;
    };
  }
  render() {
    ctx.drawImage(
      this.image,
      0,
      0,
      this.image.width / this.frames.max,
      this.image.height,
      this.position.x,
      this.position.y,
      this.image.width / this.frames.max,
      this.image.height
    );
  }
}

const background = new Sprite({
  image: mazeImage,
  position: { x: MAZE_OFFSET_X, y: MAZE_OFFSET_Y },
});
const player = new Sprite({
  image: playerImage,
  position: { x: 10 + MAZE_OFFSET_X, y: TILE_SIZE + MAZE_OFFSET_Y },
  frames: { max: 2 },
});

const keys = {
  UP: {
    pressed: false,
  },
  LEFT: {
    pressed: false,
  },
  DOWN: {
    pressed: false,
  },
  RIGHT: {
    pressed: false,
  },
};

function rectangularCollisionDetection({ object1, object2 }) {
  return (
    object1.position.x + object1.width > object2.position.x &&
    object1.position.x < object2.position.x + object2.width &&
    object1.position.y < object2.position.y + object2.height &&
    object1.position.y + object1.height > object2.position.y
  );
}

function animate() {
  window.requestAnimationFrame(animate);
  background.render();
  boundaries.forEach((boundary) => {
    boundary.render();
  });
  player.render();

  let moving = true;
  if (keys.UP.pressed) {
    for (let i = 0; i < boundaries.length; i++) {
      const boundary = boundaries[i];
      if (
        rectangularCollisionDetection({
          object1: player,
          object2: {
            ...boundary,
            position: { x: boundary.position.x, y: boundary.position.y + 1 },
          },
        })
      ) {
        moving = false;
        break;
      }
    }
    if (moving) {
      player.position.y -= 1;
    }
  } else if (keys.LEFT.pressed) {
    for (let i = 0; i < boundaries.length; i++) {
      const boundary = boundaries[i];
      if (
        rectangularCollisionDetection({
          object1: player,
          object2: {
            ...boundary,
            position: { x: boundary.position.x + 1, y: boundary.position.y },
          },
        })
      ) {
        moving = false;
        break;
      }
    }
    if (moving) {
      player.position.x -= 1;
    }
  } else if (keys.DOWN.pressed) {
    for (let i = 0; i < boundaries.length; i++) {
      const boundary = boundaries[i];
      if (
        rectangularCollisionDetection({
          object1: player,
          object2: {
            ...boundary,
            position: { x: boundary.position.x, y: boundary.position.y - 1 },
          },
        })
      ) {
        moving = false;
        break;
      }
    }
    if (moving) {
      player.position.y += 1;
    }
  } else if (keys.RIGHT.pressed) {
    for (let i = 0; i < boundaries.length; i++) {
      const boundary = boundaries[i];
      if (
        rectangularCollisionDetection({
          object1: player,
          object2: {
            ...boundary,
            position: { x: boundary.position.x - 1, y: boundary.position.y },
          },
        })
      ) {
        moving = false;
        break;
      }
    }
    if (moving) {
      player.position.x += 1;
    }
  }
}

animate();

window.addEventListener("keydown", (e) => {
  console.log(e.key);
  switch (e.key) {
    case "ArrowUp":
      keys.UP.pressed = true;
    case "ArrowLeft":
      keys.LEFT.pressed = true;
    case "ArrowDown":
      keys.DOWN.pressed = true;
    case "ArrowRight":
      keys.RIGHT.pressed = true;
      resetKeys(e.key);
  }
});

function resetKeys(key) {
  if (key !== "ArrowUp") keys.UP.pressed = false;
  if (key !== "ArrowLeft") keys.LEFT.pressed = false;
  if (key !== "ArrowDown") keys.DOWN.pressed = false;
  if (key !== "ArrowRight") keys.RIGHT.pressed = false;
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
