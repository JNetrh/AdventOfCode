import { flatten, isUndefined, maxBy, sum, trim } from "lodash";

import data from "./input_1";

const run = () => {
  const sampleData = [
    "Game 1: 1 green, 31 blue, 1 red; 3 green, 1 blue, 1 red; 40 green, 3 blue, 1 red; 4 green, 2 blue, 1 red; 3 blue, 3 green",
    "Game 2: 1 green, 1 blue, 1 red; 3 green, 1 blue, 1 red; 1 green, 3 blue, 1 red; 4 green, 2 blue, 1 red; 3 blue, 3 green",
  ];

  const getIsOk = ({ count, color }: { count: number; color: string }) => {
    switch (color) {
      case "red": {
        return count > 12;
      }
      case "green": {
        return count > 13;
      }
      case "blue": {
        return count > 14;
      }
      default:
        throw new Error("wrong color");
    }
  };

  const gameNumbers = data.map((row) => {
    const game = row.split(":");
    const gameNr = Number(game[0].slice(5));
    const set = game[1].split(";");

    const falseSets = set.map((colors) => {
      return trim(colors)
        .split(",")
        .map((setColor) => {
          const setColorSplit = trim(setColor).split(" ");
          const count = Number(setColorSplit[0]);
          const color = setColorSplit[1];

          return getIsOk({ count, color });
        })
        .some((result) => result === true);
    });

    const isSomeSetFalse = falseSets.some((set) => set === true);

    return isSomeSetFalse === true ? 0 : gameNr;
  });

  console.log(sum(gameNumbers));
};

const run2 = () => {
  const sampleData = [
    "Game 1: 1 green, 31 blue, 1 red; 3 green, 1 blue, 1 red; 40 green, 3 blue, 1 red; 4 green, 2 blue, 1 red; 3 blue, 3 green",
    "Game 2: 1 green, 1 blue, 1 red; 3 green, 1 blue, 1 red; 1 green, 3 blue, 1 red; 4 green, 2 blue, 1 red; 3 blue, 3 green",
  ];

  const gameNumbers = data.map((row) => {
    const game = row.split(":");
    const gameNr = Number(game[0].slice(5));
    const set = game[1].split(";");

    const falseSets = set.map((colors) => {
      const set = trim(colors)
        .split(",")
        .map((setColor) => {
          const setColorSplit = trim(setColor).split(" ");
          const count = Number(setColorSplit[0]);
          const color = setColorSplit[1];

          return { count, color };
        });
      return set;
    });

    const red = flatten(falseSets).filter((color) => color.color === "red");
    const green = flatten(falseSets).filter((color) => color.color === "green");
    const blue = flatten(falseSets).filter((color) => color.color === "blue");

    const maxRed = maxBy(red, (row) => row.count);
    const maxGreen = maxBy(green, (row) => row.count);
    const maxBlue = maxBy(blue, (row) => row.count);

    console.log(maxRed, maxGreen, maxBlue);

    if (isUndefined(maxRed) || isUndefined(maxGreen) || isUndefined(maxBlue)) {
      throw new Error("max is undefined");
    }

    return maxRed?.count * maxGreen?.count * maxBlue?.count;

    // console.log(falseSets)
    // console.log("__________________________________________")

    // const isSomeSetFalse = falseSets.some((set) => set === true);

    // return isSomeSetFalse === true ? 0 : gameNr;
  });
  console.log(sum(gameNumbers));
};

run2();
