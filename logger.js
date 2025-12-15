// Creare il file di log dove ad ogni esecuzione dello script nel file log.txt venga salvata la stringa con il nome del utente (passato come argomento) e l'orario
const fs = require("fs");

const nomeUtente = process.argv[2];
const data = new Date();

console.log(nomeUtente, data);

const contenuto = fs.readFileSync("log.txt", "utf-8");

const nuovoContenuto = contenuto + `\n${nomeUtente} - ${data}`;

fs.writeFileSync("log.txt", nuovoContenuto);
