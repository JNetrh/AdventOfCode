import { data } from "./input_1";

const abs = (value: number) => {
  if (value < 0) {
    return value * -1;
  }

  return value;
};

// const data = [
//   [1, 2, 3, 4, 5],
//   [10, 9, 8],
//   [1, 1, 2, 3, 4, 5],
//   [1, 1, 2, 3, 3, 4, 5],
//   [20, 20, 21],
// ];

const isValid = (row: number[]) => {
  let index = 0;
  let isIncreasing = true;
  let isDecreasing = true;
  for (const cell of row) {
    const current = cell;
    const next = row[index + 1];

    if (!next) {
      continue;
    }

    if (abs(current - next) >= 4) {
      isIncreasing = false;
      isDecreasing = false;
    }

    if (current >= next) {
      isIncreasing = false;
    }

    if (current <= next) {
      isDecreasing = false;
    }

    index++;
  }

  return { isIncreasing, isDecreasing };
};

const run_1 = () => {
  let count_increase = 0;
  let count_decrease = 0;
  for (const row of data) {
    const { isDecreasing, isIncreasing } = isValid(row);

    if (isIncreasing) {
      count_increase++;
    }

    if (isDecreasing) {
      count_decrease++;
    }
  }
  console.log(count_increase + count_decrease); //326
};

const omitOneCell = (row: any[]): any[][] => {
  const result: any[][] = [];
  for (let i = 0; i < row.length; i++) {
    const newRow = [...row.slice(0, i), ...row.slice(i + 1)];
    result.push(newRow);
  }
  return result;
};

const run_2 = () => {
  let count_increase = 0;
  let count_decrease = 0;

  for (const row of data) {
    const errorCases = omitOneCell(row);

    const options = errorCases.map((errorCase) => {
      return isValid(errorCase);
    });

    console.log(options.filter((option) => !option.isIncreasing))
    console.log(options.filter((option) => !option.isDecreasing))
    const isIncreasing = options.some((option) => option.isIncreasing);
    const isDecreasing = options.some((option) => option.isDecreasing);

    if (isIncreasing) {
      count_increase++;
    }

    if (isDecreasing) {
      count_decrease++;
    }
  }
  console.log(count_increase + count_decrease);
};

run_2();

