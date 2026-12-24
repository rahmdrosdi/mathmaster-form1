
const questions = [
  {
    question: "What is -8 + 13?",
    options: ["-21", "-5", "5", "21"],
    answer: 2,
    explanation: "-8 + 13 = 5. Starting at -8 and moving 13 steps to the right gives 5."
  },
  {
    question: "What is -6 × 4?",
    options: ["24", "-24", "10", "-10"],
    answer: 1,
    explanation: "A negative number multiplied by a positive number gives a negative result."
  },
  {
    question: "Calculate 3/4 + 1/4.",
    options: ["1/2", "1", "2", "3/8"],
    answer: 1,
    explanation: "The denominators are the same. Add the numerators: 3/4 + 1/4 = 4/4 = 1."
  },
  {
    question: "What is 0.5 expressed as a fraction?",
    options: ["1/4", "1/3", "1/2", "3/4"],
    answer: 2,
    explanation: "0.5 = 5/10 = 1/2."
  },
  {
    question: "What is -15 ÷ 3?",
    options: ["5", "-5", "-45", "45"],
    answer: 1,
    explanation: "A negative number divided by a positive number gives a negative result."
  },
  {
    question: "Which number is the greatest?",
    options: ["-7", "-2", "-10", "-5"],
    answer: 1,
    explanation: "-2 is greatest because it is closest to zero."
  },
  {
    question: "Calculate 2.5 + 1.75.",
    options: ["3.25", "4.25", "4.75", "3.75"],
    answer: 1,
    explanation: "2.50 + 1.75 = 4.25."
  },
  {
    question: "What is 2/3 of 12?",
    options: ["4", "6", "8", "10"],
    answer: 2,
    explanation: "12 ÷ 3 × 2 = 8."
  },
  {
    question: "Calculate -4 - 7.",
    options: ["3", "-3", "11", "-11"],
    answer: 3,
    explanation: "Starting at -4 and subtracting 7 gives -11."
  },
  {
    question: "What is 1/2 × 3/4?",
    options: ["3/8", "4/6", "2/8", "3/6"],
    answer: 0,
    explanation: "Multiply the numerators and denominators: (1 × 3)/(2 × 4) = 3/8."
  }
];

let currentQuestion = 0;
let score = 0;

function checkAnswer(selectedOption) {
  const question = questions[currentQuestion];

  if (selectedOption === question.answer) {
    score++;
    return {
      correct: true,
      explanation: question.explanation
    };
  }

  return {
    correct: false,
    explanation: question.explanation
  };
}

function nextQuestion() {
  currentQuestion++;
}

function getScore() {
  return score;
}
function startQuiz() {
  currentQuestion = 0;
  score = 0;
  document.querySelector(".topics").style.display = "none";
  document.getElementById("quiz-area").style.display = "block";
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestion];

  document.getElementById("question-number").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  document.getElementById("question-text").textContent = q.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("next-button").style.display = "none";

  const optionsArea = document.getElementById("answer-options");
  optionsArea.innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.style.display = "block";
    button.style.width = "100%";
    button.style.margin = "10px 0";
    button.style.textAlign = "left";
    button.onclick = () => selectAnswer(index);
    optionsArea.appendChild(button);
  });
}

function selectAnswer(index) {
  const result = checkAnswer(index);
  const q = questions[currentQuestion];
  const feedback = document.getElementById("feedback");

  if (result.correct) {
    feedback.textContent = "Correct! Well done! " + result.explanation;
    feedback.style.color = "green";
  } else {
    feedback.textContent = "Not quite! The correct answer is " +
      q.options[q.answer] + ". " + result.explanation;
    feedback.style.color = "red";
  }

  document.querySelectorAll("#answer-options button").forEach(button => {
    button.disabled = true;
  });

  document.getElementById("next-button").style.display = "inline-block";

  if (currentQuestion === questions.length - 1) {
    document.getElementById("next-button").textContent = "See My Results";
  }
}

function goToNextQuestion() {
  nextQuestion();

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  document.getElementById("question-number").style.display = "none";
  document.getElementById("question-text").style.display = "none";
  document.getElementById("answer-options").style.display = "none";
  document.getElementById("feedback").style.display = "none";
  document.getElementById("next-button").style.display = "none";
  document.getElementById("quiz-result").style.display = "block";

  document.getElementById("final-score").textContent =
    `You scored ${getScore()} out of ${questions.length}!`;
}
