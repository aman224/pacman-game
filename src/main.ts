import GameEngine from "./classes/GameEngine";

const canvas = document.querySelector("canvas");
if (!canvas) throw new Error("Canvas element is not found");

const ctx = canvas.getContext("2d");
if (canvas && ctx) {
  const gameEngine = new GameEngine(canvas, ctx);
  gameEngine.start();

  window.addEventListener("keydown", gameEngine.updatePlayerDirection);
} else {
  throw new Error("Context element is not found. Shutting Down");
}
