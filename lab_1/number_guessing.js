const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});


const answer = Math.floor(Math.random() * 100 + 1)
let min = 1;
let max = 100;

console.log("Game start!!");

readline.on("line", (input) => {
  const number = parseInt(input);
  
  if (number === answer) {
    console.log("Boom!!! You hit the number.");
    readline.close();
  } else {
    if (number < answer) {
      min = number;
    } else {
      max = number;
    }
    console.log(`${min} to ${max}`);
  }
});
