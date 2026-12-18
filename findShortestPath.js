import generateNextMoves from "./generateNextMoves.js";
import findPath from "./findPath.js";

const findShortestPath = (startPos, endPos, queue, visited, visitedParent, arr = []) => {
  if (visited.has(endPos.toString())) {
    arr = findPath(endPos, visited, visitedParent).reverse();
    console.log(arr);
    return arr;
  } else {
    let newMoves = generateNextMoves(startPos, visited, visitedParent);
    for (let i = 0; i < newMoves.length; i++) {
      queue.inQueue(newMoves[i]);
    }
    queue.deQueue();
    return findShortestPath(queue.getRootValue(), endPos, queue, visited, visitedParent, arr);
  }
};

export default findShortestPath;
