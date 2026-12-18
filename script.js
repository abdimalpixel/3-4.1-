const choices = ["rock", "scissors", "paper"];

const choiceNames = {
  rock: "Камень",
  scissors: "Ножницы",
  paper: "Бумага"
};

const choiceButtons = document.querySelectorAll(".choice-button");
const playerChoiceText = document.getElementById("player-choice");
const computerChoiceText = document.getElementById("computer-choice");
const roundResultText = document.getElementById("round-result");
const playerScoreText = document.getElementById("player-score");
const computerScoreText = document.getElementById("computer-score");
const roundCountText = document.getElementById("round-count");
const historyList = document.getElementById("history");
const restartButton = document.getElementById("restart-button");

let playerScore = 0;
let computerScore = 0;
let roundCount = 0;
let gameOver = false;

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getRoundOutcome(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "draw";
  }

  if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    return "win";
  }

  return "loss";
}

function setResultMessage(message, resultClass) {
  roundResultText.textContent = message;
  roundResultText.className = `round-result ${resultClass}`;
}

function playRound(playerChoice) {
  if (gameOver) {
    return;
  }

  const computerChoice = getComputerChoice();
  const outcome = getRoundOutcome(playerChoice, computerChoice);

  roundCount += 1;
  playerChoiceText.textContent = `Выбор игрока: ${choiceNames[playerChoice]}`;
  computerChoiceText.textContent = `Выбор компьютера: ${choiceNames[computerChoice]}`;

  let roundMessage;
  let outcomeText;

  if (outcome === "win") {
    playerScore += 1;
    roundMessage = "Ты победил!";
    outcomeText = "победа игрока";
  } else if (outcome === "loss") {
    computerScore += 1;
    roundMessage = "Компьютер победил!";
    outcomeText = "победа компьютера";
  } else {
    roundMessage = "Ничья!";
    outcomeText = "ничья";
  }

  playerScoreText.textContent = playerScore;
  computerScoreText.textContent = computerScore;
  roundCountText.textContent = roundCount;
  setResultMessage(roundMessage, outcome === "win" ? "win" : outcome === "loss" ? "loss" : "draw");

  const historyItem = document.createElement("li");
  historyItem.append(
    `Раунд ${roundCount}: ${choiceNames[playerChoice]} против ${choiceNames[computerChoice]} — ${outcomeText}`
  );
  historyList.append(historyItem);

  if (playerScore === 5 || computerScore === 5) {
    gameOver = true;

    if (playerScore === 5) {
      setResultMessage("Ты победил игру!", "win");
    } else {
      setResultMessage("Компьютер победил игру!", "loss");
    }

    choiceButtons.forEach((button) => {
      button.disabled = true;
    });
  }
}

function restartGame() {
  playerScore = 0;
  computerScore = 0;
  roundCount = 0;
  gameOver = false;

  playerScoreText.textContent = "0";
  computerScoreText.textContent = "0";
  roundCountText.textContent = "0";
  playerChoiceText.textContent = "Выбор игрока: —";
  computerChoiceText.textContent = "Выбор компьютера: —";
  roundResultText.textContent = "Сделайте первый ход!";
  roundResultText.className = "round-result";
  historyList.replaceChildren();

  choiceButtons.forEach((button) => {
    button.disabled = false;
  });
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice);
  });
});

restartButton.addEventListener("click", restartGame);
