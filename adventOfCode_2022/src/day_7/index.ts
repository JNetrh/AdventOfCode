import input_data from './input_7';

const run = () => {
  const folderSizes: { [name: string]: number } = {};
  const path: string[] = [];

  const data = input_data;

  for (const record of data) {
    if (record.match(/[0-9].*[ ]/)) {
      const size = parseInt(record.split(' ')[0], 10);
      const finalPath: string[] = [];

      for (const folder of path) {
        finalPath.push(folder);

        const folderSize = folderSizes[finalPath.join('/')] ?? 0;
        folderSizes[finalPath.join('/')] = folderSize + size;
      }
    } else if (record.startsWith('$')) {
      const command = record.slice(2);

      if (command.startsWith('cd')) {
        const direction = command.slice(3);

        if (direction === '..') {
          path.pop();
        } else {
          path.push(direction);
        }
      }
    }
  }
  const smallFolders = Object.values(folderSizes).filter((size) => size <= 100000);
  const sum = smallFolders.reduce((partialSum, a) => partialSum + a, 0);

  const needToFree = 30_000_000 - (70_000_000 - folderSizes['/']);
  const bigEnoughToDelete = Object.values(folderSizes).filter((size) => size >= needToFree);
  bigEnoughToDelete.sort((a, b) => {
    return a - b;
  });

  console.log(sum);
  console.log(bigEnoughToDelete[0]);
};

run();
