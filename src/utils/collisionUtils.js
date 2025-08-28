import { MAP_WIDTH, MAZE_OFFSET_X, MAZE_OFFSET_Y } from "../constants.js";
import { collisions } from "../../data/collisions.js";
import Boundary from "../classes/Boundary.js";

// export function rectangularCollisionDetection(object1, object2) {
//   return (
//     object1.position.x + object1.width > object2.position.x &&
//     object1.position.x < object2.position.x + object2.width &&
//     object1.position.y < object2.position.y + object2.height &&
//     object1.position.y + object1.height > object2.position.y
//   );
// }

export function rectangularCollisionDetection({ object1, object2 }) {
  return (
    object1.position.x + object1.width > object2.position.x &&
    object1.position.x < object2.position.x + object2.width &&
    object1.position.y < object2.position.y + object2.height &&
    object1.position.y + object1.height > object2.position.y
  );
}

export function generateBoundaries() {
  const collisionsMap = [];
  for (let i = 0; i < collisions.length; i += MAP_WIDTH) {
    collisionsMap.push(collisions.slice(i, i + MAP_WIDTH));
  }

  const boundaries = [];
  collisionsMap.forEach((row, i) => {
    row.forEach((boundaryData, j) => {
      if (boundaryData === 10547) {
        boundaries.push(
          new Boundary({
            position: {
              x: j * Boundary.width + MAZE_OFFSET_X,
              y: i * Boundary.height + MAZE_OFFSET_Y,
            },
          })
        );
      }
    });
  });

  return boundaries;
}
