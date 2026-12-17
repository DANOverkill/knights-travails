import generateNextMoves from "./generateNextMoves.js";
import findPath from "./findPath.js";

function knightMoves(startPos, endPos) {
  //logic
  const visited = new Set(startPos.toString());
  const visitedParent = new Map(startPos.toString(), null);

  let array = findPath(endPos);

  //return the amount of moves for the shortest path and every verticy visited to get there
  return array.reverse();
}
