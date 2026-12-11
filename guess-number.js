const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const numberDisplay = document.getElementById("numberDisplay");

let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let gameOver = false;

function checkGuess() {
    if (!guessInput || !message || !attemptsText) return;
    if (gameOver) return;

    const guess = Number(guessInput.value);

    if (guessInput.value.trim() === "" || !Number.isInteger(guess) || guess < 1 || guess > 100) {
        message.innerHTML = "یک عدد صحیح بین ۱ تا ۱۰۰ وارد کن.";
        return;
    }

    attempts++;
    attemptsText.innerHTML = attempts;

    switch (true) {
        case guess < randomNumber:
            message.innerHTML = "عدد بزرگ‌تری حدس بزن!";
            break;
        case guess > randomNumber:
            message.innerHTML = "عدد کوچک‌تری حدس بزن!";
            break;
        default:
            message.innerHTML = "آفرین! عدد درست بود 🎉";
            if (numberDisplay) numberDisplay.innerHTML = randomNumber;
            gameOver = true;
            break;
    }

    guessInput.value = "";
    guessInput.focus();
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    gameOver = false;

    if (guessInput) guessInput.value = "";
    if (message) message.innerHTML = "یک عدد بین ۱ تا ۱۰۰ حدس بزن.";
    if (attemptsText) attemptsText.innerHTML = "0";
    if (numberDisplay) numberDisplay.innerHTML = "?";
}

if (guessBtn) guessBtn.addEventListener("click", checkGuess);
if (resetBtn) resetBtn.addEventListener("click", resetGame);
if (guessInput) {
    guessInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") checkGuess();
    });
}
