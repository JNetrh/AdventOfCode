import { sum } from "lodash";
import { data } from "./input_1";

const run_1 = () => {
  const left = data.map((chunk) => chunk[0]).sort((a, b) => a - b);
  const right = data.map((chunk) => chunk[1]).sort((a, b) => a - b);

  const differences = [];

  for (let index = 0; index < left.length; index++) {
    const difference = left[index] - right[index];

    if (difference < 0) {
      differences.push(difference * -1);

      continue;
    }
    differences.push(difference);
  }

  const result = sum(differences);

  console.log(result);
};

const run_2 = () => {
  const left = data.map((chunk) => chunk[0]);
  const right = data.map((chunk) => chunk[1]);

  const differences = [];

  for (let index = 0; index < left.length; index++) {
    const currentLeft = left[index];
    const countInRight = right.filter((value) => value === currentLeft).length;

    differences.push(currentLeft * countInRight);
  }
  const result = sum(differences);
  console.log(result);
};

run_2();
