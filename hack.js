const levelText = document.getElementById("level");
const scoreText = document.getElementById("score");
const attemptsText = document.getElementById("attempts");
const systemMessage = document.getElementById("systemMessage");
const question = document.getElementById("question");
const codeInput = document.getElementById("codeInput");
const submitBtn = document.getElementById("submitBtn");
const gameMessage = document.getElementById("gameMessage");

let level = 1;
let score = 0;
let attempts = 3;

const answers = ["1234", "32", "PLAYZONE"];
const questions = [
    "رمز چهار رقمی سیستم چیست؟ راهنمایی: 12 و 34 را کنار هم قرار بده.",
    "عدد بعدی در این دنباله چیست؟ 2 ، 4 ، 8 ، 16 ، ؟",
    "نام این دنیای بازی را با حروف بزرگ انگلیسی وارد کن."
];

if (question) question.innerHTML = questions[0];

function checkCode() {
    if (!codeInput || !gameMessage) return;

    const userAnswer = codeInput.value.trim();

    if (userAnswer === "") {
        gameMessage.innerHTML = "لطفاً رمز را وارد کن!";
        return;
    }

    if (userAnswer === answers[level - 1]) {
        score += 100;
        if (scoreText) scoreText.innerHTML = score;
        gameMessage.innerHTML = "رمز درست است! دسترسی تأیید شد.";

        if (level === 3) {
            if (systemMessage) systemMessage.innerHTML = "تبریک! تمام مراحل سیستم را با موفقیت پشت سر گذاشتی.";
            if (question) question.innerHTML = "🏆 تو سیستم را فتح کردی!";
            codeInput.style.display = "none";
            if (submitBtn) submitBtn.style.display = "none";
            gameMessage.innerHTML = "امتیاز نهایی تو: " + score;
            return;
        }

        level++;
        attempts = 3;
        if (levelText) levelText.innerHTML = level;
        if (attemptsText) attemptsText.innerHTML = attempts;
        if (systemMessage) systemMessage.innerHTML = "مرحله قبلی با موفقیت تکمیل شد! آماده مرحله بعدی باش.";
        if (question) question.innerHTML = questions[level - 1];
        codeInput.value = "";
    } else {
        attempts--;
        if (attemptsText) attemptsText.innerHTML = attempts;

        if (attempts === 0) {
            gameMessage.innerHTML = "فرصت‌ها تمام شد! صفحه را تازه‌سازی کن و دوباره شروع کن.";
            if (submitBtn) submitBtn.disabled = true;
        } else {
            gameMessage.innerHTML = "رمز اشتباه است! دوباره تلاش کن.";
        }
    }
}

if (submitBtn) submitBtn.addEventListener("click", checkCode);
if (codeInput) {
    codeInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") checkCode();
    });
}
