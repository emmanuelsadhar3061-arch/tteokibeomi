const questions = [
    {
        question: "What is the capital of Malaysia?",
        answers: ["Kuala Lumpur", "Johor Bahru", "Kuching", "Penang"],
        correct: "Kuala Lumpur"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Earth", "Mars", "Jupiter", "Venus"],
        correct: "Mars"
    },
    {
        question: "How many days are there in a week?",
        answers: ["5", "6", "7", "8"],
        correct: "7"
    },
    {
        question: "What is the largest ocean?",
        answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: "Pacific"
    },
    {
        question: "Which animal is known as the King of the Jungle?",
        answers: ["Tiger", "Lion", "Elephant", "Leopard"],
        correct: "Lion"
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
