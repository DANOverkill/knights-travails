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
