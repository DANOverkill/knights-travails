import { QueueList } from "./queueList.js";
import findShortestPath from "./findShortestPath.js";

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

export default knightMoves;
