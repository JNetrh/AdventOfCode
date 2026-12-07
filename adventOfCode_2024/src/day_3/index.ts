import { flatMap, flattenDeep, sum } from "lodash";
import { data } from "./input_1";

const run_1 = (myData: string) => {
  const matches = flatMap(
    myData.match(/mul\(([0-9]{1,3})\,([0-9]{1,3})\)/g)
  ).map((match) => {
    return match?.replace("mul(", "").replace(")", "").split(",");
  });

  const multiplications = matches.map((match) => {
    return parseInt(match?.[0] || "", 10) * parseInt(match?.[1] || "", 10);
  });

  const summary = sum(multiplications);

  // console.log(summary); // 174336360

  return summary;
};

const run_2 = (myData: string) => {
  const firstSplit = myData.split("don't()");

  const matches = firstSplit
    .filter((chunk) => chunk.includes("do()"))
    .map((chunk) => {
      const chunks = chunk.split("do()");

      // Remove first element because it still belong to don't() after first split
      chunks.shift();

      return chunks;
    });

  const readyString = flattenDeep(matches).join();

  // We have to take into account firstSplit[0] because first in the string is don't() so everything before have to be added
  console.log(run_1(`${firstSplit[0]}${readyString}`)); // 88802350

};

// run_1(data.join());
run_2(data.join());
