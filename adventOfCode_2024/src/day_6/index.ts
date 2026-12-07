// import { data } from "./input_1";

const data = [
  "....#.....",
  ".........#",
  "..........",
  "..#.......",
  ".......#..",
  "..........",
  ".#..^.....",
  "........#.",
  "#.........",
  "......#...",
];

// [
//   '....#.....',
//   '....XXXXX#',
//   '....X...X.',
//   '..#.X...X.',
//   '..XXXXX#X.',
//   '..X.X.X.X.',
//   '.#XXXXXXX.',
//   '.XXXXXXX#.',
//   '#XXXXXXX..',
//   '......#...'
// ]

const rotate2DArray = (array: string[][]) => {
  let result: string[][] = [];
  // array.forEach(function (a, i, aa) {
  //   a.forEach(function (b, j, bb) {
  //     result[bb.length - j - 1] = result[bb.length - j - 1] || [];
  //     result[bb.length - j - 1][i] = b;
  //   });
  // });
  array.forEach(function (a, i, aa) {
    a.forEach(function (b, j, bb) {
      result[j] = result[j] || [];
      result[j][aa.length - i - 1] = b;
    });
  });
  return result;
};

const isTrueEnd = (
  row: string[],
  index: number,
  direction: "left" | "right" | "top" | "bottom"
) => {
  let cutRow: string[] = [];

  if (direction === "left") {
    cutRow = row.slice(0, index);
    console.log(row, cutRow, index, direction);
    return !cutRow.some((r) => r === ".");
  }
  if (direction === "right") {
    cutRow = row.slice(index, row.length);
    console.log(row, cutRow, index, direction);
    return !cutRow.some((r) => r === ".");
  }
  if (direction === "bottom") {
    cutRow = row.slice(0, index);
    console.log(row, cutRow, index, direction);
    return !cutRow.some((r) => r === ".");
  }
  if (direction === "top") {
    cutRow = row.slice(index, row.length);
    console.log(row, cutRow, index, direction);
    return !cutRow.some((r) => r === ".");
  }
};

const wait = (ms: number) => new Promise((res) => setTimeout(res, ms));

const getNextDirection = (
  nextTileValue: string,
  currentDirection: "left" | "right" | "top" | "bottom"
): "left" | "right" | "top" | "bottom" => {
  if (nextTileValue !== "#") {
    return currentDirection;
  }
  switch (currentDirection) {
    case "left": {
      return "top";
    }
    case "right": {
      return "bottom";
    }
    case "top": {
      return "right";
    }
    case "bottom": {
      return "left";
    }
    default: {
      return currentDirection;
    }
  }
};

const isLoop = () => {};

const getNextTile = async (
  [x, y]: number[],
  previousCoordinates: number[],
  area: string[][],
  direction: "left" | "right" | "top" | "bottom"
): Promise<string> => {
  const currentTile = area[y][x];
  let nextTile = null;
  let newCoordinates = [x, y];
  switch (direction) {
    case "left": {
      newCoordinates = [x - 1, y];
      nextTile = area[y]?.[x - 1];
      break;
    }
    case "right": {
      newCoordinates = [x + 1, y];
      nextTile = area[y]?.[x + 1];
      break;
    }
    case "top": {
      newCoordinates = [x, y - 1];
      nextTile = area[y - 1]?.[x];
      break;
    }
    case "bottom": {
      newCoordinates = [x, y + 1];
      nextTile = area[y + 1]?.[x];
      break;
    }
    default: {
      console.log(direction);
      nextTile = currentTile;
      throw new Error("Invalid direction");
    }
  }

  if (!nextTile) {
    area[y][x] = "X";
    return "FINISHED";
  }
  // console.log(`${area.map((a) => a.join("")).join("\n")}\n`);

  const nextDirection = getNextDirection(nextTile, direction);

  if (
    currentTile === "|" &&
    (nextDirection === "top" || nextDirection === "bottom")
  ) {
    area[y][x] = "|";
  } else if (
    currentTile === "-" &&
    (nextDirection === "right" || nextDirection === "left")
  ) {
    area[y][x] = "-";
  } else if (nextDirection === direction) {
    if (previousCoordinates[0] === x && previousCoordinates[1] === y) {
      area[y][x] = "+";
    } else if (nextDirection === "left" || nextDirection === "right") {
      area[y][x] = "-";
    } else {
      area[y][x] = "|";
    }
  } else {
    area[y][x] = "+";
  }

  // isLoop(nextTile,nextDirection);

  if (
    (nextTile === "|" || nextTile === "+") &&
    (nextDirection === "top" || nextDirection === "bottom")
  ) {
    return "LOOP";
    // const rotatedArea = rotate2DArray(area);
    // if (isTrueEnd(rotatedArea[x], y, direction)) {
    //   return "LOOP";
    // }
  }
  if (
    (nextTile === "-" || nextTile === "+") &&
    (nextDirection === "right" || nextDirection === "left")
  ) {
    return "LOOP";
    // if (isTrueEnd(area[y], x, direction)) {
    //   return "LOOP";
    // }
  }

  await wait(0);

  if (nextTile === "#") {
    return getNextTile([x, y], [x, y], area, nextDirection);
  }
  return getNextTile(newCoordinates, [x, y], area, direction);
};

const run_1 = async (area: string[][]) => {
  const move = async (
    [x, y]: number[],
    area: string[][],
    direction: "left" | "right" | "top" | "bottom"
  ) => {
    const nextTile = await getNextTile([x, y], [0, 0], area, direction);
    // if (nextTile ===  "LOOP") {
    //   const result = area
    //     .map((a) => a.join(""))
    //     .join("")
    //     .split("")
    //     .filter((a) => a === "X").length;
    //   const resultPrint = area.map((a) => a.join("")).join("\n");
    //   console.log(resultPrint, nextTile, result);
    // }

    return nextTile;
  };

  return move([4, 6], area, "top");
  // move([37, 43], area, "top");
};

// const find = () => {
//   const area = data.map((d) => d.split(""));

//   for (let i = 0; i < area.length; i++) {
//     const row = area[i];
//       for (let j = 0; j < row.length; j++) {
//         const element = row[j];

//         if (element === "^") {
//           console.log(i,j)
//           // run_1(area, [j, i]);
//         }

//       }
//   }
// }

// find();

const run_2 = async () => {
  let finishCount = 0;
  let loopCount = 0;
  for (let i = 0; i < data.length; i++) {
    const row = data[i];
    for (let j = 0; j < row.length; j++) {
      if (data[i][j] === "^") {
        continue;
      }
      const area = data.map((d) => d.split(""));

      area[i][j] = "#";

      const result = await run_1(area);

      if (result === "FINISHED") {
        finishCount++;
      }
      if (result === "LOOP") {
        area[i][j] = "X";
        const resultPrint = area.map((a) => a.join("")).join("\n");
        console.log(`${resultPrint}\n`);
        loopCount++;
      }
    }
  }
  console.log(finishCount, loopCount);
};

// run_1(data.map((d) => d.split("")));
run_2();
