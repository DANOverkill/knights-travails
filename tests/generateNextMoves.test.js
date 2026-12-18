import generateNextMoves from "../generateNextMoves.js";

test("generateNextMoves adds only vertexes that were not previouslly visited", () => {
  const visited = new Set();
  const visitedParent = new Map();

  visited.add("0,0");
  visitedParent.set("0,0", null);
  visited.add("2,1");
  visitedParent.set("2,1", "0,0");
  visited.add("1,2");
  visitedParent.set("1,2", "0,0");

  generateNextMoves([2, 1], visited, visitedParent);
  generateNextMoves([1, 2], visited, visitedParent);

  expect(visited.has("3,3")).toBe(true);
  expect(visitedParent.get("3,3")).toBe("2,1");
  expect(visitedParent.get("0,4")).toBe("1,2");
  expect(visitedParent.get("4,0")).toBe("2,1");
  expect(visited.has(`3,7`)).toBe(false);
});

test("generateNextMoves returns arrays with all possible next verticies", () => {
  const visited = new Set();
  const visitedParent = new Map();

  visited.add("0,0");
  visitedParent.set("0,0", null);
  visited.add("2,1");
  visitedParent.set("2,1", "0,0");
  visited.add("1,2");
  visitedParent.set("1,2", "0,0");

  expect(generateNextMoves([2, 1], visited, visitedParent)).toEqual([
    [1, 3],
    [3, 3],
    [0, 2],
    [4, 2],
    [4, 0],
  ]);
  expect(generateNextMoves([1, 2], visited, visitedParent)).toEqual([
    [0, 4],
    [2, 4],
    [2, 0],
    [3, 1],
  ]);

  expect(generateNextMoves([2, 1], visited, visitedParent)).toEqual([]);
});

test("generateNextMoves returns an empty array if we call it with the same value again.", () => {
  const visited = new Set();
  const visitedParent = new Map();

  visited.add("0,0");
  visitedParent.set("0,0", null);
  visited.add("2,1");
  visitedParent.set("2,1", "0,0");
  visited.add("1,2");
  visitedParent.set("1,2", "0,0");

  expect(generateNextMoves([2, 1], visited, visitedParent)).toEqual([
    [1, 3],
    [3, 3],
    [0, 2],
    [4, 2],
    [4, 0],
  ]);

  expect(generateNextMoves([2, 1], visited, visitedParent)).toEqual([]);
});
