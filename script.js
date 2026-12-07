const choices = ["rock", "paper", "scissors"];
let humanScore = 0;
let clankerScore = 0;

function randIntEx(min = 0, max = 1) {
  return Math.floor(min + Math.random() * (max - min));
}

function getClankerChoice() {
  let clankerChoice = randIntEx(0, choices.length);
  return choices[clankerChoice];
}
