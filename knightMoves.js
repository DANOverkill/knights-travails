import generateNextMoves from "./generateNextMoves.js";
import findPath from "./findPath.js";

function knightMoves(startPos, endPos) {
  //logic
  const visited = new Set();
  const visitedParent = new Map();
  visited.add(startPos.toString());
  visitedParent.set(startPos.toString(), null);

  let shortestPath = findShortestPath(startPos, endPos, visited, visitedParent);
  //   console.log(shortestPath);
  //return the amount of moves for the shortest path and every verticy visited to get there
  return shortestPath;
}

const findShortestPath = (startPos, endPos, visited, visitedParent) => {
  if (visited.has(endPos.toString())) {
    let array = findPath(endPos, visited, visitedParent).reverse();
    return array;
  } else {
    let newMovesArray = generateNextMoves(startPos, visited, visitedParent);
    console.log(newMovesArray);
    if (newMovesArray.some((pos) => pos.toString() === endPos.toString())) {
      let array = findPath(endPos, visited, visitedParent).reverse();
      return array;
    } else {
      newMovesArray.forEach((element) => {
        // console.log(element);
        let result = findShortestPath(element, endPos, visited, visitedParent);
        return result;
      });
    }
  }
};

export default knightMoves;
