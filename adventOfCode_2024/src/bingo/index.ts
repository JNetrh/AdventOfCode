import { data } from "./input_1";
import { chunk, flatten, random } from "lodash";

import fs from "fs";
import util from "util";

const shuffle = (array: number[]) => {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {
    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return array;
};
const rotate2DArray = (array: string[][]) => {
  let result: string[][] = [];
  array.forEach(function (a, i, aa) {
    a.forEach(function (b, j, bb) {
      result[j] = result[j] || [];
      result[j][aa.length - i - 1] = b;
    });
  });
  return result;
};

const witeRow = async (row: string, fileName: string, newLine = true) => {
  const appendFileAsync = util.promisify(fs.appendFile);
  await appendFileAsync(
    `src/bingo/${fileName}.txt`,
    `${row}${newLine ? "\r\n" : ""}`
  );
};

const pasteHorizontalBorder = (
  char: string,
  special?: string,
  columnWidth = 22,
  isFirst = false
) => {
  const bingoText = `B${char}I${char}N${char}G${char}O`;
  const columnCount = 5;
  let rowLength = columnWidth * columnCount;
  const verticalBorderCount = 6;

  if (isFirst) {
    rowLength = rowLength - bingoText.length;
  }

  let row = Array.from({ length: rowLength + verticalBorderCount }, () => char);

  const bingoIndexStart = random(0, row.length - 1);

  if (isFirst) {
    row = [
      ...row.slice(0, bingoIndexStart - 1),
      ...bingoText.split(""),
      ...row.slice(bingoIndexStart),
      ...(row.length % 2 === 0 ? [] : [char]),
    ];
  }

  if (!special) {
    return row.join("");
  }

  const specials = [
    0,
    columnWidth + 1,
    columnWidth * 2 + 2,
    columnWidth * 3 + 3,
    columnWidth * 4 + 4,
    columnWidth * 5 + 5,
  ];

  return row
    .map((_, index) =>
      specials.includes(index) ? (row[index] = special) : row[index]
    )
    .join("");
};

const centerText = (text: string, isCenter: boolean, columnWidth = 22) => {
  const changedText = isCenter ? `*${text}` : text;
  const textLength = changedText.length;
  const whiteSpaces = columnWidth - textLength;

  const gap = Array.from({ length: whiteSpaces / 2 }, () => " ").join("");

  const mergeWithGap = `${gap}${changedText}${gap}`;

  if (whiteSpaces % 2 === 0) {
    return `${mergeWithGap}|`;
  }

  return `${mergeWithGap} |`;
};

const verticalPadding = async (
  longestString: number,
  fileName: string,
  padding: number
) => {
  for (let i = 0; i < padding; i++) {
    await witeRow(pasteHorizontalBorder(" ", "|", longestString), fileName);
  }
};

const run_1 = async (fileName: string, truncate: boolean, vPadding = 2) => {
  const array = Array.from({ length: 25 }, (_, i) => i + 1);
  if (truncate) {
    fs.truncateSync(`src/bingo/${fileName}.txt`, 0);
  }

  const withSentences = shuffle(array).map((number) => {
    return data[number - 1];
  });

  const splitByNewLine = withSentences.map((sentence) => sentence.split("\n"));

  const longestString = flatten(splitByNewLine).reduce((acc, curr) => {
    if (curr.length > acc) {
      return curr.length;
    }
    return acc;
  }, 0);

  const maxTextRows = splitByNewLine
    .map((rows) => rows.length)
    .sort()
    .reverse()[0];

  const sameLengthArray = splitByNewLine.map((rows) => {
    if (rows.length < maxTextRows) {
      const diff = maxTextRows - rows.length;
      const halfDiff = Math.floor(diff / 2);
      const modulo = diff % 2;
      return [
        ...Array.from({ length: halfDiff }, () => ""),
        ...rows,
        ...Array.from({ length: halfDiff + modulo }, () => ""),
      ];
    }
    return rows;
  });

  const arrayBy5 = chunk(sameLengthArray, 5);

  for (let row = 0; row < arrayBy5.length; row++) {
    const rotate = rotate2DArray(arrayBy5[row]);
    await witeRow(
      pasteHorizontalBorder("-", undefined, longestString, row === 0),
      fileName
    );
    await verticalPadding(longestString, fileName, vPadding);

    for (let i = 0; i < maxTextRows; i++) {
      await witeRow("|", fileName, false);
      for (let j = 0; j < arrayBy5.length; j++) {
        const isCenter = row === 2 && j === 2 && i === 0;
        await witeRow(
          centerText(rotate[i]?.[j] || "", isCenter, longestString),
          fileName,
          false
        );
      }
      await witeRow("", fileName);
    }
    await verticalPadding(longestString, fileName, vPadding);
  }
  await witeRow(pasteHorizontalBorder("-", undefined, longestString), fileName);
};

const createBingo = async (count: number) => {
  for (let i = 0; i < count; i++) {
    // const writeFileAsync = util.promisify(fs.appendFile);
    // await writeFileAsync(`src/bingo/output_${i}.txt`, "");
    await run_1(`bingo`, false, 1);
    // await run_1(`output_${i}`);
  }
};

createBingo(25);
