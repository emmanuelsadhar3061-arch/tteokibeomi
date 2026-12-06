const questions = [
    {
        question: "What is my name ho?",
        answers: ["emmanuel sadhar", "imaproudlesbana", "woxihuanbicingling", "ariana grande"],
        correct: "imaproudlesbana"
    },
    {
        question: "What is my ambition?",
        answers: ["ghost hunter", "prince", "myself", "idk"],
        correct: "idk"
    },
    {
        question: "what would you do when you are okay so he say yes would go?",
        answers: ["she knew", "i said god bless him", "mama that burn", "hi yall"],
        correct: "i said god bless him"
    },
    {
        question: "What is the largest thing on earth?",
        answers: ["you", "jupiter", "Arctic", "my voluptuous ass"],
        correct: "my voluptuous ass"
    },
    {
        question: "Who is my opps?",
        answers: ["hong", "demon", "no opps cuz we kind asf", "ho"],
        correct: "hong"
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

function showQuestion() {
    resetState();

    let current = questions[currentQuestion];
    questionElement.textContent = current.question;

    current.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.addEventListener("click", () => selectAnswer(button, answer));
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";
    scoreElement.textContent = "";
}

function selectAnswer(button, answer) {
    const correct = questions[currentQuestion].correct;

    Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correct) {
            btn.style.background = "green";
        } else {
            btn.style.background = "#999";
        }
    });

    if (answer === correct) {
        score++;
        scoreElement.textContent = "Correct! 🎉";
    } else {
        scoreElement.textContent = "Not quite! The answer is " + correct;
    }

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    resetState();
    questionElement.textContent = "Quiz completed!";
    scoreElement.textContent = "Your score: " + score + " / " + questions.length;

    nextButton.textContent = "Restart Quiz";
    nextButton.style.display = "block";
    nextButton.onclick = restartQuiz;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    nextButton.textContent = "Next";
    nextButton.onclick = null;
    showQuestion();
}

showQuestion();
