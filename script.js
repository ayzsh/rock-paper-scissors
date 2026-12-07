const choices = ["rock", "paper", "scissors"];
let humanScore = 0;
let clankerScore = 0;

function randIntEx(min = 0, max = 1) {
  return Math.floor(min + Math.random() * (max - min));
}

function getClankerChoice() {
  const clankerChoice = randIntEx(0, choices.length);
  return clankerChoice;
}

function getHumanChoice() {
  const humanChoice = prompt("What do you want to play? ").toLowerCase();
  return choices.indexOf(humanChoice);
}

function playRound(humanChoice, clankerChoice) {
  const roundWinner = (humanChoice - clankerChoice + 3) % 3;
  if (!roundWinner) {
    return 0;
  } else if (roundWinner === 1) {
    return 1;
  } else if (roundWinner === 2) {
    return -1;
  }
}



