// Blackjack básico en terminal usando solo Node.js

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


// variables
let jugador1 = 0;
let jugador2 = 0;


console.log("=== BLACKJACK ===");


// ---------- RONDA 1 ----------

function ronda1(){

console.log("RONDA 1");

rl.question("Jugador 1: SI pedir carta / NO plantarse: ", function(decision1){

decision1 = decision1.trim().toUpperCase();

if(decision1 == "SI"){

let numero = Math.floor(Math.random() * 10) + 1;

console.log("Jugador 1 sacó: " + numero);

jugador1 = jugador1 + numero;

}

if(decision1 == "NO"){

console.log("Jugador 1 se plantó");

}


rl.question("Jugador 2: SI pedir carta / NO plantarse: ", function(decision2){

decision2 = decision2.trim().toUpperCase();

if(decision2 == "SI"){

let numero = Math.floor(Math.random() * 10) + 1;

console.log("Jugador 2 sacó: " + numero);

jugador2 = jugador2 + numero;

}

if(decision2 == "NO"){

console.log("Jugador 2 se plantó");

}

ronda2();

});

});

}


// ---------- RONDA 2 ----------

function ronda2(){

console.log("RONDA 2");

rl.question("Jugador 1: SI pedir carta / NO plantarse: ", function(decision1){

decision1 = decision1.trim().toUpperCase();

if(decision1 == "SI"){

let numero = Math.floor(Math.random() * 10) + 1;

console.log("Jugador 1 sacó: " + numero);

jugador1 = jugador1 + numero;

}

if(decision1 == "NO"){

console.log("Jugador 1 se plantó");

}


rl.question("Jugador 2: SI pedir carta / NO plantarse: ", function(decision2){

decision2 = decision2.trim().toUpperCase();

if(decision2 == "SI"){

let numero = Math.floor(Math.random() * 10) + 1;

console.log("Jugador 2 sacó: " + numero);

jugador2 = jugador2 + numero;

}

if(decision2 == "NO"){

console.log("Jugador 2 se plantó");

}

ronda3();

});

});

}


// ---------- RONDA 3 ----------

function ronda3(){

console.log("RONDA 3");

rl.question("Jugador 1: SI pedir carta / NO plantarse: ", function(decision1){

decision1 = decision1.trim().toUpperCase();

if(decision1 == "SI"){

let numero = Math.floor(Math.random() * 10) + 1;

console.log("Jugador 1 sacó: " + numero);

jugador1 = jugador1 + numero;

}

if(decision1 == "NO"){

console.log("Jugador 1 se plantó");

}


rl.question("Jugador 2: SI pedir carta / NO plantarse: ", function(decision2){

decision2 = decision2.trim().toUpperCase();

if(decision2 == "SI"){

let numero = Math.floor(Math.random() * 10) + 1;

console.log("Jugador 2 sacó: " + numero);

jugador2 = jugador2 + numero;

}

if(decision2 == "NO"){

console.log("Jugador 2 se plantó");

}

resultado();

});

});

}


// ---------- RESULTADO ----------

function resultado(){

console.log("Puntos Jugador 1: " + jugador1);
console.log("Puntos Jugador 2: " + jugador2);


if(jugador1 == 21){

console.log("Jugador 1 gana");

}

if(jugador2 == 21){

console.log("Jugador 2 gana");

}

if(jugador1 > 21){

console.log("Jugador 1 pierde");

}

if(jugador2 > 21){

console.log("Jugador 2 pierde");

}

if(jugador1 < 21 && jugador2 < 21){

if(jugador1 > jugador2){

console.log("Jugador 1 gana");

}

if(jugador2 > jugador1){

console.log("Jugador 2 gana");

}

if(jugador1 == jugador2){

console.log("Empate");

}

}

rl.close();

}


// iniciar juego

ronda1();