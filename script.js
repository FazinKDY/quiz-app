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
  },
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

let currentQuestion = 0;
let answered = false;
let score = 0;

function displayQuestion() {

    answered = false;

    questionElement.textContent = questions[currentQuestion].question;
    optionsElement.innerHTML = "";

    questions[currentQuestion].options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;

        button.addEventListener("click", () => {
            // Check the answer here
            if (!answered) {
                answered = true;
                if (option === questions[currentQuestion].answer) {
                    score++;
                    alert("Correct answer!");
                } else {
                    alert("Wrong answer!");
                }
            }
        });

        optionsElement.appendChild(button);
    });
}

// Next button event listener goes here
nextBtn.addEventListener("click", () => {
    // Move to next question here
    if (answered) {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            displayQuestion();
        } else {
            alert("Quiz completed!");
            alert(`Your score is: ${score} out of ${questions.length}`);
            currentQuestion = 0; // Reset to the first question
            score = 0; // Reset the score
            displayQuestion(); // Display the first question again
        }
    } else {
        alert("Please answer the question before moving to the next one.");
    }
});

displayQuestion();