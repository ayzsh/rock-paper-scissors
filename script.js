const choices = ["rock", "paper", "scissors"];
const players = ["You", "Clanker"];
let humanScore = 0;
let clankerScore = 0;

function randIntEx(min = 0, max = 1) {
  return Math.floor(min + Math.random() * (max - min));
}

function getClankerChoice() {
  const clankerChoice = randIntEx(0, choices.length);
  return clankerChoice;
}

function getHumanChoice(round) {
  const humanChoice = prompt(
    `Round ${round}: What do you want to play? `,
  ).toLowerCase();
  return choices.indexOf(humanChoice);
}

function playRound(humanChoice, clankerChoice) {
  const roundWinner = (humanChoice - clankerChoice + 3) % 3;
  if (!roundWinner) {
    return "tied";
  } else if (roundWinner === 1) {
    return "won";
  } else if (roundWinner === 2) {
    return "lost";
  }
}

function decideWinnerAndLoser(humanScore, clankerScore) {
  return humanScore > clankerScore
    ? [players[0], players[1]]
    : humanScore < clankerScore
      ? [players[1], players[0]]
      : ["tied", "tied"];
}

function playGame() {
  for (let round = 1; round <= 5; round++) {
    const clankerSelection = getClankerChoice();
    const humanSelection = getHumanChoice(round);
    const roundOutcome = playRound(humanSelection, clankerSelection);
    if (roundOutcome === "won") {
      humanScore += 1;
    } else if (roundOutcome === "lost") {
      clankerScore += 1;
    }
    alert(
      `Round ${round}:\nYou played ${choices[humanSelection]}.\nClanker played ${choices[clankerSelection]}.\nYou ${roundOutcome}.\nYour score : ${humanScore}\nClanker's score : ${clankerScore}`,
    );
  }
}

playGame();

const [winner, loser] = decideWinnerAndLoser(humanScore, clankerScore);
alert(
  `Your score: ${humanScore}.\nClanker's score: ${clankerScore}\n${winner !== loser ? `${winner} won.\n${loser} lost.` : `You had a tie.`}`,
);
