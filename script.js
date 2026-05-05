console.log("JS is connected");
const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "High Tech Modern Language",
    ],
    answer: 0,
  },
  {
    question: "What is CSS used for?",
    options: [
      "Adding structure to a page",
      "Styling and designing a page",
      "Storing website data",
      "Creating a server",
    ],
    answer: 1,
  },
  {
    question: "Which language adds interactivity to a website?",
    options: ["HTML", "CSS", "JavaScript", "Markdown"],
    answer: 2,
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    options: ["<p>", "<h1>", "<div>", "<button>"],
    answer: 1,
  },
  {
    question: "Which CSS property changes the text color?",
    options: ["font-size", "background-color", "color", "padding"],
    answer: 2,
  },
];

// 0 = first answer
// 1 = second answer
// 2 = third answer
// 3 = fourth answer

const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];

  // show question
  questionContainer.textContent = currentQuestion.question;

  // clear old buttons
  optionsContainer.innerHTML = "";

  // create buttons
  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    optionsContainer.appendChild(button);
  });
}
loadQuestion();

function checkAnswer(selectedIndex) {
  const correctIndex = quizData[currentQuestionIndex].answer;

  const buttons = optionsContainer.querySelectorAll("button");

  buttons.forEach((button, index) => {
    // disable all buttons
    button.disabled = true;

    // highlight correct answer
    if (index === correctIndex) {
      button.style.backgroundColor = "green";
    }

    // highlight wrong selected answer
    if (index === selectedIndex && selectedIndex !== correctIndex) {
      button.style.backgroundColor = "red";
    }
  });

  // update score
  if (selectedIndex === correctIndex) {
    score++;
    console.log("Correct!");
  } else {
    console.log("Wrong!");
  }

  console.log(score);
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < quizData.length - 1) {
    currentQuestionIndex++;
    loadQuestion();
  } else {
    showScore();
  }
});
const quizContainer = document.getElementById("quiz-container");
const scoreContainer = document.getElementById("score-container");
const scoreText = document.getElementById("score");
const restartButton = document.getElementById("restart-button");

function showScore() {
  quizContainer.classList.add("hidden");
  scoreContainer.classList.remove("hidden");

  scoreText.textContent = `You scored ${score} out of ${quizData.length}`;
}

restartButton.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;

  scoreContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");

  loadQuestion();
});
