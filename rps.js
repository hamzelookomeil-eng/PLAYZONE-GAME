const options = document.querySelectorAll(".rps-option");
const userChoice = document.getElementById("userChoice");
const computerChoice = document.getElementById("computerChoice");
const result = document.getElementById("result");
const userScoreText = document.getElementById("userScore");
const computerScoreText = document.getElementById("computerScore");
const drawScoreText = document.getElementById("drawScore");
const resetRps = document.getElementById("resetRps");

const choices = ["rock", "paper", "scissors"];
const symbols = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

let userScore = 0;
let computerScore = 0;
let drawScore = 0;

function playGame(option) {
    const user = option.dataset.choice;
    const computer = choices[Math.floor(Math.random() * choices.length)];

    if (userChoice) userChoice.innerHTML = symbols[user] || "?";
    if (computerChoice) computerChoice.innerHTML = symbols[computer];

    if (user === computer) {
        drawScore++;
        if (result) result.innerHTML = "مساوی شد!";
    } else if (
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
    ) {
        userScore++;
        if (result) result.innerHTML = "تو برنده شدی! 🎉";
    } else {
        computerScore++;
        if (result) result.innerHTML = "این دور رو کامپیوتر برد!";
    }

    if (userScoreText) userScoreText.innerHTML = userScore;
    if (computerScoreText) computerScoreText.innerHTML = computerScore;
    if (drawScoreText) drawScoreText.innerHTML = drawScore;
}

options.forEach(function(option) {
    option.addEventListener("click", function() {
        playGame(option);
    });
});

function resetGame() {
    userScore = 0;
    computerScore = 0;
    drawScore = 0;

    if (userScoreText) userScoreText.innerHTML = "0";
    if (computerScoreText) computerScoreText.innerHTML = "0";
    if (drawScoreText) drawScoreText.innerHTML = "0";
    if (userChoice) userChoice.innerHTML = "❔";
    if (computerChoice) computerChoice.innerHTML = "❔";
    if (result) result.innerHTML = "یکی از گزینه‌ها رو انتخاب کن.";
}

if (resetRps) resetRps.addEventListener("click", resetGame);
