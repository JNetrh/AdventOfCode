import data from './input_1';
import lodash, { isNumber } from "lodash"

const alph = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]

const run1 = () => {
  const numbers = data.map(row => {
    const split = row.split("").map(c => Number(c))
    const first = split.find(number => !isNaN(number))
    const second = split.reverse().find(number => !isNaN(number))


    return Number(`${first}${second}`)
  })

  const result = numbers.reduce((acc, curr) => {
    return acc+curr
  },0)

  console.log(result)

};

const nrs = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]

const run2 = () => {

  const nrToNumber = (nr: string) => {
    return nrs.indexOf(nr) + 1
  }

  const numbers = ["1sevenseven7ld"].map((row) => {
    const firstNr = nrs.map(n => [row.indexOf(n), n]).sort((a,b) => Number(a[0]) - Number(b[0])).filter(r => r[0] !== -1)[0]
    const lastNr = nrs.map(n => [row.lastIndexOf(n), n]).sort((a,b) => Number(b[0]) - Number(a[0])).filter(r => r[0] !== -1)[0]

    
    const split = row.split("").map(c => Number(c))
    const first = split.find(number => !isNaN(number))
    const last = split.reverse().find(number => !isNaN(number))

    const firstNN = row.indexOf(first?.toString() || "ž")
    const lastNN = row.lastIndexOf(last?.toString() || "ž")

    let one: number
    let two: number

    const splitForNN = row.split("").map(c => Number(c)).filter(n => !isNaN(n))

    if(firstNr === undefined && lastNr === undefined && firstNN === -1 && lastNN === -1) {
      throw new Error("KaBOOM")
    }

    if(firstNN === -1) {
      one = nrToNumber(firstNr?.[1].toString())
    } else {
      if(firstNN < Number(firstNr?.[0] ?? 999)) {
        one = splitForNN[0]
      } else {
        one = nrToNumber(firstNr?.[1].toString())
      }
    }

    if(lastNN === -1) {
      two = nrToNumber(lastNr?.[1].toString())
    } else {
      if(lastNN > Number(lastNr?.[0] ?? -999)) {
        two = splitForNN[splitForNN.length -1]
      } else {
        two = nrToNumber(lastNr?.[1].toString())
      }
    }

    return Number(`${one}${two}`)
  })

  console.log(numbers)


  const result = numbers.reduce((acc, curr) => {
    return acc+curr
  },0)

  console.log(result)

};

run2();
