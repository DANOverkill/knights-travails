import { ListNode, QueueList } from "./queueList.js";
import findPath from "./findPath.js";
import generateNextMoves from "./generateNextMoves.js";

test("ListNode works with arrays", () => {
  let newNode = new ListNode([0, 0]);

  expect(newNode.getValue()).toEqual([0, 0]);
});

test("ListNode works with nested arrays", () => {
  let newNode = new ListNode([
    [1, 2],
    [2, 1],
  ]);

  expect(newNode.getValue()).toEqual([
    [1, 2],
    [2, 1],
  ]);
});

test("Queue list adds a new set of next moves properly", () => {
  //this would run at iniciationof knighMoves
  const visited = new Set();
  const visitedParent = new Map();

  visited.add("0,0");
  visitedParent.set("0,0", null);
  let queue = new QueueList([0, 0]);

  /* this is where we will test the queue
first we generate next moves as we would in knighmoves,
but unlike in our current implementation we can run these 
as we pass the result into the queue*/
  let newMoves = generateNextMoves([0, 0], visited, visitedParent);
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();

  // we could continueoully feed new moves into the queue list
  newMoves = generateNextMoves(queue.getRootValue(), visited, visitedParent);
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();

  /*this would be the last part before we are done running it over the 
  second level. which means that the queue should contain all possible
  moves from the first 2 availabe moves [2,1] and [1,2]
  */
  newMoves = generateNextMoves(queue.getRootValue(), visited, visitedParent);
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();
  expect(queue.print()).toBe(
    "([0,4]) --> ([2,4]) --> ([2,0]) --> ([3,3]) --> ([3,1]) --> ([1,3]) --> ([0,2]) --> ([4,2]) --> ([4,0]) --> null",
  );
});

test("Queue list adds a new set of next moves properly, starting from the middle of the board", () => {
  //this would run at iniciationof knighMoves
  // in this test we are tryinf to get from [4, 5] to [4, 3]
  // in this case we are also adding a function to check for whethere
  // the final position has been added to the list
  const checkQueue = (value, obj) => {
    if (obj.getNode(value)) {
      let arr = findPath(obj.getNode(value).node, visited, visitedParent);
      return arr;
    }
    return false;
  };
  const visited = new Set();
  const visitedParent = new Map();

  visited.add("4,5");
  visitedParent.set("4,5", null);
  let queue = new QueueList([4, 5]);

  /* this is where we will test the queue
first we generate next moves as we would in knighmoves,
but unlike in our current implementation we can run these 
as we pass the result into the queue*/
  let newMoves = generateNextMoves(
    queue.getRootValue(),
    visited,
    visitedParent,
  );
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();

  // we could continueoully feed new moves into the queue list
  newMoves = generateNextMoves(queue.getRootValue(), visited, visitedParent);
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();

  // we could continueoully feed new moves into the queue list
  newMoves = generateNextMoves(queue.getRootValue(), visited, visitedParent);
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();

  // we could continueoully feed new moves into the queue list
  newMoves = generateNextMoves(queue.getRootValue(), visited, visitedParent);
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();

  // we could continueoully feed new moves into the queue list
  newMoves = generateNextMoves(queue.getRootValue(), visited, visitedParent);
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();

  // we could continueoully feed new moves into the queue list
  newMoves = generateNextMoves(queue.getRootValue(), visited, visitedParent);
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();
  expect(checkQueue([4, 3], queue)).toBe(false);

  /*this would be where we see the list of moves that contains the [4,3] verticy.
   */
  newMoves = generateNextMoves(queue.getRootValue(), visited, visitedParent);
  for (let i = 0; i < newMoves.length; i++) {
    queue.inQueue(newMoves[i]);
  }
  queue.deQueue();
  expect(checkQueue([4, 3], queue).reverse()).toEqual([
    [4, 5],
    [2, 4],
    [4, 3],
  ]);
});
