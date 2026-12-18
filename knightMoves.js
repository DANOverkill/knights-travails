import { QueueList } from "./queueList.js";
import findShortestPath from "./findShortestPath.js";

function knightMoves(startPos, endPos) {
  //return first validations
  if (!Array.isArray(startPos) || !Array.isArray(endPos))
    throw new Error(
      "must provide array for inicial and final vertice in an 8x8 chest board(eg. [x,y])",
    );

  if (!validate(startPos) || !validate(endPos))
    throw new Error("verticies must exist withing an 8x8 chest board(eg. [0,0] up to [7,7])");

  //logic
  const visited = new Set();
  const visitedParent = new Map();
  visited.add(startPos.toString());
  visitedParent.set(startPos.toString(), null);
  let queue = new QueueList(startPos);
  let shortestPath = findShortestPath(queue.getRootValue(), endPos, queue, visited, visitedParent);

  return shortestPath;
}

export default knightMoves;

//validation function
function validate(inputArr) {
  const [x, y] = inputArr;
  let validation =
    typeof x === "number" &&
    typeof y === "number" &&
    inputArr.length === 2 &&
    Number.isInteger(x) &&
    Number.isInteger(y) &&
    x >= 0 &&
    x < 8 &&
    y >= 0 &&
    y < 8;
  return validation;
}
