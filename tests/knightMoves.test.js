import knightMoves from "../knightMoves.js";

test("knightMoves correctly returns an array with verticy values of shortest path found", () => {
  expect(knightMoves([0, 0], [3, 3])).toEqual([
    [0, 0],
    [1, 2],
    [3, 3],
  ]);
});

test("knightMoves correctly returns an array with verticy values of shortest path found", () => {
  expect(knightMoves([4, 5], [4, 3])).toEqual([
    [4, 5],
    [2, 4],
    [4, 3],
  ]);
});

test("knightMoves returns a single position when startPos equals endPos", () => {
  expect(knightMoves([0, 0], [0, 0])).toEqual([[0, 0]]);
});

test("knightMoves correctly returns an array with verticy values of shortest path found for a larger movement", () => {
  expect(knightMoves([0, 0], [7, 7])).toEqual([
    [0, 0],
    [1, 2],
    [0, 4],
    [1, 6],
    [3, 7],
    [5, 6],
    [7, 7],
  ]);
});

test("knightMoves handles an empty queue correctly", () => {
  expect(() => knightMoves()).toThrow(
    "must provide array for inicial and final vertice in an 8x8 chest board(eg. [x,y])",
  );
});

test("knightMoves handles incorrect verticies input - out of bounds", () => {
  expect(() => knightMoves([2, 5], [-2, 4])).toThrow(
    "verticies must exist withing an 8x8 chest board(eg. [0,0] up to [7,7])",
  );
});

test("knightMoves handles incorrect verticies input - incorrect array lengths", () => {
  expect(() => knightMoves([2, 5], [4])).toThrow(
    "verticies must exist withing an 8x8 chest board(eg. [0,0] up to [7,7])",
  );
});

test("knightMoves handles incorrect verticies input - incorrect typeOf inside array verticies", () => {
  expect(() => knightMoves([2, 5], ["3", "4"])).toThrow(
    "verticies must exist withing an 8x8 chest board(eg. [0,0] up to [7,7])",
  );
});

test("knightMoves handles incorrect verticies input - one of the values not an integer", () => {
  expect(() => knightMoves([2, 5], [3.5, 4])).toThrow(
    "verticies must exist withing an 8x8 chest board(eg. [0,0] up to [7,7])",
  );
});
