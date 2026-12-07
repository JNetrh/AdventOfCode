import data from './input_3';

const splitStringHalf = (str: string) => {
  const index = str.length / 2;
  const result = [str.slice(0, index), str.slice(index)];

  return result;
};

const findOverlap = ([leftString, rightString]: string[]) => {
  const indexOfOverlappedWordArray = leftString
    .split('')
    .map((char) => rightString.indexOf(char))
    .filter((index) => index !== -1);

  return rightString.split('')[indexOfOverlappedWordArray[0]];
};

const getValueForLetter = (char: string) => {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const isLowercase = alphabet.split('').includes(char);

  const index = alphabet.split('').indexOf(char.toLowerCase());

  if (isLowercase) {
    return index + 1;
  }
  return index + 1 + 26;
};
// --------

const splitArrayByChunks = (array: string[]) => {
  const chunkSize = 3;
  const buffer = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    const chunk = array.slice(i, i + chunkSize);
    buffer.push(chunk);
  }
  return buffer;
};

const getOverlapAmongThree = ([left, middle, right]: string[]) => {
  const overlap = left.split('').map((char) => {
    const middleIndex = middle.split('').indexOf(char);
    if (middleIndex !== -1) {
      const foundChar = middle.split('')[middleIndex];
      const rightIndex = right.split('').indexOf(foundChar);

      if (middleIndex !== -1) {
        return right.split('')[rightIndex];
      }
    }
  });

  return overlap.filter((res) => res !== undefined)[0] as string;
};

const run = () => {
  //   const splittedString = data.map(splitStringHalf);
  //   const overlaps = splittedString.map(findOverlap);
  //   const weights = overlaps.map(getValueForLetter);
  //   const sum = weights.reduce((partialSum, a) => partialSum + a, 0);

  const chunksByThree = splitArrayByChunks(data);
  const overlapByThree = chunksByThree.map(getOverlapAmongThree);
  const weights = overlapByThree.map(getValueForLetter);
  const sum = weights.reduce((partialSum, a) => partialSum + a, 0);

  console.log(weights);
  console.log(sum);
  //   console.log(overlaps);
};

run();
