import data, { data_piles } from './input_5';

const dataPiles = data_piles;

const moveOnePiece = (from: number, to: number) => {
  const fromIndex = from - 1;
  const toIndex = to - 1;
  const pieceToMove = dataPiles[fromIndex].pop();
  if (pieceToMove === undefined) {
    console.log('ERROR');
    return;
  }
  dataPiles[toIndex].push(pieceToMove);
};

const movePile = (amount: number, from: number, to: number) => {
  const fromIndex = from - 1;
  const toIndex = to - 1;
  const pileLength = dataPiles[fromIndex].length;

  const pileToMove = dataPiles[fromIndex].splice(pileLength - amount, amount);

  pileToMove.map((piece) => {
    dataPiles[toIndex].push(piece);
  });
};

const run = () => {
  data.map((move) => {
    for (let index = 0; index < move[0]; index++) {
      moveOnePiece(move[1], move[2]);
    }
  });
  console.log(dataPiles.map((d) => d.pop()).join(''));

  data.map((move) => {
    movePile(move[0], move[1], move[2]);
  });

  console.log(dataPiles.map((d) => d.pop()).join(''));
};

run();
