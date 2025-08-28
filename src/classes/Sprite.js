export default class Sprite {
  constructor({ image, position, frames = { max: 1 } }) {
    this.image = image;
    this.position = position;
    this.frames = frames;

    this.image.onload = () => {
      this.width = this.image.width / this.frames.max;
      this.height = this.image.height;
    };
  }

  render(ctx) {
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

  width() {
    return this.image.width;
  }

  height() {
    return this.image.height;
  }
}
