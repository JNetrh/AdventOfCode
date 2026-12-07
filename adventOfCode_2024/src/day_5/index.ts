import { rules } from "./input_1";
import { lists } from "./input_2";

import { sum } from "lodash";

// const rules = [
//   [47, 53],
//   [97, 13],
//   [97, 61],
//   [97, 47],
//   [75, 29],
//   [61, 13],
//   [75, 53],
//   [29, 13],
//   [97, 29],
//   [53, 29],
//   [61, 53],
//   [97, 53],
//   [61, 29],
//   [47, 13],
//   [75, 47],
//   [97, 75],
//   [47, 61],
//   [75, 61],
//   [47, 29],
//   [75, 13],
//   [53, 13],
// ];

// const lists = [
//   [75, 47, 61, 53, 29],
//   [97, 61, 53, 29, 13],
//   [75, 29, 13],
//   [75, 97, 47, 61, 53],
//   [61, 13, 29],
//   [97, 13, 75, 29, 47],
// ];

const run_1 = () => {
  const filteredLists: number[][] = [];
  const unfilteredLists: number[][] = [];

  for (let i = 0; i < lists.length; i++) {
    const list = lists[i];
    let fail = false;
    for (let j = 0; j < rules.length; j++) {
      const rule_1 = rules[j][0];
      const rule_2 = rules[j][1];

      const rule_1_index = list.indexOf(rule_1);
      const rule_2_index = list.indexOf(rule_2);
      if (rule_1_index < 0 || rule_2_index < 0) {
        continue;
      }

      if (rule_1_index > rule_2_index) {
        unfilteredLists.push(list);
        fail = true;
        break;
      }
    }

    if (!fail) {
      filteredLists.push(list);
    }
  }

  const areOdd = filteredLists.map((list) => list.length % 2 === 1);

  // console.log(areOdd.every((x) => x === true));

  const middles = filteredLists.map((list) => {
    return list[Math.floor(list.length / 2)];
  });

  const result = sum(middles);
  // console.log(result);

  return unfilteredLists;
};

const run_2 = () => {
  const unfilteredLists = run_1() || [];
  const newList = unfilteredLists;
  const filteredLists: number[][] = [];

  for (let i = 0; i < newList.length; i++) {
    const list = newList[i];
    let fail = false;
    for (let j = 0; j < rules.length; j++) {
      const rule_1 = rules[j][0];
      const rule_2 = rules[j][1];

      const rule_1_index = list.indexOf(rule_1);
      const rule_2_index = list.indexOf(rule_2);

      if (rule_1_index < 0 || rule_2_index < 0) {
        continue;
      }

      if (rule_1_index > rule_2_index) {
        // console.log(list);
        const backup = list[rule_1_index];
        list[rule_1_index] = list[rule_2_index];
        list[rule_2_index] = backup;
        // console.log(list);
        fail = true;
      }
    }

    if (fail) {
      i--;
      newList[i] = list;
    }

    if (!fail) {
      filteredLists.push(list);
    }
  }

  const areOdd = filteredLists.map((list) => list.length % 2 === 1);

  console.log(areOdd.every((x) => x === true));

  const middles = filteredLists.map((list) => {
    return list[Math.floor(list.length / 2)];
  });

  const result = sum(middles);

  console.log(result); // 5723
};

run_2();
