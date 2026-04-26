const quizAppData = [
    {
        question: "What is the capital of Nigeria?",
        options: ["Adamawa", "Kogi", "Zamfara", "None"],
        answer: "None" 
    },
    {
        question: "What is the capital of France?",
        options: ["London", "Paris", "Berlin", "Madrid"],
        answer: "Paris"
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Mars", "Jupiter", "Saturn", "Neptune"],
        answer: "Jupiter"
    }
];

let currentQuizIndex = 0;
let score = 0;

// DOM
const questionHeading = document.getElementById('question');
const optionLabels = [
    document.getElementById('option1'),
    document.getElementById('option2'),
    document.getElementById('option3'),
    document.getElementById('option4')
];
const allAnswerInputs = document.querySelectorAll('input[name="quiz"]');
const submitBtn = document.querySelector('.btn button');


// FUNCTION TO LOAD THE QUIZ QUESTIONS
function loadQuiz() {
    deselectAnswers();
    const currentData = quizAppData[currentQuizIndex];

    // SELECTING THE QUESTIONS
    questionHeading.innerText = currentData.question;

    // SELECTING THE OPTINS
    currentData.options.forEach((text, index) => {
        optionLabels[index].innerText = text;
    });
}

function deselectAnswers() {
    allAnswerInputs.forEach(input => input.checked = false);
}

function getSelectedText() {
    let chosenText = undefined;

    if (document.getElementById('choice1').checked) {
        chosenText = document.getElementById('option1').innerText;
    } else if (document.getElementById('choice2').checked) {
        chosenText = document.getElementById('option2').innerText;
    } else if (document.getElementById('choice3').checked) {
        chosenText = document.getElementById('option3').innerText;
    } else if (document.getElementById('choice4').checked) {
        chosenText = document.getElementById('option4').innerText;
    }

    return chosenText;
}

submitBtn.addEventListener('click', () => {
    const selectedAnswer = getSelectedText();

    if (selectedAnswer) {
        if (selectedAnswer === quizAppData[currentQuizIndex].answer) {
            score++;
        }

        currentQuizIndex++;

        if (currentQuizIndex < quizAppData.length) {
            loadQuiz();
        } else {
            document.querySelector('.quiz').innerHTML = `
                <h2 style="text-align: center; padding: 2rem;">Finished! Score: ${score}/${quizAppData.length}</h2>
                <div class="btn"><button onclick="location.reload()">Restart</button></div>
            `;
        }
    } else {
        alert("Please select an answer!");
    }
});

loadQuiz();