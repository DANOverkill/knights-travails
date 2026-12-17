import knightMoves from "./knightMoves.js";

test("knightMoves correctly returns an array with verticy values of shortest path found", () => {
  expect(knightMoves([0, 0], [3, 3])).toEqual([
    [0, 0],
    [2, 1],
    [3, 3],
  ]);
});
