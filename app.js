const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 1024;
canvas.height = 512;

ctx.fillStyle = "white";
ctx.fillRect(0, 0, canvas.width, canvas.height);

const mazeImage = new Image();
mazeImage.src = "./assets/Maze.png";

const playerImage = new Image();
playerImage.src = "./assets/PacmanDown.png";

mazeImage.onload = () => {
  ctx.drawImage(mazeImage, 0, 0);
  ctx.drawImage(
    playerImage,
    0,
    0,
    playerImage.width / 2,
    playerImage.height,
    6,
    6,
    playerImage.width / 2,
    playerImage.height
  );
};
