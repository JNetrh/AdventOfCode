import { countBy, flatten, isNaN, isNumber, sum, uniq } from "lodash";
import realData from "./input_1";

const run = () => {
  const symbols = ["*", "+", "=", "%", "-", "#", "@", "/", "&", "$"];
  const sampleData = [
    "467..114..",
    "...*......",
    "..35..633.",
    "......#...",
    "617*......",
    ".....+.58.",
    "..592.....",
    "......755.",
    "...$.*....",
    ".664.598..",
  ];
  const sampleDataX = [".....", ".abcd.", ".j12e.", ".ihgf."];

  const data = realData;

  const isSymbol = (char: string) => {
    if (char === ".") {
      return false;
    }
    if (!isNaN(Number(char))) {
      return false;
    }
    return true;
  };

  const hasSymbol = ({
    x,
    y,
    matrix,
  }: {
    x: number;
    y: number;
    matrix: string[][];
  }): Array<string | undefined> => {
    const neighbors = [
      { LT: matrix?.[x - 1]?.[y - 1] }, // LT
      { T: matrix?.[x - 1]?.[y] }, // T
      { TR: matrix?.[x - 1]?.[y + 1] }, // TR
      { R: matrix?.[x]?.[y + 1] }, // R
      { RD: matrix?.[x + 1]?.[y + 1] }, // RD
      { D: matrix?.[x + 1]?.[y] }, // D
      { LD: matrix?.[x + 1]?.[y - 1] }, // LD
      { L: matrix?.[x]?.[y - 1] }, // L
    ];
    return flatten(neighbors.map(Object.values));
  };

  const matrix = data.map((row) => row.split(""));
  const validNumbers: number[] = [];

  for (let i = 0; i < matrix.length; i++) {
    const element = matrix[i];

    for (let j = 0; j < element.length; j++) {
      const position = element[j];
      const isNumber = !isNaN(Number(position));

      if (isNumber) {
        let tempIndex = j;
        let number = "";
        let numberNeighbors: Array<string | undefined> = [];
        while (!isNaN(Number(element[tempIndex]))) {
          number = `${number}${element[tempIndex]}`;
          const symbolNeighbors = hasSymbol({ x: i, y: tempIndex, matrix });
          numberNeighbors = [...numberNeighbors, ...symbolNeighbors];
          tempIndex++;
        }

        j = tempIndex - 1;

        const hasNeighborSymbol = numberNeighbors.some((neighbor) =>
          symbols.includes(neighbor ?? "")
        );

        if (hasNeighborSymbol) {
          validNumbers.push(Number(number));
        }
      }
    }
  }
  console.log(sum(validNumbers));
};

const run2 = () => {
  const sampleData = [
    "467..114..",
    "...*......",
    "..35..633.",
    "......#...",
    "617*......",
    ".....+.58.",
    "..592.....",
    "......755.",
    "...$.*....",
    ".664.598..",
  ];
  const sampleDataX = ["abc", "h*d", "gfe"];

  const data = sampleData;

  const hasSymbol = ({
    x,
    y,
    matrix,
  }: {
    x: number;
    y: number;
    matrix: string[][];
  }): Array<string | undefined> => {
    const neighbors = [
      { LT: matrix?.[x - 1]?.[y - 1] }, // LT
      { T: matrix?.[x - 1]?.[y] }, // T
      { TR: matrix?.[x - 1]?.[y + 1] }, // TR
      { R: matrix?.[x]?.[y + 1] }, // R
      { RD: matrix?.[x + 1]?.[y + 1] }, // RD
      { D: matrix?.[x + 1]?.[y] }, // D
      { LD: matrix?.[x + 1]?.[y - 1] }, // LD
      { L: matrix?.[x]?.[y - 1] }, // L
    ];
    return flatten(neighbors.map(Object.values));
  };

  const getCount = (arr: (string | number)[]) => {
    if(arr.length === 3 && (isNumber(arr[0]) && !isNumber(arr[1]) && isNumber(arr[2]))) {
        return 2
    }
    if(arr.length === 3 && (isNumber(arr[0]) && !isNumber(arr[1]) && !isNumber(arr[2]))) {
        return 1
    }
    if(arr.length === 3 && (!isNumber(arr[0]) && !isNumber(arr[1]) && isNumber(arr[2]))) {
        return 1
    }
    if(arr.length === 3) {
        return 1
    }
    if(arr.length === 1 && isNumber(arr[0])) {
        return 1
    }
    return 0

  };


  const getNumbers = ({
    neighbors,
    x,
    y,
    matrix,
  }: {
    neighbors: (string | undefined)[];
    x: number;
    y: number;
    matrix: string[][];
  }) => {
    const xd = neighbors.map((n) => (!isNaN(Number(n)) ? Number(n) : "."));
    const top = xd.slice(0, 3);
    const right = xd.slice(3, 4);
    const bottom = xd.slice(4, 7);
    const left = xd.slice(7, 8);

    const count = getCount(top) + getCount(right) + getCount(bottom) + getCount(left);

    return count
  };

  const matrix = data.map((row) => row.split(""));
  const validNumbers: number[] = [];

  for (let i = 0; i < matrix.length; i++) {
    const element = matrix[i];

    for (let j = 0; j < element.length; j++) {
      const position = element[j];
      const isGear = position === "*";

      if (isGear) {
        const symbolNeighbors = hasSymbol({ x: i, y: j, matrix });

        const numbers = getNumbers({
          neighbors: symbolNeighbors,
          x: i,
          y: j,
          matrix,
        });

        console.log(symbolNeighbors);
      }
    }
  }
//   console.log(sum(validNumbers));
};

run2();
