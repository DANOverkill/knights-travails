const findPath = (endPos, visited, visitedParent, arr = []) => {
  if (visitedParent.get(endPos.toString()) === null) {
    let currentPos = visited.values().next().value;
    arr.push(currentPos.split(",").map(Number));
    return arr;
  }
  let currentVerticy = endPos;
  let previousVeticy = visitedParent.get(endPos.toString());
  arr.push(currentVerticy);
  return findPath(
    previousVeticy.split(",").map(Number),
    visited,
    visitedParent,
    arr,
  );
};

export default findPath;
