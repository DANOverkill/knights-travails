function generateNextMoves(currentPos, visited, visitedParent) {
  const [x, y] = currentPos;
  const nextMoves = [
    [x - 1, y + 2],
    [x - 1, y - 2],
    [x + 1, y + 2],
    [x + 1, y - 2],
    [x - 2, y + 1],
    [x - 2, y - 1],
    [x + 2, y + 1],
    [x + 2, y - 1],
  ];

  let newPositionsArr = [];

  for (const [nextX, nextY] of nextMoves) {
    const inBoard = nextX >= 0 && nextX < 8 && nextY >= 0 && nextY < 8;
    if (inBoard && !visited.has(`${nextX},${nextY}`)) {
      visited.add(`${nextX},${nextY}`);
      visitedParent.set(`${nextX},${nextY}`, `${x},${y}`);
      newPositionsArr.push([nextX, nextY]);
    }
  }
  return newPositionsArr;
}

export default generateNextMoves;
