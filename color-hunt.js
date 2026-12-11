const colorBoard = document.getElementById("colorBoard");
const targetColor = document.getElementById("targetColor");
const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const levelText = document.getElementById("level");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

let score = 0;
let level = 1;
let time = 30;
let gameActive = false;
let timer;
let colors = [];

function randomColor() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    return "rgb(" + red + ", " + green + ", " + blue + ")";
}

function createColors() {
    if (!colorBoard || !targetColor) return;

    colorBoard.innerHTML = "";
    colors = [];

    const numberOfColors = 12;
    for (let i = 0; i < numberOfColors; i++) {
        colors.push(randomColor());
    }

    const randomIndex = Math.floor(Math.random() * numberOfColors);
    const correctColor = colors[randomIndex];
    targetColor.style.backgroundColor = correctColor;

    colors.forEach(function(color) {
        const button = document.createElement("button");
        button.classList.add("color-option");
        button.style.backgroundColor = color;
        button.addEventListener("click", function() {
            checkColor(color, correctColor);
        });
        colorBoard.appendChild(button);
    });
}

function checkColor(selectedColor, correctColor) {
    if (gameActive === false) return;

    if (selectedColor === correctColor) {
        score += 10;
        level++;
        if (scoreText) scoreText.innerHTML = score;
        if (levelText) levelText.innerHTML = level;
        if (message) message.innerHTML = "آفرین! رنگ درست رو پیدا کردی! 🎉";
        createColors();
    } else {
        score -= 2;
        if (score < 0) score = 0;
        if (scoreText) scoreText.innerHTML = score;
        if (message) message.innerHTML = "اشتباه بود! دوباره امتحان کن.";
    }
}

function startGame() {
    clearInterval(timer);
    score = 0;
    level = 1;
    time = 30;
    gameActive = true;

    if (scoreText) scoreText.innerHTML = score;
    if (levelText) levelText.innerHTML = level;
    if (timerText) timerText.innerHTML = time;
    if (message) message.innerHTML = "رنگ درست رو پیدا کن!";
    if (startBtn) startBtn.innerHTML = "شروع مجدد";

    createColors();

    timer = setInterval(function() {
        time--;
        if (timerText) timerText.innerHTML = time;

        if (time <= 0) {
            clearInterval(timer);
            gameActive = false;
            if (message) message.innerHTML = "زمان تموم شد! امتیاز تو: " + score;
            if (colorBoard) colorBoard.innerHTML = "";
            if (targetColor) targetColor.style.backgroundColor = "#211d35";
            if (startBtn) startBtn.innerHTML = "دوباره بازی کن";
        }
    }, 1000);
}

if (startBtn) startBtn.addEventListener("click", startGame);
createColors();
