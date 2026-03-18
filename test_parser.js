import { parseDictationLocal } from './src/utils/aiParser.js';

const tests = [
    "evento real madrid contra osasuna torneo la liga cuota dos con cinco stake tres",
    "le meto a que gana el madrid partido madrid osasuna cuota 1.5 stake 4",
    "competicion champions league mercado mas de dos goles evento bayer contra psv",
    "apuesta gana milan stake 2 cuota 3.5",
    "mi apuesta es empate cuota 3",
    "partido españa contra italia liga uefa nations league stake diez"
];

console.log("=== TESTS ===");
tests.forEach(t => {
    console.log("Input:", t);
    console.log("Output:", parseDictationLocal(t));
    console.log("---");
});
