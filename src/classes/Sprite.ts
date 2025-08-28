import type { Coordinates } from "../types";

export interface SpriteConstructor {
  image: HTMLImageElement;
  position: Coordinates;
  frames?: number;
}

export default class Sprite {
  private image: HTMLImageElement;
  public position: Coordinates;
  private frames: number;
  public width: number = 0;
  public height: number = 0;

  constructor({ image, position, frames = 1 }: SpriteConstructor) {
    this.image = image;
    this.position = position;
    this.frames = frames;

    image.onload = () => {
      this.width = this.image.width / this.frames;
      this.height = this.image.height;
    };
  }

  render(ctx: CanvasRenderingContext2D) {
    ctx.drawImage(
      this.image,
      0,
      0,
      this.image.width / this.frames,
      this.image.height,
      this.position.x,
      this.position.y,
      this.image.width / this.frames,
      this.image.height
    );
  }

  getImageWidth() {
    return this.image.width;
  }

  getImageHeight() {
    return this.image.height;
  }

  getFrameWidth() {
    return this.width;
  }

  getFrameHeight() {
    return this.height;
  }

  x() {
    return this.position.x;
  }

  y() {
    return this.position.y;
  }
}
