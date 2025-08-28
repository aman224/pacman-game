import Player from "./classes/Player.js";
import Sprite from "./classes/Sprite.js";

import { MAZE_OFFSET_X, MAZE_OFFSET_Y, TILE_SIZE } from "./constants.js";
import {
  generateBoundaries,
  rectangularCollisionDetection,
} from "./utils/collisionUtils.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const boundaries = generateBoundaries();
const { background, player } = loadSprites();

initCanvas(background.width(), background.height());

animate();

window.addEventListener("keydown", updatePlayerDirection);

function animate() {
  window.requestAnimationFrame(animate);
  background.render(ctx);
  boundaries.forEach((boundary) => {
    boundary.render(ctx);
  });

  player.update();

  for (let boundary of boundaries) {
    if (rectangularCollisionDetection({ object1: player, object2: boundary })) {
      player.stepBack(boundaries);
      break;
    }
  }

  player.render(ctx);
}

function loadSprites() {
  const mazeImage = new Image();
  mazeImage.src = "../assets/Maze.png";

  const playerImage = new Image();
  playerImage.src = "../assets/PacmanRight.png";

  const background = new Sprite({
    image: mazeImage,
    position: { x: MAZE_OFFSET_X, y: MAZE_OFFSET_Y },
  });

  const player = new Player({
    image: playerImage,
    position: { x: 10 + MAZE_OFFSET_X, y: TILE_SIZE + MAZE_OFFSET_Y },
    frames: { max: 2 },
    boundaries: boundaries,
  });

  return { background: background, player: player };
}

function updatePlayerDirection(e) {
  if (e.key === "ArrowUp") {
    player.setNextDirection("U");
  } else if (e.key === "ArrowLeft") {
    player.setNextDirection("L");
  } else if (e.key === "ArrowDown") {
    player.setNextDirection("D");
  } else if (e.key === "ArrowRight") {
    player.setNextDirection("R");
  }
}

function initCanvas(width, height) {
  canvas.width = width + MAZE_OFFSET_X;
  canvas.height = height + MAZE_OFFSET_Y;
}
