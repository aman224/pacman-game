import { TILE_SIZE } from "../constants.js";

export default class Boundary {
  static width = TILE_SIZE;
  static height = TILE_SIZE;

  constructor({ position }) {
    this.position = position;
    this.width = TILE_SIZE;
    this.height = TILE_SIZE;
  }

  render(ctx) {
    ctx.fillStyle = "red";
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
  }
}
