import data from './input_9';

const getHNewPos = (H: number[], direction: string) => {
  switch (direction) {
    case 'U': {
      return [H[0], H[1] + 1];
    }
    case 'D': {
      return [H[0], H[1] - 1];
    }
    case 'R': {
      return [H[0] + 1, H[1]];
    }
    case 'L': {
      return [H[0] - 1, H[1]];
    }

    default: {
      console.log('ERROR: wrong direction');
      return [-1_000_000_000, -1_000_000_000];
    }
  }
};

const getSurroundingPositions = (H: number[]) => {
  return [
    [H[0], H[1]],
    [H[0] - 1, H[1]],
    [H[0] + 1, H[1]],
    [H[0], H[1] - 1],
    [H[0], H[1] + 1],
    [H[0] - 1, H[1] - 1],
    [H[0] + 1, H[1] + 1],
    [H[0] - 1, H[1] + 1],
    [H[0] + 1, H[1] - 1]
  ];
};

const isCoordinateEqual = (pos1: number[], pos2: number[]) => {
  return pos1[0] === pos2[0] && pos1[1] === pos2[1];
};

const getDiagonalDirection = (T: number[], H: number[]) => {
  if (H[0] < T[0]) {
    if (H[1] > T[1]) {
      return 'TL';
    }
    return 'BL';
  }
  if (H[0] > T[0]) {
    if (H[1] > T[1]) {
      return 'TR';
    }
    return 'BR';
  }
  console.log('ERROR: wrong diagonal case ');
};

const getTNewPos = (T: number[], H: number[]) => {
  if (getSurroundingPositions(H).some((pos) => isCoordinateEqual(pos, T))) {
    return T;
  }
  if (H[0] === T[0]) {
    if (H[1] < T[1]) {
      return [T[0], T[1] - 1];
    }
    return [T[0], T[1] + 1];
  }
  if (H[1] === T[1]) {
    if (H[0] < T[0]) {
      return [T[0] - 1, T[1]];
    }
    return [T[0] + 1, T[1]];
  }

  const diagonalDirection = getDiagonalDirection(T, H);

  switch (diagonalDirection) {
    case 'TL': {
      return [T[0] - 1, T[1] + 1];
    }
    case 'TR': {
      return [T[0] + 1, T[1] + 1];
    }
    case 'BR': {
      return [T[0] + 1, T[1] - 1];
    }
    case 'BL': {
      return [T[0] - 1, T[1] - 1];
    }
    default: {
      console.log('ERROR: wrong diagonal direction');
      return T;
    }
  }
};

const run = () => {
  const uniqVisited = new Set();
  const visited = [];
  let H = [0, 0];
  const rope = [
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0]
  ];

  const ddata = ['R 4', 'U 4', 'L 3', 'D 1', 'R 4', 'D 1', 'L 5', 'R 2'];

  for (const line of data) {
    const [direction, movesString] = line.split(' ');
    const moves = Number(movesString);

    for (let index = 0; index < moves; index++) {
      H = getHNewPos(H, direction);

      for (let index = 0; index < rope.length; index++) {
        const element = rope[index];
        const currentPos = index === 0 ? H : rope[index - 1];
        const newPos = getTNewPos(element, currentPos);
        if (isCoordinateEqual(newPos, element)) {
          rope[index] = newPos;
          break;
        }
        rope[index] = newPos;
      }

      const last = rope[rope.length - 1];

      uniqVisited.add(`${last[0]},${last[1]}`);
      visited.push(`${last[0]},${last[1]}`);
    }
  }
  console.log([...uniqVisited].length, visited.length);
};

run();

// 11366
