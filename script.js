let BeginButton = document.querySelector("#button");
BeginButton.addEventListener("click", generateWord);
const words = [
  "shoe",
  "apple",
  "walk",
  "benchpress",
  "gymnastics",
  "guitar",
  "music",
  "rock",
];
let guessedLetters = [];
let currentWord = "";
let lives = 6;
let wrongGuesses = [];
const hangmanImages = [
  "stick.png", // 6 lives left
  "head.png", // 5 lives left
  "body.png", // 4 lives left
  "hands.png", // 3 lives left
  "leg1.png", // 2 lives left
  "leg2.png", // 1 life left
  "dead.png", // 0 lives left
];
function generateWord() {
  const randomIndex = Math.floor(Math.random() * words.length);
  currentWord = words[randomIndex];
  guessedLetters = [];
  wrongGuesses = [];
  lives = 6;
  displayPlaceHolders();
  document.getElementById("label").textContent = `Lives left: ${lives}`;

  const gameArea = document.getElementById("game-area");
  gameArea.innerHTML = `<input type="text" id="guessInput" maxlength="1"/>
            <button id="guessButton">Guess</button>`;

  const guessButton = document.querySelector("#guessButton");
  guessButton.addEventListener("click", handleGuess);
}

function displayPlaceHolders() {
  let display = "";
  for (let char of currentWord) {
    if (guessedLetters.includes(char)) {
      display += char + " ";
    } else {
      display += "_ ";
    }
  }
  document.getElementById("placeholder").textContent = display;
}

function handleGuess() {
  const input = document.getElementById("guessInput");
  const guess = input.value.toLowerCase();
  input.value = "";

  if (!guess || guess.length !== 1) {
    alert("Please enter a single letter.");
    return;
  }

  if (wrongGuesses.includes(guess) || guessedLetters.includes(guess)) {
    alert("You already guessed that letter!");
    return;
  }

  if (currentWord.includes(guess)) {
    guessedLetters.push(guess); // correct guess
  } else {
    wrongGuesses.push(guess); // wrong guess
    lives--;
    document.getElementById("hangmanImage").src = `images/${
      hangmanImages[6 - lives]
    }`; // deduct a life
  }

  document.getElementById(
    "label"
  ).textContent = `Lives left: ${lives} | Wrong: ${wrongGuesses.join(", ")}`;
  displayPlaceHolders();

  // check win
  if (!document.getElementById("placeholder").textContent.includes("_")) {
    document.getElementById("label").textContent = "You win!";
    endGame();
  }

  // check lose
  if (lives <= 0) {
    document.getElementById(
      "label"
    ).textContent = `Game Over! The correct word was: ${currentWord}`;
    endGame();
  }
}

function endGame() {
  document.getElementById("guessInput").disabled = true;

  const playAgainBtn = document.createElement("button");
  playAgainBtn.textContent = "Play Again";
  playAgainBtn.onclick = startGame;
  document.body.appendChild(playAgainBtn);
}

function startGame() {
  lives = 6;
  wrongGuesses = [];
  guessedLetters = [];
  currentWord = words[Math.floor(Math.random() * words.length)];

  document.getElementById("guessInput").disabled = false;
  displayPlaceHolders();
  document.getElementById("label").textContent = `Lives left: ${lives}`;

  const oldBtn = document.querySelector("button:last-of-type");
  if (oldBtn && oldBtn.textContent === "Play Again") {
    oldBtn.remove();
    document.getElementById("hangmanImage").src = `images/0.png`;
  }
}
