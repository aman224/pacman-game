import { TILE_SIZE } from "../constants";
import type { Coordinates } from "../types";
import { rectangularCollisionDetection } from "../utils/collisionUtils";
import type Boundary from "./Boundary";

import Sprite, { type SpriteConstructor } from "./Sprite";

interface PlayerConstructor extends SpriteConstructor {
  boundaries?: Boundary[];
  velocity: Coordinates;
}

export default class Player extends Sprite {
  private velocity: Coordinates;
  private direction: string | null;
  private boundaries: Boundary[];
  private nextDirection: string | null;

  constructor({
    boundaries = [],
    velocity = { x: 0, y: 0 },
    ...options
  }: PlayerConstructor) {
    super(options);

    this.velocity = velocity;
    this.direction = "R";
    this.boundaries = boundaries;
    this.nextDirection = null;
  }

  update() {
    if (this.nextDirection && this.isAlignedWithGrid()) {
      this.tryChangeDirection();
    }
    if (this.collisionDetected()) {
      this.velocity.x = 0;
      this.velocity.y = 0;
    }
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;
  }

  tryChangeDirection() {
    const originalDirection = this.direction;
    this.direction = this.nextDirection;
    this.updateVelocity();

    if (this.collisionDetected()) {
      this.direction = originalDirection;
      this.updateVelocity();
    } else {
      this.nextDirection = null;
    }
  }

  collisionDetected() {
    for (const boundary of this.boundaries) {
      if (
        rectangularCollisionDetection({
          object1: {
            ...this,
            position: {
              x: this.position.x + this.velocity.x,
              y: this.position.y + this.velocity.y,
            },
          },
          object2: boundary,
        })
      ) {
        return true;
      }
    }
    return false;
  }

  updateVelocity() {
    switch (this.direction) {
      case "U":
        this.velocity.x = 0;
        this.velocity.y = -TILE_SIZE / 4;
        break;
      case "L":
        this.velocity.x = -TILE_SIZE / 4;
        this.velocity.y = 0;
        break;
      case "D":
        this.velocity.x = 0;
        this.velocity.y = TILE_SIZE / 4;
        break;
      case "R":
        this.velocity.x = TILE_SIZE / 4;
        this.velocity.y = 0;
        break;
    }
  }

  isAlignedWithGrid() {
    return (
      this.position.x % TILE_SIZE === 0 && this.position.y % TILE_SIZE === 0
    );
  }

  setNextDirection(direction: string | null) {
    this.nextDirection = direction;
  }
}
