import type Boundary from "./classes/Boundary";
import Player from "./classes/Player";
import Sprite from "./classes/Sprite";

import { MAZE_OFFSET_X, MAZE_OFFSET_Y, TILE_SIZE } from "./constants";
import { generateBoundaries } from "./utils/collisionUtils";

class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private boundaries: Boundary[];
  private background: Sprite;
  private player: Player;

  constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.boundaries = generateBoundaries();
    this.background = this.loadBackground();
    this.player = this.loadPlayer();
  }

  animate = (): void => {
    window.requestAnimationFrame(this.animate);
    this.background.render(this.ctx);
    this.boundaries.forEach((boundary) => {
      boundary.render(this.ctx);
    });
    this.player.update();
    this.player.render(this.ctx);
  };

  updatePlayerDirection = (e: KeyboardEvent): void => {
    if (e.key === "ArrowUp") {
      this.player.setNextDirection("U");
    } else if (e.key === "ArrowLeft") {
      this.player.setNextDirection("L");
    } else if (e.key === "ArrowDown") {
      this.player.setNextDirection("D");
    } else if (e.key === "ArrowRight") {
      this.player.setNextDirection("R");
    }
  };

  private loadBackground(): Sprite {
    const mazeImage = new Image();
    mazeImage.src = "../assets/Maze.png";

    this.configCanvas(mazeImage.width, mazeImage.height);

    const background = new Sprite({
      image: mazeImage,
      position: { x: MAZE_OFFSET_X, y: MAZE_OFFSET_Y },
    });

    return background;
  }

  private loadPlayer(): Player {
    const playerImage = new Image();
    playerImage.src = "../assets/PacmanRight.png";

    const player = new Player({
      image: playerImage,
      position: { x: 10 + MAZE_OFFSET_X, y: TILE_SIZE + MAZE_OFFSET_Y },
      frames: 2,
      boundaries: this.boundaries,
      velocity: { x: 0, y: 0 },
    });

    return player;
  }

  private configCanvas(width: number, height: number) {
    this.canvas.width = width + MAZE_OFFSET_X;
    this.canvas.height = height + MAZE_OFFSET_Y;
  }
}

const canvas = document.querySelector("canvas");
if (!canvas) throw new Error("Canvas element is not found");

const ctx = canvas.getContext("2d");
if (canvas && ctx) {
  const gameEngine = new GameEngine(canvas, ctx);
  gameEngine.animate();

  window.addEventListener("keydown", gameEngine.updatePlayerDirection);
} else {
  throw new Error("Context element is not found. Shutting Down");
}
