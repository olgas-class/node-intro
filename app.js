// Prendere un numero dal terminale e stampare se è pari o dispari

// const argomenti = process.argv; // array
//
// console.log(argomenti);
//
// const number = parseInt(argomenti[2]);
//
// const result = number % 2 === 0 ? "pari" : "dispari";
//
// console.log(result);

// prendere tutti i numeri passati nel comando e calcolare la media
const argomenti = process.argv;

const numbers = argomenti.slice(2).map((n) => parseInt(n));

let sum = 0;
numbers.forEach((n) => (sum += n));

const media = sum / numbers.length;

console.log(media);
