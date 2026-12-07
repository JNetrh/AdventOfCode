import fs from 'fs';

const splitArrayByChunks = (array: number[][]) => {
  const chunkSize = 2;
  const buffer = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    const chunk = array.slice(i, i + chunkSize);
    buffer.push(chunk);
  }
  return buffer;
};

const recursion = (
  { left, right, origL, origR }: { left: number[]; right: number[]; origL: number[]; origR: number[] },
  index_main: number,
  index_inner: number,
  i: number
): boolean => {
  if (index_main > 6) {
    return false;
  }
  const l = left[index_inner];
  const r = right[index_inner];

  // left si ran out of items -> true
  if (l === undefined && r !== undefined) {
    console.log('1', { left, right, l, r, index_main, i });
    return true;
  }
  if (l !== undefined && r === undefined) {
    console.log('2', { left, right, l, r, index_main, i });
    return false;
  }
  if (l === undefined && r == undefined) {
    console.log('3', { left, right, l, r, index_main, i });
    index_inner = 0;
    return recursion({ left: origL, right: origR, origL, origR }, index_main + 1, index_inner + 1, i);
  }

  if ((Number.isInteger(l), Number.isInteger(r))) {
    if (l < r) {
      console.log('4', { left, right, l, r, index_main, i });
      return true;
    }
    if (l > r) {
      console.log('5', { left, right, l, r, index_main, i });
      return false;
    }

    if (l === r) {
      console.log('6', { left, right, l, r, index_main, i });

      return recursion({ left, right, origL, origR }, index_main + 1, index_inner + 1, i);
    }
  }

  if (Array.isArray(l) && Array.isArray(r)) {
    console.log('7', { left, right, l, r, index_main, i });
    return recursion({ left: l, right: r, origL, origR }, 0, 0, i);
  }
  if (Array.isArray(l) && !Array.isArray(r)) {
    console.log('8', { left, right, l, r, index_main, i });
    return recursion({ left: l, right: [r], origL, origR }, 0, 0, i);
  }
  if (!Array.isArray(l) && Array.isArray(r)) {
    console.log('9', { left, right, l, r, index_main, i });
    return recursion({ left: [l], right: r, origL, origR }, 0, 0, i);
  }

  console.log('ERROR', { left, right, l, r, index_main, index_inner, i });

  return false;
};

const run = () => {
  fs.readFile('src/day_13/input.txt', 'utf8', (err, data) => {
    if (err) throw err;
    const parsedData = splitArrayByChunks(
      data
        .split('(\\n\\r|\\n|\\r){2}')[0]
        .split('\n')
        .filter((e) => e !== '')
        .map((e) => JSON.parse(e))
    );
    const correct: number[] = [];
    let i = 1;

    for (const [left, right] of parsedData) {
      if (recursion({ left, right, origL: left, origR: right }, 0, 0, i)) {
        correct.push(i);
      }
      i++;
    }

    console.log(correct);
    const sum = correct.reduce((partialSum, a) => partialSum + a, 0);
    console.log(sum);
  });
};

run();
