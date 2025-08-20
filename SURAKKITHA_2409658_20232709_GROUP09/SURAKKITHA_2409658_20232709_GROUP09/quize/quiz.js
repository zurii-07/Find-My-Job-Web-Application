const questions = [
    {
        question: "What is a common mistake to avoid during a job interview?",
        answers: [
            { text: "Asking about the company culture", correct: false },
            { text: "Being honest about your weaknesses", correct: true },
            { text: "Checking your phone", correct: false },
            { text: "Being late", correct: false },
        ]
    },
    {
        question: "What is a common benefit of doing an internship?",
        answers: [
            { text: "Guaranteed job placement", correct: false },
            { text: "Gaining hands-on experience in your field", correct: true },
            { text: "Earning a high salary", correct: false },
            { text: "Traveling to different countries", correct: false },
        ]
    },
    {
        question: "Which of the following is an effective way to follow up after a job interview?",
        answers: [
            { text: "Sending a thank-you email", correct: true },
            { text: "Calling every day", correct: false },
            { text: "Sending a gift", correct: false },
            { text: "Visiting the office unannounced", correct: false },
        ]
    },
    {
        question: "Which platform is most commonly used by recruiters to find potential candidates?",
        answers: [
            { text: "LinkedIn", correct: true },
            { text: "Facebook", correct: false },
            { text: "Twitter", correct: false },
            { text: "Instagram", correct: false },
        ]
    },
    {
        question: "Which industry is known for having the highest average salaries in recent years?",
        answers: [
            { text: "Healthcare", correct: false },
            { text: "Information Technology", correct: true },
            { text: "Education", correct: false },
            { text: "Retail", correct: false },
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

// Get audio elements
const correctSound = document.getElementById("correct-sound");
const wrongSound = document.getElementById("wrong-sound");

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.classList.add("btn");
        button.innerText = answer.text;
        button.addEventListener("click", () => selectAnswer(answer.correct));
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(isCorrect) {
    // Play the appropriate sound
    if (isCorrect) {
        score += 2;
        correctSound.play(); // Play correct sound
    } else {
        score -= 1;
        wrongSound.play(); // Play wrong sound
    }

    // Disable buttons after selection
    Array.from(answerButtons.children).forEach(button => {
        button.disabled = true;
    });

    // Show the next button
    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        questionElement.innerHTML = `Quiz completed! Your score is ${score}.`;
        answerButtons.innerHTML = "";
        nextButton.style.display = "none";
    }
});

startQuiz();
