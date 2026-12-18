import findPath from "./findPath.js";
import generateNextMoves from "./generateNextMoves.js";

test("findPath returns an array with verticy values of shortest path found", () => {
  const visited = new Set();
  const visitedParent = new Map();

  visited.add("0,0");
  visitedParent.set("0,0", null);
  visited.add("2,1");
  visitedParent.set("2,1", "0,0");
  visited.add("1,2");
  visitedParent.set("1,2", "0,0");

  generateNextMoves([2, 1], visited, visitedParent);

  let returnArr = findPath([3, 3], visited, visitedParent);
  console.log(returnArr);

  expect(returnArr.reverse()).toEqual([
    [0, 0],
    [2, 1],
    [3, 3],
  ]);
});

test("findPath returns an array with a single verticy value when we pass it while endPos = startPos", () => {
  const visited = new Set();
  const visitedParent = new Map();

  visited.add("0,0");
  visitedParent.set("0,0", null);

  let returnArr = findPath([0, 0], visited, visitedParent);
  console.log(returnArr);

  expect(returnArr.reverse()).toEqual([[0, 0]]);
});
