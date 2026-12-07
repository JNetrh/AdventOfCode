import data from './input_4';

const splitArrayByChunks = (array: number[][]) => {
  const chunkSize = 2;
  const buffer = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    const chunk = array.slice(i, i + chunkSize);
    buffer.push(chunk);
  }
  return buffer;
};

const findFullyContainedOverlap = ([first, second]: number[][]): number => {
  const a = first[0];
  const b = first[1];
  const x = second[0];
  const y = second[1];

  if (a <= x && b >= y) {
    return 1;
  }
  if (x <= a && y >= b) {
    return 1;
  }

  return 0;
};

const findPartiallyContainedOverlap = ([first, second]: number[][]): number => {
  const a = first[0];
  const b = first[1];
  const x = second[0];
  const y = second[1];

  if (findFullyContainedOverlap([first, second]) === 1) {
    return 1;
  }

  if (a < x && x < b) {
    return 1;
  }

  if (a < x && b === x) {
    return 1;
  }

  if (x < a && a < y) {
    return 1;
  }

  if (x < a && y === a) {
    return 1;
  }

  return 0;
};

const run = () => {
  const pairs = splitArrayByChunks(data);
  const fullOverlap = pairs.map(findFullyContainedOverlap);
  const partialOverlap = pairs.map(findPartiallyContainedOverlap);

  const sumFull = fullOverlap.reduce((partialSum, a) => partialSum + a, 0);
  const sumPartial = partialOverlap.reduce((partialSum, a) => partialSum + a, 0);
  console.log(sumFull, sumPartial);
};

run();
