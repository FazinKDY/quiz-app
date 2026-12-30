const questions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        answer: "Pacific Ocean"
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["William Shakespeare", "Charles Dickens", "Mark Twain", "Jane Austen"],
        answer: "William Shakespeare"
    }
];

// DOM elements
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

const progressElement = document.getElementById("progress");
const scoreElement = document.getElementById("score");

const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restartBtn");

// Quiz state
let currentQuestion = 0;
let answered = false;
let score = 0;


// Display question
function displayQuestion() {

    answered = false;

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;

    progressElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    optionsElement.innerHTML = "";

    nextBtn.disabled = true;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next Question";

    current.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(button, option);
        });

        optionsElement.appendChild(button);

    });
}


// Check answer
function checkAnswer(button, selectedOption) {

    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;

    const optionButtons = optionsElement.querySelectorAll("button");

    // Disable all options
    optionButtons.forEach(optionButton => {
        optionButton.disabled = true;

        // Highlight the correct answer
        if (optionButton.textContent === correctAnswer) {
            optionButton.classList.add("correct");
        }
    });

    // Check selected answer
    if (selectedOption === correctAnswer) {

        score++;

        button.classList.add("correct");

    } else {

        button.classList.add("wrong");

    }

    scoreElement.textContent = `Score: ${score}`;

    nextBtn.disabled = false;
}


// Next question
nextBtn.addEventListener("click", () => {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        displayQuestion();

    } else {

        showResults();

    }

});


// Show final results
function showResults() {

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    finalScore.textContent =
        `You scored ${score} out of ${questions.length}!`;

}


// Restart quiz
restartBtn.addEventListener("click", () => {

    currentQuestion = 0;

    score = 0;

    answered = false;

    resultScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    displayQuestion();

});


// Start quiz
displayQuestion();
