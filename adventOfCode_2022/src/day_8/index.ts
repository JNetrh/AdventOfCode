import data from './input_8';

const prepareData = (data: string[]): number[][] => {
  const split = data.map((d) => d.split('').map((height) => Number(height)));

  return split;
};

const run = () => {
  const grid = prepareData(data);

  let res = 0;
  const scores = [];

  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      const element = grid[i][j];

      const right = [];
      let right_X = 0;
      let right_Y = false;

      const left = [];
      let left_X = 0;
      let left_Y = false;

      const bottom = [];
      let bottom_X = 0;
      let bottom_Y = false;

      const top = [];
      let top_X = 0;
      let top_Y = false;

      for (let k = j + 1; k < grid[i].length; k++) {
        const el = grid[i][k];
        right.push(el);
        if (el < element && !right_Y) {
          right_X += 1;
        }
        if (el >= element && !right_Y) {
          right_X += 1;
          right_Y = true;
        }
      }
      for (let k = j - 1; k >= 0; k--) {
        const el = grid[i][k];
        left.push(el);
        if (el < element && !left_Y) {
          left_X += 1;
        }
        if (el >= element && !left_Y) {
          left_X += 1;
          left_Y = true;
        }
      }
      for (let k = i + 1; k < grid[i].length; k++) {
        const el = grid[k][j];
        bottom.push(el);
        if (el < element && !bottom_Y) {
          bottom_X += 1;
        }
        if (el >= element && !bottom_Y) {
          bottom_X += 1;
          bottom_Y = true;
        }
      }
      for (let k = i - 1; k >= 0; k--) {
        const el = grid[k][j];
        top.push(el);
        if (el < element && !top_Y) {
          top_X += 1;
        }
        if (el >= element && !top_Y) {
          top_X += 1;
          top_Y = true;
        }
      }

      const a = right.some((e) => e >= element);
      const b = left.some((e) => e >= element);
      const c = bottom.some((e) => e >= element);
      const d = top.some((e) => e >= element);

      const score = right_X * left_X * bottom_X * top_X;

      scores.push(score);

      if (!a || !b || !c || !d) {
        res += 1;
      }
    }
  }
  scores.sort((a, b) => {
    return b - a;
  });

  console.log(res, scores[0]);
};

run();
