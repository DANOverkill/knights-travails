import generateNextMoves from "./generateNextMoves.js";
import findPath from "./findPath.js";
import { QueueList } from "./queueList.js";

function knightMoves(startPos, endPos) {
  //logic
  const visited = new Set();
  const visitedParent = new Map();
  visited.add(startPos.toString());
  visitedParent.set(startPos.toString(), null);

  let shortestPath = findShortestPath(startPos, endPos, visited, visitedParent);

  return shortestPath;
}

const findShortestPath = (startPos, endPos, visited, visitedParent) => {
  if (visited.has(endPos.toString())) {
    return findPath(endPos, visited, visitedParent).reverse();
  }

  let newMovesArray = generateNextMoves(startPos, visited, visitedParent);
  console.log(newMovesArray);
  for (let i = 0; i < newMovesArray.length; i++) {
    if (newMovesArray[i].toString() === endPos.toString())
      return findShortestPath(newMovesArray[i], endPos, visited, visitedParent);
    return findShortestPath(newMovesArray[i], endPos, visited, visitedParent);
  }
};

export default knightMoves;
