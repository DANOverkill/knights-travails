# TOP Project: Knights Travail

For this project, you’ll need to use a graph, a data structure that’s similar (but not identical) to a binary tree.

Given enough turns, a knight on a standard 8x8 chess board can move from any square to any other square. Its basic move is two steps forward and one step to the side or one step forward and two steps to the side. It can face any direction.

The goal is to traverse the the chessboard to find the shortest route between two nodes, the start and end positions.

## Table of Content

[Running the Driver ](#running-the-driver)

[Project Instructions](#project-instructions)

[Multiple shortest paths](#multiple-shortest-paths)

[NPM Packages and Scripts](#npm-packages-and-scripts)

## Running the Driver

In order to run the driver to see example output use terminal to navigate to project folder, then run:

```bash
node main.js
```

# Project Instructions

Your task is to build a function `knightMoves` that shows the shortest possible way to get from one square to another by outputting all squares the knight will stop on along the way.

You can think of the board as having 2-dimensional coordinates. Calling your function would therefore look like:
`knightMoves([0,0],[1,2]) // returns [[0,0],[1,2]]`

> ## Multiple shortest paths
>
> Sometimes there is more than one fastest path. Examples of this are shown below. Any answer is correct as long as it follows the rules >and gives the shortest possible path.
>
> - `knightMoves([0,0],[3,3])` may return `[[0,0],[2,1],[3,3]]` or `[[0,0],[1,2],[3,3]]`.
> - `knightMoves([3,3],[0,0])` may return `[[3,3],[2,1],[0,0]]` or `[[3,3],[1,2],[0,0]]`.
> - `knightMoves([0,0],[7,7])` may return `[[0,0],[2,1],[4,2],[6,3],[4,4],[6,5],[7,7]]` or `[[0,0],[2,1],[4,2],[6,3],[7,5],[5,6],[7,7]]` or other >possible shortest paths.

1. Think very carefully about the problem before diving into or even thinking about any code. The task is to find the shortest number of moves required (via any valid path), so think about it and break it down in plain English first. Simplify the context if you need to. Start with finding problems then thinking about appropriate solutions for them, don’t try to start with structures or algorithms before looking for ways to use them.
2. Think about the rules of the board and knight, and make sure to follow them.
3. From every square, multiple moves are possible. Choose a data structure that will allow you to work with them. Don’t allow any moves to go off the board.
4. Both DFS and BFS are viable here, though think carefully about how each of them work. One of them will require you to handle the possibility of getting stuck in an endless cycle.
5. Use the chosen search algorithm to find the shortest path between the starting square (or node) and the ending square. Output what that full path looks like, e.g.:

> ```javascript
> > knightMoves([3,3],[4,3])
> => You made it in 3 moves!  Here's your path:
>   [3, 3]
>   [4, 5]
>   [2, 4]
>   [4, 3]
> ```

## NPM Packages and Scripts

### Install dependencies

From the project directory, run:

```bash
npm install
```

### Available npm scripts

Run Jest tests:

```bash
npm run test
```

Run Jest in watch mode:

```bash
npm run watch
```

Run ESLint:

```bash
npm run lint
```

Format files with Prettier:

```bash
npm run format
```
