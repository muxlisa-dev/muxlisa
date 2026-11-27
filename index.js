


"use strict";

// =====================================
// 1. SAVOLLAR BAZASI
// =====================================

const questions = {
    "3-6": [
        {emoji:"🍎",q:"Qaysi biri olma?",a:["🍎 Olma","🚗 Mashina","🐱 Mushuk","⚽ To'p"],correct:0},
        {emoji:"🐱",q:"Mushuk qanday ovoz chiqaradi?",a:["Vov-vov","Miyov-miyov","Mo'-o'","Qaq-qaq"],correct:1},
        {emoji:"🔴",q:"Qizil rangni top!",a:["🔵 Ko'k","🟢 Yashil","🔴 Qizil","🟡 Sariq"],correct:2},
        {emoji:"🐶",q:"Qaysi hayvon vovullaydi?",a:["🐱 Mushuk","🐶 It","🐟 Baliq","🐰 Quyon"],correct:1},
        {emoji:"🔢",q:"1 dan keyin qaysi son keladi?",a:["3","4","2","5"],correct:2},
        {emoji:"🍌",q:"Banan qaysi rangda?",a:["🔵 Ko'k","🟡 Sariq","🔴 Qizil","🟢 Yashil"],correct:1},
        {emoji:"🐘",q:"Qaysi hayvon eng katta?",a:["🐜 Chumoli","🐭 Sichqon","🐘 Fil","🐱 Mushuk"],correct:2},
        {emoji:"⭐",q:"Tunda osmonda nimalar porlaydi?",a:["⭐ Yulduzlar","🚗 Mashinalar","🍎 Olmalar","🐟 Baliqlar"],correct:0},
        {emoji:"🍓",q:"Qaysi biri qulupnay?",a:["🍋 Limon","🍓 Qulupnay","🍌 Banan","🍇 Uzum"],correct:1},
        {emoji:"🐰",q:"Quyonning quloqlari qanday?",a:["Uzun","Juda kalta","Yo'q","Dumaloq"],correct:0}
    ],

    "6-9": [
        {emoji:"🧮",q:"8 + 7 nechiga teng?",a:["13","14","15","16"],correct:2},
        {emoji:"🔢",q:"2, 4, 6, 8, ... keyingi son?",a:["9","10","11","12"],correct:1},
        {emoji:"🐻",q:"Qaysi hayvon qishda uyquga ketadi?",a:["Ayiq","Tovuq","Ot","Sigir"],correct:0},
        {emoji:"🍎",q:"10 ta olmadan 3 tasini bersang, nechta qoladi?",a:["6","8","7","5"],correct:2},
        {emoji:"📅",q:"Bir haftada nechta kun bor?",a:["5","6","7","8"],correct:2},
        {emoji:"🔺",q:"Uchburchakning nechta tomoni bor?",a:["3","4","5","2"],correct:0},
        {emoji:"🧠",q:"Qaysi biri juft son?",a:["3","5","7","8"],correct:3},
        {emoji:"⏰",q:"Bir soatda nechta daqiqa bor?",a:["30","60","100","90"],correct:1},
        {emoji:"🐟",q:"Baliq qayerda yashaydi?",a:["Daraxtda","Suvda","Osmonda","Cho'lda"],correct:1},
        {emoji:"🌍",q:"Biz qaysi sayyorada yashaymiz?",a:["Mars","Oy","Yer","Quyosh"],correct:2}
    ],

    "10-15": [
        {emoji:"🧮",q:"15 × 4 nechiga teng?",a:["45","50","60","55"],correct:2},
        {emoji:"🔢",q:"3, 6, 12, 24, ... keyingi son?",a:["36","42","48","50"],correct:2},
        {emoji:"🧠",q:"5 ta mashina 5 daqiqada 5 ta mahsulot tayyorlaydi. 10 ta mashina 10 ta mahsulotni necha daqiqada tayyorlaydi?",a:["5 daqiqa","10 daqiqa","15 daqiqa","20 daqiqa"],correct:0},
        {emoji:"📐",q:"Kvadrat burchaklari yig'indisi nechaga teng?",a:["180°","270°","360°","90°"],correct:2},
        {emoji:"🔍",q:"Qaysi son tub son?",a:["9","15","17","21"],correct:2},
        {emoji:"⚡",q:"Agar x + 7 = 19 bo'lsa, x nechaga teng?",a:["10","11","12","13"],correct:2},
        {emoji:"🌍",q:"Yer Quyosh atrofini taxminan qancha vaqtda aylanadi?",a:["24 soat","30 kun","365 kun","7 kun"],correct:2},
        {emoji:"🧩",q:"Bir sonning yarmi 18 bo'lsa, sonning o'zi nechaga teng?",a:["26","32","36","40"],correct:2},
        {emoji:"📚",q:"Alifboda nechta unli harf bor?",a:["5 ta","6 ta","7 ta","8 ta"],correct:1},
        {emoji:"🧠",q:"1, 1, 2, 3, 5, 8, ... keyingi son?",a:["10","11","12","13"],correct:3}
    ],

    "16-20": [
        {emoji:"🧠",q:"Agar 3 ta ishchi 3 kunda 3 ta buyum tayyorlasa, 6 ta ishchi 6 ta buyumni necha kunda tayyorlaydi?",a:["1 kun","3 kun","6 kun","9 kun"],correct:1},
        {emoji:"🔢",q:"2, 6, 12, 20, 30, ... keyingi son?",a:["36","40","42","44"],correct:2},
        {emoji:"📐",q:"Uchburchak ichki burchaklari yig'indisi nechaga teng?",a:["90°","180°","270°","360°"],correct:1},
        {emoji:"💡",q:"Bir xonada 3 ta chiroq, tashqarida 3 ta kalit bor. Xonaga faqat bir marta kirish mumkin. Qaysi usul bilan kalitlarni chiroqlarga moslashtirish mumkin?",a:["Faqat ko'rish bilan","Issiqlik va yorug'lik orqali","Taxmin qilish bilan","Buni aniqlab bo'lmaydi"],correct:1},
        {emoji:"🔍",q:"Agar barcha A lar B bo'lsa va barcha B lar C bo'lsa, A lar C bo'ladimi?",a:["Ha","Yo'q","Ba'zilari","Aniqlab bo'lmaydi"],correct:0},
        {emoji:"🧮",q:"200 ning 15 foizi nechaga teng?",a:["15","20","30","35"],correct:2},
        {emoji:"🌐",q:"Ikkilik sanoq sistemasida 1010 soni o'nlikda nechaga teng?",a:["8","9","10","12"],correct:2},
        {emoji:"🧩",q:"Bir ota va uning o'g'li jami 36 yoshda. Ota o'g'lidan 30 yosh katta. O'g'il necha yoshda?",a:["2","3","4","6"],correct:1},
        {emoji:"📊",q:"Agar 5 ta sonning o'rtacha qiymati 10 bo'lsa, ularning yig'indisi nechaga teng?",a:["15","25","40","50"],correct:3},
        {emoji:"🚀",q:"Soat 3:15 bo'lganda soat va minut millari orasidagi kichik burchak nechaga teng?",a:["0°","7.5°","15°","30°"],correct:1}
    ]
};

// =====================================
// 2. O'YIN HOLATI
// =====================================

let currentAge = "";
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let timerInterval = null;
let timeLeft = 0;
let timeLimit = 0;
let answered = false;
let gameFinished = false;

const levelNames = {
    "3-6": "Kichkintoylar",
    "6-9": "Zukkolar",
    "10-15": "Bilimdonlar",
    "16-20": "Daholar"
};

const levelTimes = {
    "3-6": 0,
    "6-9": 30,
    "10-15": 25,
    "16-20": 20
};

// =====================================
// 3. HTML ELEMENTLARI
// =====================================

const homeScreen = document.getElementById("home");
const gameScreen = document.getElementById("game");
const resultScreen = document.getElementById("result");

const questionElement = document.getElementById("question");
const questionEmoji = document.getElementById("questionEmoji");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("nextBtn");

// =====================================
// 4. YORDAMCHI FUNKSIYALAR
// =====================================

function showScreen(screen) {
    homeScreen.classList.remove("active");
    gameScreen.classList.remove("active");
    resultScreen.classList.remove("active");

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function shuffleArray(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function updateStars() {
    const savedStars = Number(localStorage.getItem("brainupStars")) || 0;
    document.getElementById("totalStars").textContent = savedStars;
}

// =====================================
// 5. O'YINNI BOSHLASH
// =====================================

function startGame(age) {
    if (!questions[age]) {
        alert("Bu yosh toifasi topilmadi!");
        return;
    }

    clearInterval(timerInterval);

    currentAge = age;
    currentQuestions = shuffleArray(questions[age]);
    currentIndex = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    answered = false;
    gameFinished = false;

    timeLimit = levelTimes[age];
    timeLeft = timeLimit;

    document.getElementById("levelName").textContent = levelNames[age];
    document.getElementById("score").textContent = "0";
    document.getElementById("gamePoints").textContent = "0";

    showScreen(gameScreen);
    loadQuestion();
}

// =====================================
// 6. SAVOLNI YUKLASH
// =====================================

function loadQuestion() {
    clearInterval(timerInterval);

    if (currentIndex >= currentQuestions.length) {
        finishGame();
        return;
    }

    answered = false;

    const item = currentQuestions[currentIndex];

    questionElement.textContent = item.q;
    questionEmoji.textContent = item.emoji;

    document.getElementById("questionNumber").textContent =
        `${currentIndex + 1} / ${currentQuestions.length}`;

    const progressPercent = Math.round(
        (currentIndex / currentQuestions.length) * 100
    );

    document.getElementById("progress").style.width =
        progressPercent + "%";

    document.getElementById("progressText").textContent =
        progressPercent + "%";

    feedbackElement.textContent = "";
    feedbackElement.className = "feedback";

    nextButton.classList.remove("show");

    // Javoblarni aralashtirish, lekin to'g'ri javobni saqlash
    const answerList = item.a.map((answer, index) => ({
        text: answer,
        correct: index === item.correct
    }));

    const shuffledAnswers = shuffleArray(answerList);

    answersElement.innerHTML = "";

    shuffledAnswers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.type = "button";
        button.textContent = answer.text;

        button.addEventListener("click", () => {
            checkAnswer(answer, button);
        });

        answersElement.appendChild(button);
    });

    startTimer();
}

// =====================================
// 7. VAQTNI BOSHQARISH
// =====================================

function startTimer() {
    clearInterval(timerInterval);

    const timerElement = document.getElementById("timer");

    if (timeLimit === 0) {
        timerElement.textContent = "∞";
        return;
    }

    timeLeft = timeLimit;
    timerElement.textContent = timeLeft + " s";

    timerInterval = setInterval(() => {
        if (answered || gameFinished) {
            clearInterval(timerInterval);
            return;
        }

        timeLeft--;

        timerElement.textContent = timeLeft + " s";

        if (timeLeft <= 5) {
            timerElement.style.color = "#ff8199";
        } else {
            timerElement.style.color = "";
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeExpired();
        }
    }, 1000);
}

// =====================================
// 8. VAQT TUGAGANDA
// =====================================

function timeExpired() {
    if (answered || gameFinished) return;

    answered = true;
    wrongAnswers++;

    const item = currentQuestions[currentIndex];
    const buttons = answersElement.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;

        const answerText = button.textContent;
        const correctText = item.a[item.correct];

        if (answerText === correctText) {
            button.classList.add("correct");
        }
    });

    feedbackElement.textContent =
        "⏰ Vaqt tugadi! To'g'ri javob yashil rangda.";
    feedbackElement.classList.add("error");

    nextButton.classList.add("show");
    nextButton.innerHTML = currentIndex === currentQuestions.length - 1
        ? "Natijani ko'rish →"
        : "Keyingi savol →";
}

// =====================================
// 9. JAVOBNI TEKSHIRISH
// =====================================

function checkAnswer(selectedAnswer, selectedButton) {
    if (answered || gameFinished) return;

    answered = true;
    clearInterval(timerInterval);

    const buttons = answersElement.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });

    const item = currentQuestions[currentIndex];

    if (selectedAnswer.correct) {
        score += 10;
        correctAnswers++;

        selectedButton.classList.add("correct");

        feedbackElement.textContent =
            "🎉 Barakalla! To'g'ri javob! +10 ball";
        feedbackElement.classList.add("success");
    } else {
        wrongAnswers++;

        selectedButton.classList.add("wrong");

        const correctText = item.a[item.correct];

        buttons.forEach(button => {
            if (button.textContent === correctText) {
                button.classList.add("correct");
            }
        });

        feedbackElement.textContent =
            "💡 Bu safar xato. To'g'ri javob: " + correctText;
        feedbackElement.classList.add("error");
    }

    document.getElementById("score").textContent = score;
    document.getElementById("gamePoints").textContent = score;

    nextButton.classList.add("show");

    nextButton.innerHTML =
        currentIndex === currentQuestions.length - 1
            ? "Natijani ko'rish →"
            : "Keyingi savol →";
}

// =====================================
// 10. KEYINGI SAVOL
// =====================================

function nextQuestion() {
    if (!answered || gameFinished) return;

    currentIndex++;

    if (currentIndex >= currentQuestions.length) {
        finishGame();
    } else {
        loadQuestion();
    }
}

// =====================================
// 11. O'YINNI YAKUNLASH
// =====================================

function finishGame() {
    if (gameFinished) return;

    gameFinished = true;
    clearInterval(timerInterval);

    document.getElementById("progress").style.width = "100%";
    document.getElementById("progressText").textContent = "100%";

    const total = currentQuestions.length;
    const percentage = Math.round((correctAnswers / total) * 100);

    document.getElementById("finalScore").textContent = score;
    document.getElementById("correctCount").textContent = correctAnswers;
    document.getElementById("wrongCount").textContent = wrongAnswers;
    document.getElementById("percentage").textContent = percentage + "%";

    let emoji = "💪";
    let title = "Yaxshi harakat!";
    let message = "Mashq qilishda davom et. Sen bundan ham yaxshiroq natijaga erishasan!";

    if (percentage >= 90) {
        emoji = "🏆";
        title = "Ajoyib! Sen dahosan!";
        message = "Juda zo'r natija! Barcha savollarga deyarli to'g'ri javob berding!";
    } else if (percentage >= 70) {
        emoji = "🥇";
        title = "Barakalla!";
        message = "Juda yaxshi natija! Sening fikrlashing tobora rivojlanmoqda!";
    } else if (percentage >= 50) {
        emoji = "🌟";
        title = "Yaxshi natija!";
        message = "Yaxshi harakat qilding. Yana urinib ko'r va natijangni yaxshila!";
    }

    document.getElementById("resultEmoji").textContent = emoji;
    document.getElementById("resultTitle").textContent = title;
    document.getElementById("resultMessage").textContent = message;

    // Yulduzlar faqat o'yin yakunlanganda bir marta qo'shiladi
    const oldStars = Number(localStorage.getItem("brainupStars")) || 0;
    localStorage.setItem("brainupStars", oldStars + score);

    updateStars();
    showScreen(resultScreen);
}

// =====================================
// 12. QAYTA O'YNASH
// =====================================

function restartGame() {
    if (!currentAge) {
        goHome();
        return;
    }

    startGame(currentAge);
}

// =====================================
// 13. O'YINNI TUGATISH
// =====================================

function finishAndGoHome() {
    clearInterval(timerInterval);
    gameFinished = true;
    showScreen(homeScreen);
}

// =====================================
// 14. BOSH SAHIFAGA QAYTISH
// =====================================

function goHome() {
    clearInterval(timerInterval);
    gameFinished = true;
    showScreen(homeScreen);
}

// =====================================
// 15. TUGMALARNI ULASH
// =====================================

document.querySelectorAll(".age-card").forEach(card => {
    card.addEventListener("click", () => {
        startGame(card.dataset.age);
    });
});

document.getElementById("startScroll").addEventListener("click", () => {
    document.getElementById("ageSection").scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("backHome").addEventListener("click", goHome);
document.getElementById("brandHome").addEventListener("click", event => {
    event.preventDefault();
    goHome();
});
document.getElementById("footerHome").addEventListener("click", event => {
    event.preventDefault();
    goHome();
});

document.getElementById("nextBtn").addEventListener("click", nextQuestion);
document.getElementById("restartBtn").addEventListener("click", restartGame);
document.getElementById("finishBtn").addEventListener("click", finishAndGoHome);

// =====================================
// 16. SAYT ISHGA TUSHISHI
// =====================================

updateStars();
