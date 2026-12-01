// Light / Dark Mode

const lightMode = document.querySelector(".light-mode");
const toggleIcon = lightMode.querySelector("img");

lightMode.addEventListener("click", () => {
    const isDarkMode = document.body.classList.toggle("dark-mode");

    toggleIcon.src = isDarkMode
        ? "svg/toggle_on_35dp_1F1F1F_FILL0_wght400_GRAD0_opsz40.svg"
        : "svg/toggle_off_35dp_1F1F1F_FILL0_wght400_GRAD0_opsz40.svg";

    lightMode.setAttribute("aria-pressed", isDarkMode);
});

// Quiz App

const questions = [
    {
        question: "What is the capital of Japan?",
        answers: [
            { text: "Bangkok", isCorrect: false },
            { text: "Seoul", isCorrect: false },
            { text: "Tokyo", isCorrect: true },
            { text: "Beijing", isCorrect: false },
        ]
    },
    {
        question: "True or False: The Pacific Ocean is larger in area than the Atlantic Ocean.",
        answers: [
            { text: "True", isCorrect: true },
            { text: "False", isCorrect: false },
        ]
    },
    {
        question: "Which continent is Egypt primarily located in?",
        answers: [
            { text: "South America", isCorrect: false },
            { text: "Australia", isCorrect: false },
            { text: "Africa", isCorrect: true },
            { text: "Europe", isCorrect: false },
        ]
    },
    {
        question: "True or False: Canada shares a land border with the United States.",
        answers: [
            { text: "False", isCorrect: false },
            { text: "True", isCorrect: true },
        ]
    },
    {
        question: "What is the official language of Brazil?",
        answers: [
            { text: "Portuguese", isCorrect: true },
            { text: "French", isCorrect: false },
            { text: "Italian", isCorrect: false },
            { text: "Spanish", isCorrect: false },
        ]
    },
    {
        question: "Which of the following are oceans on Earth? (Select all that apply)",
        multiple: true,
        answers: [
            { text: "Atlantic Ocean", isCorrect: true },
            { text: "Sahara Desert", isCorrect: false },
            { text: "Indian Ocean", isCorrect: true },
            { text: "The Nile", isCorrect: false },
        ]
    },
    {
        question: "True or False: The Sahara Desert is located in northern Africa.",
        answers: [
            { text: "False", isCorrect: false },
            { text: "True", isCorrect: true },
        ]
    },
    {
        question: "Which of the following countries are located in Europe? (Select all that apply)",
        multiple: true,
        answers: [
            { text: "Norway", isCorrect: true },
            { text: "New Zealand", isCorrect: false },
            { text: "Spain", isCorrect: true },
            { text: "Poland", isCorrect: true },
        ]
    },
    {
        question: "What is the capital city of Turkey?",
        answers: [
            { text: "Ankara", isCorrect: true },
            { text: "Istanbul", isCorrect: false },
            { text: "Athens", isCorrect: false },
            { text: "Sofia", isCorrect: false },
        ]
    },
    {
        question: "True or False: The Equator passes through South America and Africa.",
        answers: [
            { text: "True", isCorrect: true },
            { text: "False", isCorrect: false },
        ]
    }
];

const questionCounter = document.querySelector("#question-counter");
const questionElement = document.querySelector("#question");
const answerBtn = document.querySelector("#answer-btn");
const nextBtn = document.querySelector("#next-btn");
const checkBtn = document.querySelector("#check-btn");
const scoreCounter = document.querySelector("#score");

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

function updateScore() {
    scoreCounter.textContent = `Score: ${score}`;
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    updateScore();
    
    shuffledQuestions = [...questions];

    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));

        const temp = shuffledQuestions[i];
        shuffledQuestions[i] = shuffledQuestions[randomIndex];
        shuffledQuestions[randomIndex] = temp;
    }

    nextBtn.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const questionNum = currentQuestionIndex + 1;
    questionCounter.textContent = `Question ${questionNum} of ${questions.length}`;
    questionElement.textContent = currentQuestion.question;
    questionElement.classList.remove("failed", "good", "excellent");

    currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn");
    button.dataset.isCorrect = answer.isCorrect;
    answerBtn.appendChild(button);

    if (currentQuestion.multiple) {
        button.addEventListener("click", () => {
            button.classList.toggle("selected");
        });
    } else {
        button.addEventListener("click", selectAnswer);
    }
});

    if (currentQuestion.multiple) {
        checkBtn.hidden = false;
    }
}

function checkMultipleAnswers() {
    const buttons = Array.from(answerBtn.children);
    let allCorrect = true;

    buttons.forEach(button => {
        const selected = button.classList.contains("selected");
        const isCorrect = button.dataset.isCorrect === "true";

        if (isCorrect) {
            button.classList.add("correct");
        } else if (selected) {
            button.classList.add("incorrect");
        }

        if (selected !== isCorrect) {
            allCorrect = false;
        }

        button.disabled = true;
    });

    if (allCorrect) {
        score++;
    }

    updateScore();

    checkBtn.hidden = true;
    showNextBtn();
}

checkBtn.addEventListener("click", checkMultipleAnswers);

const resetState = () => {
    nextBtn.style.display = "none";
    answerBtn.replaceChildren();
    checkBtn.hidden = true;
};

function selectAnswer(e){
    const selectedBtn = e.target;
    const correct = selectedBtn.dataset.isCorrect === "true";
    if(correct){
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerBtn.children).forEach(button => {
        if (button.dataset.isCorrect === "true"){
            button.classList.add("correct");
        }

        button.disabled = true;

    })

    updateScore();

    showNextBtn();
}

function showNextBtn() {
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = "Se resultat";
    } else {
        nextBtn.textContent = "Next";
    }

    nextBtn.style.display = "block";
}

function showScore(){
    resetState();
    questionCounter.textContent = "";

    const percentage = (score / questions.length) * 100;
    let resultText;
    let resultClass;

    if (percentage < 50) {
        resultText = "Underkänt";
        resultClass = "failed";
    } else if (percentage <= 75) {
        resultText = "Bra";
        resultClass = "good";
    } else {
        resultText = "Riktigt bra jobbat";
        resultClass = "excellent";
    }

    questionElement.textContent =
        `Du fick ${score} av ${questions.length} rätt. ${resultText}!`;

    questionElement.classList.remove("failed", "good", "excellent");
    questionElement.classList.add(resultClass);

    nextBtn.textContent = "Play Again";
    nextBtn.style.display = "block";
}

function handleNextBtn(){
    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showScore();
    }
}

nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length){
        handleNextBtn();
    } else {
        startQuiz();
    }
})

startQuiz();