import data from './input_1';

const run = () => {
  const result = data.map((part) => {
    return part.reduce((acc, curr) => {
      return acc + curr;
    }, 0);
  });

  console.log(result);
  result.sort((a, b) => {
    return b - a;
  });
  console.log(result);
  console.log(result[0] + result[1] + result[2]);
};

run();
