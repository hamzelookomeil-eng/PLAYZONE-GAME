// این فایل انتظار دارد خانه‌های بازی کلاس .cell داشته باشند
// و عناصر زیر در صفحه وجود داشته باشند:
// status, xScore, oScore, restartBtn

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const xScoreText = document.getElementById("xScore");
const oScoreText = document.getElementById("oScore");
const restartBtn = document.getElementById("restartBtn");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let xScore = 0;
let oScore = 0;

const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function checkWinner() {
    for (let i = 0; i < winningCombinations.length; i++) {
        const [a, b, c] = winningCombinations[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return "";
}

function playMove(index, cell) {
    if (!gameActive || board[index] !== "") return;

    board[index] = currentPlayer;
    cell.innerHTML = currentPlayer;

    const winner = checkWinner();

    if (winner) {
        gameActive = false;
        if (statusText) statusText.innerHTML = "بازیکن " + winner + " برنده شد! 🎉";

        if (winner === "X") {
            xScore++;
            if (xScoreText) xScoreText.innerHTML = xScore;
        } else {
            oScore++;
            if (oScoreText) oScoreText.innerHTML = oScore;
        }
    } else if (!board.includes("")) {
        gameActive = false;
        if (statusText) statusText.innerHTML = "بازی مساوی شد!";
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        if (statusText) statusText.innerHTML = "نوبت بازیکن " + currentPlayer;
    }
}

cells.forEach(function(cell, index) {
    cell.addEventListener("click", function() {
        playMove(index, cell);
    });
});

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(function(cell) {
        cell.innerHTML = "";
    });

    if (statusText) statusText.innerHTML = "نوبت بازیکن X";
}

if (restartBtn) restartBtn.addEventListener("click", restartGame);
