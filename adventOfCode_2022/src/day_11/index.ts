import data, { Data_11, sample } from './input_11';
import bigint from 'big-integer';

(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};

const operation = (rule: string, worryLevel: bigint.BigInteger) => {
  const [_, operator, value] = rule.split(' ');

  if (operator === '+') {
    if (!Number.isNaN(Number(value))) {
      return worryLevel.plus(bigint(value));
    }

    console.log('ERROR');
    return worryLevel;
  }
  if (operator === '*') {
    if (value === 'old') {
      return worryLevel.pow(2);
    }
    if (!Number.isNaN(Number(value))) {
      return worryLevel.multiply(bigint(value));
    }
    console.log('ERROR');
    return worryLevel;
  }
  console.log('ERROR');
  return worryLevel;
};

const getIsDivisible = (rule: string, worryLevel: bigint.BigInteger) => {
  const [_, __, value] = rule.split(' ');
  return worryLevel.isDivisibleBy(bigint(value));
};

const fillBigInt = (monkeys: Data_11) => {
  return monkeys.map((monkey) => ({
    ...monkey,
    items: monkey.items_.map((dd) => bigint(dd))
  }));
};

const startThrowing = (times: number, part: string) => {
  let exit = 1;

  const monkeys = fillBigInt(data);

  const divider = [2, 7, 13, 3, 19, 17, 11, 5].reduce((a, b) => a * b, 1);
  do {
    for (const monkey of monkeys) {
      const monkeyItemsClone = [...monkey.items];

      for (const item of monkeyItemsClone) {
        let worryLevel = item;
        worryLevel = operation(monkey.operation, worryLevel);

        if (part === 'part1') {
          worryLevel = worryLevel.divide(3);
        }

        if (part === 'part2') {
          worryLevel = worryLevel.divmod(divider).remainder;
        }

        const isDivisible = getIsDivisible(monkey.test, worryLevel);

        const monkeyReceiver = monkeys[monkey.choose[isDivisible ? 0 : 1]];

        monkey.inspections = monkey.inspections === undefined ? 1 : monkey.inspections + 1;

        monkey.items = [...monkey.items.splice(1)];
        monkeyReceiver.items.push(worryLevel);
      }
    }
    exit += 1;
  } while (exit <= times);

  const inspections = monkeys.map((d) => d.inspections ?? 0);

  inspections.sort((a, b) => {
    return b - a;
  });
  console.log(inspections);
  console.log(inspections[0] * inspections[1]);
};

const run = () => {
  startThrowing(20, 'part1');
  startThrowing(10000, 'part2');
};
run();

// 30033756486 high
// 32313298000
