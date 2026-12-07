import data from './input_10';

const getToTick = (prepare: number[], tick: number, start: number, x: number) => {
  const row = [];
  let spritePos = [x - 1, x, x + 1];

  // for part one remove "="
  for (let index = start; index <= tick - 1; index++) {
    if (spritePos.includes(row.length)) {
      row.push('#');
    } else {
      row.push('.');
    }
    const element = prepare[index];
    x += element;
    spritePos = [x - 1, x, x + 1];
  }
  console.log(row.join(''));
  return x;
};

const run = () => {
  const prepare = data.reduce((acc, curr) => {
    if (curr === 'noop') {
      acc.push(0);
      return acc;
    }
    acc.push(0);
    acc.push(Number(curr.split(' ')[1]));
    return acc;
  }, [] as number[]);

  // part 1
  const res = [20, 60, 100, 140, 180, 220].map((tick) => tick * getToTick(prepare, tick, 0, 1));
  const sum = res.reduce((partialSum, a) => partialSum + a, 0);
  console.log(sum);

  //part 2
  const rowIndexes = [40, 80, 120, 160, 200, 240];
  let x = 1;

  for (let index = 0; index < rowIndexes.length; index++) {
    const tick = rowIndexes[index];
    x = getToTick(prepare, tick, tick - 40, x);
  }
};

run();
