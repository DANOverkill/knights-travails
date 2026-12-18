import knightMoves from "./knightMoves.js";

test("knightMoves correctly returns an array with verticy values of shortest path found", () => {
  expect(knightMoves([0, 0], [3, 3])).toEqual([
    [0, 0],
    [1, 2],
    [3, 3],
  ]);
});

test.skip("knightMoves correctly returns an array with verticy values of shortest path found", () => {
  expect(knightMoves([4, 5], [4, 3])).toEqual([
    [2, 6],
    [1, 4],
    [2, 2],
    [4, 3],
  ]);
});
