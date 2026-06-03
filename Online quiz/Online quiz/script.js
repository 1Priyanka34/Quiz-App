const quizData = [
    // HTML Questions
    {
        question: "1. What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "None of these"],
        answer: 0
    },
    {
    question: "2. Which HTML attribute is used to specify the URL of the page the link goes to?",
    options: ["href", "src", "alt", "title"],
    answer: 0
    },
    {
        question: "3. Which one is used to provide an advisory title for an element?",
        options: ["title", "alt", "tooltip", "desc"],
        answer: 0
    },
    {
    question: "4. Which HTML attribute is used to specify the URL of the page the link goes to?",
    options: ["href", "src", "alt", "title"],
    answer: 0
    },
    {
    question: "5. What is the correct HTML element for creating a paragraph?",
    options: ["p", "para", "paragraph", "text"],
    answer: 0
    },

    // CSS Questions
    {
        question: "6. What does CSS stand for?",
        options: ["Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets", "Computer Style Sheets"],
        answer: 0
    },
    {
        question: "7. Which property is used to change the background color in CSS?",
        options: ["color", "bgcolor", "background-color", "background"],
        answer: 2
    },
    {
        question: "8. How do you select an element with id 'demo' in CSS?",
        options: ["#demo", ".demo", "demo", "id.demo"],
        answer: 0
    },
    {
        question: "9. Which CSS property controls the text size?",
        options: ["font-size", "text-size", "size", "font-style"],
        answer: 0
    },
    {
        question: "10. Which of the following is correct CSS syntax?",
        options: ["body:color:black;", "body {color: black;}", "{body;color:black;}", "body = color:black;"],
        answer: 1
    },

    // JavaScript Questions
    {
        question: "11. Which event occurs when the user clicks on an HTML element?",
        options: ["onclick", "onchange", "onmouseover", "onmouseclick"],
        answer: 0
    },
    {
        question: "12. How do you write 'Hello World' in an alert box?",
        options: ["alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');", "msgBox('Hello World');"],
        answer: 2
    },
    {
        question: "13. Which operator is used to assign a value to a variable?",
        options: ["=", "==", "===", ":"],
        answer: 0
    },
    {
        question: "14. Which method is used to convert JSON data to a JavaScript object?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.fromObject()", "JSON.toObject()"],
        answer: 0
    },
    {
        question: "15. How can you detect the browser type of a client?",
        options: ["navigator.appName", "browser.name", "client.browser", "window.browser"],
        answer: 0
    },
];


// Set timer
let time = 15 * 60;
let timerInterval;

// Set current question index
let currentQuestion = 0;
let score = 0;
let userAnswers = new Array(quizData.length).fill(null);

// Get elements
const timerElement = document.getElementById('timer');
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');
const submitButton = document.getElementById('submit-btn');

// Start timer
function startTimer() {
    timerInterval = setInterval(() => {
        time--;
        const minutes = Math.floor(time / 60);
        const seconds = time % 60;
        timerElement.innerText = `Time: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        if (time === 0) {
            clearInterval(timerInterval);
            submitQuiz();
        }
    }, 1000);
}

// Load question
function loadQuestion() {
    const question = quizData[currentQuestion];
    questionElement.innerText = question.question;
    optionsElement.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        const isChecked = userAnswers[currentQuestion] === index ? 'checked' : '';
        optionElement.innerHTML = `
            <input type="radio" id="option-${index}" name="option" value="${index}" ${isChecked}>
            <label for="option-${index}">${option}</label>
        `;
        optionsElement.appendChild(optionElement);
    });

    // Disable prev button on first question
    prevButton.disabled = currentQuestion === 0;
    // Show submit on last question
    submitButton.style.display = currentQuestion === quizData.length - 1 ? 'inline-block' : 'none';
    nextButton.style.display = currentQuestion === quizData.length - 1 ? 'none' : 'inline-block';
}

// Check answer
function checkAnswer() {
    const selectedOption = document.querySelector('input[name="option"]:checked');
    if (selectedOption) {
        userAnswers[currentQuestion] = parseInt(selectedOption.value);
    }
}

// Previous question
prevButton.addEventListener('click', () => {
    checkAnswer();
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
});

// Next question
nextButton.addEventListener('click', () => {
    checkAnswer();
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
});

// Submit quiz
submitButton.addEventListener('click', submitQuiz);

function submitQuiz() {
    checkAnswer();
    clearInterval(timerInterval);
    
    let score = 0;
    let attempted = 0;

    userAnswers.forEach((answer, index) => {
        // If answer is not null, it was attempted
        if (answer !== null) {
            attempted++;
            // Check if the attempted answer is correct
            if (answer === quizData[index].answer) {
                score++;
            }
        }
    });

    // Save all stats for the result page
    localStorage.setItem('score', score);
    localStorage.setItem('total', quizData.length);
    localStorage.setItem('attempted', attempted);
    localStorage.setItem('unattempted', quizData.length - attempted);
    
    window.location.href = 'result.html';
}


// Initialize quiz
startTimer();
loadQuestion();