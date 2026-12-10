// quiz.js
    // Hanterar quizets logik

// Alla element som används i quizet.

const questionCounter = document.querySelector("#question-counter");
const quizProgress = document.querySelector("#quiz-progress");
const questionElement = document.querySelector("#question");
const answerBtn = document.querySelector("#answer-btn");
const nextBtn = document.querySelector("#next-btn");
const checkBtn = document.querySelector("#check-btn");
const scoreCounter = document.querySelector("#score");
const questionResultsElement = document.querySelector("#question-results");
const homeLink = document.querySelector("#home-link");

let answerOutcomes = [];

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Denna funktionen uppdaterar poängräknaren på sidan.

function updateScore() {
    scoreCounter.textContent = `Poäng: ${score}`;
}

// Denna funktionen startar quizet och blandar frågorna.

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

    answerOutcomes = [];
    questionResultsElement.replaceChildren();
    
    nextBtn.innerHTML = "Next";
    showQuestion();
    
    homeLink.hidden = true;
}

// Denna funktionen visar frågorna och svarsalternativen på sidan.

function showQuestion(){
    resetState();
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const questionNum = currentQuestionIndex + 1;
    questionCounter.textContent = `Fråga ${questionNum} av ${questions.length}`;
    questionElement.textContent = currentQuestion.question;
    questionElement.classList.remove("failed", "good", "excellent");

    quizProgress.max = questions.length;
    quizProgress.value = questionNum;
    quizProgress.hidden = false;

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

// Denna funktionen kontrollerar svaren för frågor med flera svarsalternativ.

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

    answerOutcomes[currentQuestionIndex] = allCorrect;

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

// Denna funktionen hanterar när ett svarsalternativ väljs.

function selectAnswer(e){
    const selectedBtn = e.target;
    const correct = selectedBtn.dataset.isCorrect === "true";
    answerOutcomes[currentQuestionIndex] = correct;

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

// Denna funktionen visar nästa knapp när ett svar har valts.

function showNextBtn() {
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = "Se resultat";
    } else {
        nextBtn.textContent = "Nästa fråga";
    }

    nextBtn.style.display = "block";
}

// Denna funktionen visar poängen och resultatet efter att quizet är klart.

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

    nextBtn.textContent = "Börja om";
    nextBtn.style.display = "block";
    homeLink.hidden = false;

    questionResultsElement.replaceChildren();

    shuffledQuestions.forEach((question, index) => {
        const isCorrect = answerOutcomes[index];
        const item = document.createElement("li");

        item.classList.add(
            "question-result",
            isCorrect ? "correct" : "incorrect"
        );

        const correctAnswers = question.answers
        .filter(answer => answer.isCorrect)
        .map(answer => answer.text)
        .join(", ");

    item.textContent = `${isCorrect ? "Rätt" : "Fel"}: ${question.question}${
        isCorrect ? "" : `\nRätt svar: ${correctAnswers}`
    }`;

        questionResultsElement.appendChild(item);

        quizProgress.hidden = true;
    });
}

// Denna funktionen hanterar vad som händer när nästa knapp klickas.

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

// Til slut startar vi quizet när sidan laddas.

startQuiz();