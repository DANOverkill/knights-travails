import knightMoves from "./knightMoves.js";

function knightMovesOutput(startPos, endPos) {
  const shortestPath = knightMoves(startPos, endPos);
  const length = shortestPath.length - 1;
  console.log("======= start =======");
  console.log(`> knightMoves(${JSON.stringify(startPos)}, ${JSON.stringify(endPos)})`);
  console.log(`=> You made it in ${length} moves! Here's your path:`);

  shortestPath.forEach((element) => {
    console.log(JSON.stringify(element));
  });
  console.log("-------- end --------");
  console.log("");
}

knightMovesOutput([3, 3], [4, 3]);
knightMovesOutput([0, 0], [7, 7]);
knightMovesOutput([0, 0], [3, 3]);
