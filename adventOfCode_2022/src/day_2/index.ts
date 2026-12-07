import data from './input_2';

const run = () => {
  const recalculateCorrectShape: string[][] = data.map((chunk) => {
    const shape = getRecalculatedShape(chunk[0], chunk[1]);

    if (shape === 'F') {
      console.log('ERROR shape recalculation');
    }
    return [chunk[0], shape];
    // const winPoints = chunk[1] === 'X' ? 0 : chunk[1] === 'Y' ? 3 : 6;

    // if (winPoints !== 0 && winPoints !== 3 && winPoints !== 6) {
    //   console.log('ERROR');
    // }

    // const pointsFromShape = getPointsFromShape(shape);

    // if (pointsFromShape === -1) {
    //   console.log('ERROR pointsFromShape');
    // }

    // return pointsFromShape + winPoints;
  });

  const roundResults = recalculateCorrectShape.map((chunk) => {
    const pointsFromWin = getPointsForTwoFromResult(chunk[0], chunk[1]);
    const pointsFromShape = getPointsFromShape(chunk[1]);
    if (pointsFromWin === -1) {
      console.log('ERROR pointsFromWin');
    }
    if (pointsFromShape === -1) {
      console.log('ERROR pointsFromShape');
    }

    return pointsFromWin + pointsFromShape;
  });

  const sum = roundResults.reduce((partialSum, a) => partialSum + a, 0);

  console.log(JSON.stringify(roundResults), sum);
};

const getPointsFromShape = (sign: string) => {
  switch (sign) {
    case 'A':
      return 1;
    case 'B':
      return 2;
    case 'C':
      return 3;

    default:
      return -1;
  }
};

// A     B     C
// kámen papír nůžky

// X     Y     Z
// loose draw  win

// 15413
// 13153
// 13325

// FINAL
// 13886

const getRecalculatedShape = (first: string, result: string) => {
  switch (first) {
    case 'A': {
      if (result === 'X') {
        return 'C';
      }
      if (result === 'Y') {
        return 'A';
      }
      if (result === 'Z') {
        return 'B';
      }
    }
    case 'B': {
      if (result === 'X') {
        return 'A';
      }
      if (result === 'Y') {
        return 'B';
      }
      if (result === 'Z') {
        return 'C';
      }
    }
    case 'C': {
      if (result === 'X') {
        return 'B';
      }
      if (result === 'Y') {
        return 'C';
      }
      if (result === 'Z') {
        return 'A';
      }
    }

    default:
      return 'F';
  }
};

const getPointsForTwoFromResult = (one: string, two: string): number => {
  if (one === 'A') {
    if (two === 'A') {
      return 3;
    }
    if (two === 'B') {
      return 6;
    }
    if (two === 'C') {
      return 0;
    }
  }
  if (one === 'B') {
    if (two === 'A') {
      return 0;
    }
    if (two === 'B') {
      return 3;
    }
    if (two === 'C') {
      return 6;
    }
  }
  if (one === 'C') {
    if (two === 'A') {
      return 6;
    }
    if (two === 'B') {
      return 0;
    }
    if (two === 'C') {
      return 3;
    }
  }

  return -1;
};

run();
