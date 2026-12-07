import { sum } from "lodash";
import { data } from "./input_1";

const data_ = [
  "MMMSXXMASM",
  "MSAMXMSMSA",
  "AMXSXMAAMM",
  "MSAMASMSMX",
  "XMASAMXAMM",
  "XXAMMXXAMA",
  "SMSMSASXSS",
  "SAXAMASAAA",
  "MAMMMXMMMM",
  "MXMXAXMASX",
];

// const dd = [
//   "....XXMAS.",
//   ".SAMXMS...",
//   "...S..A...",
//   "..A.A.MS.X",
//   "XMASAMX.MM",
//   "X.....XA.A",
//   "S.S.S.S.SS",
//   ".A.A.A.A.A",
//   "..M.M.M.MM",
//   ".X.X.XMASX",
// ];
const dd = [
  ".M.S......",
  "..A..MSMS.",
  ".M.S.MAA..",
  "..A.ASMSM.",
  ".M.S.M....",
  "..........",
  "S.S.S.S.S.",
  ".A.A.A.A..",
  "M.M.M.M.M.",
  "..........",
];

const splitRows = (row: string) => row.split("");
const joinRows = (row: string[]) => row.join("");

const expandArrayByFourOnEachSide = (array: string[][]) => {
  const expanded = array.map((row) => {
    return [".", ".", ".", ".", ...row, ".", ".", ".", "."];
  });
  return expanded;
};

const shiftRowRight = (row: string[]) => {
  const last = row[row.length - 1];
  return [last, ...row.slice(0, row.length - 1)];
};

const shiftRowLeft = (row: string[]) => {
  const first = row[0];
  return [...row.slice(1, row.length), first];
};

const shiftChunkRight = (array: string[][]) => {
  const row1 = array[0];
  const row2 = shiftRowRight(array[1]);
  const row3 = shiftRowRight(shiftRowRight(array[2]));
  const row4 = shiftRowRight(shiftRowRight(shiftRowRight(array[3])));

  return [row1, row2, row3, row4];
};

const shiftChunkLeft = (array: string[][]) => {
  const row1 = array[0];
  const row2 = shiftRowLeft(array[1]);
  const row3 = shiftRowLeft(shiftRowLeft(array[2]));
  const row4 = shiftRowLeft(shiftRowLeft(shiftRowLeft(array[3])));

  return [row1, row2, row3, row4];
};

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

const countXmas = (array: string[]) => {
  // console.log(array);
  const count = array.reduce((acc, row, index) => {
    const count = row.match(/XMAS/g);
    if (count) {
      return count.length + acc;
    }
    return acc;
  }, 0);

  return count;
};

const possibles = (array: string[]) => {
  const horizontal = array;
  const horizontalReversed = array
    .map(splitRows)
    .map((row) => row.reverse())
    .map(joinRows);
  const vertical = rotate2DArray(array.map(splitRows)).map(joinRows);
  const verticalReversed = rotate2DArray(array.map(splitRows))
    .map((row) => row.reverse())
    .map(joinRows);

  const possibles = [
    countXmas(horizontal),
    countXmas(horizontalReversed),
    countXmas(vertical),
    countXmas(verticalReversed),
  ];

  return possibles;
};

const verticalPossibles = (array: string[]) => {
  const expanded = expandArrayByFourOnEachSide(
    array.map(splitRows)
  );

  let possibles = 0;

  for (let index = 0; index < expanded.length; index++) {
    const row1 = expanded[index];
    const row2 = expanded[index + 1];
    const row3 = expanded[index + 2];
    const row4 = expanded[index + 3];

    if (!row4 || !row3 || !row2 || !row1) {
      break;
    }

    const shiftedLeft = shiftChunkLeft([row1, row2, row3, row4]);
    const shiftedRight = shiftChunkRight([row1, row2, row3, row4]);

    const rotatedLeft = rotate2DArray(shiftedLeft).map(joinRows);
    const rotatedLeftReversed = rotate2DArray(shiftedLeft)
      .map((row) => row.reverse())
      .map(joinRows);
    const rotatedRight = rotate2DArray(shiftedRight).map(joinRows);
    const rotatedRightReversed = rotate2DArray(shiftedRight)
      .map((row) => row.reverse())
      .map(joinRows);

    const counted = [
      countXmas(rotatedLeft),
      countXmas(rotatedLeftReversed),
      countXmas(rotatedRight),
      countXmas(rotatedRightReversed),
    ];

    possibles = possibles + sum(counted);
  }
  return possibles;
};

const run_1 = (myData: string[]) => {
  const regularPossibles = sum(possibles(myData));
  const badPossibles = verticalPossibles(myData);

  console.log(regularPossibles, badPossibles);

  console.log(regularPossibles + badPossibles); // 2496
};

const run_2 = (rawData: string[]) => {
  const myData = rawData.map(splitRows);

  let count = 0;

  for (let i = 0; i < myData.length; i++) {
    const row = myData[i];
    for (let j = 0; j < row.length; j++) {
      const middle = row[j];

      if (middle !== "A") {
        continue;
      }
      const TL = myData[i - 1]?.[j - 1];
      const TR = myData[i - 1]?.[j + 1];
      const BL = myData[i + 1]?.[j - 1];
      const BR = myData[i + 1]?.[j + 1];

      if (!TL || !TR || !BL || !BR) {
        continue;
      }

      if(TL === "M" && BL === "S" && BR === "S" && TR === "M") {
        count++;
        continue;
      }

      if(TL === "M" && BL === "M" && BR === "S" && TR === "S") {
        count++;
        continue;
      }

      if(TL === "S" && BL === "M" && BR === "M" && TR === "S") {
        count++;
        continue;
      }

      if(TL === "S" && BL === "S" && BR === "M" && TR === "M") {
        count++;
        continue;
      }
    }
  }
  console.log(count); // 1967

  // 363 too low
};

run_2(data);
