import generateNextMoves from "./generateNextMoves.js";
import findPath from "./findPath.js";
import { QueueList } from "./queueList.js";

function knightMoves(startPos, endPos) {
  //logic
  const visited = new Set();
  const visitedParent = new Map();
  visited.add(startPos.toString());
  visitedParent.set(startPos.toString(), null);
  let queue = new QueueList(startPos);
  let shortestPath = findShortestPath(queue.getRootValue(), endPos, queue, visited, visitedParent);

  return shortestPath;
}

const findShortestPath = (startPos, endPos, queue, visited, visitedParent, arr = []) => {
  if (visited.has(endPos.toString())) {
    arr = findPath(endPos, visited, visitedParent).reverse();
  } else {
    let newMoves = generateNextMoves(startPos, visited, visitedParent);
    for (let i = 0; i < newMoves.length; i++) {
      queue.inQueue(newMoves[i]);
    }
    queue.deQueue();
    if (!visited.has(endPos.toString())) {
      findShortestPath(queue.getRootValue(), endPos, queue, visited, visitedParent, arr);
    } else {
      return arr;
    }
  }
};

export default knightMoves;
