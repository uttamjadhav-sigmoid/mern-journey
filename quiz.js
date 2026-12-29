const questions = [
    {
        question: "Which keyword creates a variable that can't be reassigned?",
        options: ["let", "const", "var"],
        answer: "const"
    },
    {
        question: "What does skills[0] give you?",
        options: ["The last item", "The first item", "undefined"],
        answer: "The first item"
    },
    {
        question: "How do you create an array?",
        options: ["Using []", "Using {}", "Using ()"],
        answer: "Using []"
    },
    {
        question: "How do you select an element with class='card' in CSS?",
        options: [".card", "card", "#card"],
        answer: ".card"
    },
    {
        question: "Which method adds an item to the end of an array?",
        options: [".push()", ".add()", ".insert()"],
        answer: ".push()"
    },

];

let currentIndex = 0;
let score = 0;

const questionEl = document.querySelector("#question");
const optionsEl = document.querySelector("#options");
const progressEl = document.querySelector("#progress");
const feedbackEl = document.querySelector("#feedback");
const nextBtn = document.querySelector("#nextBtn");
const restartBtn = document.querySelector("#restartBtn");

function checkAnswer(selected) {
    const current = questions[currentIndex];
    const allButtons = optionsEl.querySelectorAll("button");
    for (const btn of allButtons) {
        btn.disabled = true;
    }
    if (selected === current.answer) {
        score = score + 1;
        feedbackEl.textContent = "✅ Correct!";
    } else {
        feedbackEl.textContent = `❌ Wrong. The answer is ${current.answer}.`;
    }

    console.log("Score:", score);
    nextBtn.disabled = false;
}


function showQuestion() {
    const current = questions[currentIndex];

    progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    questionEl.textContent = current.question;
    

    optionsEl.textContent = "";
    for (const option of current.options) {
        const button = document.createElement("button");
        button.textContent = option;

        button.addEventListener("click", function () {
            checkAnswer(option);
        });

        optionsEl.appendChild(button);
    }
}

function showResult() {
    progressEl.textContent = "Quiz complete!";
    questionEl.textContent = `You scored ${score} out of ${questions.length}`;
    optionsEl.textContent = "";
    nextBtn.style.display = "none";
    restartBtn.style.display = "block";
}

showQuestion();

nextBtn.addEventListener("click", function () {
    currentIndex = currentIndex + 1;
    feedbackEl.textContent = "";
    nextBtn.disabled = true;

    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

restartBtn.addEventListener("click", function () {
    currentIndex = 0;               // back to the first question
    score = 0;                      // score starts from zero
    feedbackEl.textContent = "";         // clear the end message
    nextBtn.style.display = "block";      // bring the Next button back
    restartBtn.style.display = "none";   // hide Play again
    showQuestion();                      // start again from question 1
});