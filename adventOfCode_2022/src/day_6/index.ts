import data from './input_6';

const pushToFour = (array: string[], char: string) => {
  if (array.length < 14) {
    return [...array, char];
  }

  return [
    array[1],
    array[2],
    array[3],
    array[4],
    array[5],
    array[6],
    array[7],
    array[8],
    array[9],
    array[10],
    array[11],
    array[12],
    array[13],
    char
  ];
};

const checkAllUniq = (array: string[]) => {
  const onlyUnique = (value: string, index: number, self: string[]) => {
    return self.indexOf(value) === index;
  };

  if (array.length < 14) {
    return false;
  }

  var unique = array.filter(onlyUnique);
  return unique.length === array.length;
};

const run = () => {
  const splitData = data.split('');
  let arrayOfFour: string[] = [];

  for (let index = 0; index < splitData.length; index++) {
    const char = splitData[index];
    arrayOfFour = pushToFour(arrayOfFour, char);
    if (checkAllUniq(arrayOfFour)) {
      console.log(arrayOfFour, index);

      break;
    }
  }
};

run();
