import bigint from 'big-integer';

export type Data_11 = {
  items_: number[];
  items: bigint.BigInteger[];
  operation: string;
  test: string;
  choose: number[];
  inspections?: number;
}[];

const data: Data_11 = [
  {
    items_: [84, 66, 62, 69, 88, 91, 91],
    items: [],
    operation: 'old * 11',
    test: 'divisible by 2',
    choose: [4, 7]
  },
  {
    items_: [98, 50, 76, 99],
    items: [],
    operation: 'old * old',
    test: 'divisible by 7',
    choose: [3, 6]
  },
  {
    items_: [72, 56, 94],
    items: [],
    operation: 'old + 1',
    test: 'divisible by 13',
    choose: [4, 0]
  },
  {
    items_: [55, 88, 90, 77, 60, 67],
    items: [],
    operation: 'old + 2',
    test: 'divisible by 3',
    choose: [6, 5]
  },
  {
    items_: [69, 72, 63, 60, 72, 52, 63, 78],
    items: [],
    operation: 'old * 13',
    test: 'divisible by 19',
    choose: [1, 7]
  },
  {
    items_: [89, 73],
    items: [],
    operation: 'old + 5',
    test: 'divisible by 17',
    choose: [2, 0]
  },
  {
    items_: [78, 68, 98, 88, 66],
    items: [],
    operation: 'old + 6',
    test: 'divisible by 11',
    choose: [2, 5]
  },
  {
    items_: [70],
    items: [],
    operation: 'old + 7',
    test: 'divisible by 5',
    choose: [1, 3]
  }
];

export default data;

export const sample: Data_11 = [
  {
    items_: [79, 98],
    items: [],
    operation: 'old * 19',
    test: 'divisible by 23',
    choose: [2, 3]
  },
  {
    items_: [54, 65, 75, 74],
    items: [],
    operation: 'old + 6',
    test: 'divisible by 19',
    choose: [2, 0]
  },
  {
    items_: [79, 60, 97],
    items: [],
    operation: 'old * old',
    test: 'divisible by 13',
    choose: [1, 3]
  },
  {
    items_: [74],
    items: [],
    operation: 'old + 3',
    test: 'divisible by 17',
    choose: [0, 1]
  }
];
