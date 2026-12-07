const questionBank = {
  "C Programming": [
    { question: "Who developed C language?", options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Guido van Rossum"], answer: 0 },
    { question: "Which symbol ends a C statement?", options: [".", ";", ":", ","], answer: 1 },
    { question: "Which function is used to print output?", options: ["scanf()", "main()", "printf()", "print()"], answer: 2 },
    { question: "Which header file is used for printf()?", options: ["stdio.h", "math.h", "string.h", "stdlib.h"], answer: 0 },
    { question: "Which data type stores an integer?", options: ["float", "char", "int", "double"], answer: 2 }
  ],

  "Computer Science": [
    { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Control Processing Unit"], answer: 0 },
    { question: "Which is an input device?", options: ["Monitor", "Keyboard", "Printer", "Speaker"], answer: 1 },
    { question: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Run Access Memory", "Read And Memory"], answer: 1 },
    { question: "Which is an operating system?", options: ["Windows", "Google", "HTML", "Python"], answer: 0 },
    { question: "Which device stores data?", options: ["Mouse", "Keyboard", "Hard Disk", "Monitor"], answer: 2 }
  ],

  "Mathematics": [
    { question: "What is 5 + 5?", options: ["8", "10", "12", "15"], answer: 1 },
    { question: "What is 10 × 2?", options: ["10", "15", "20", "25"], answer: 2 },
    { question: "What is the square of 4?", options: ["8", "12", "16", "20"], answer: 2 },
    { question: "What is 100 divided by 10?", options: ["5", "10", "20", "50"], answer: 1 },
    { question: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], answer: 1 }
  ],

  "General Knowledge": [
    { question: "What is the capital of India?", options: ["Mumbai", "Chennai", "New Delhi", "Kolkata"], answer: 2 },
    { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Venus", "Jupiter"], answer: 1 },
    { question: "How many days are there in a week?", options: ["5", "6", "7", "8"], answer: 2 },
    { question: "Which is the national animal of India?", options: ["Lion", "Tiger", "Elephant", "Deer"], answer: 1 },
    { question: "Which is the largest ocean?", options: ["Indian", "Atlantic", "Arctic", "Pacific"], answer: 3 }
  ]
};

let questions = [];
let current = 0;
let score = 0;
let answered = false;

const form = document.getElementById("quizForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const subject = document.getElementById("subject").value;
  const count = Number(document.getElementById("count").value);

  questions = [...(questionBank[subject] || [])];

  if (questions.length === 0) {
    document.getElementById("status").textContent =
      "No questions available.";
    return;
  }

  questions = questions.slice(0, count);
  current = 0;
  score = 0;

  form.classList.add("hidden");
  document.getElementById("resultPanel").classList.add("hidden");
  document.getElementById("quizPanel").classList.remove("hidden");
  document.getElementById("status").textContent = "";

  showQuestion();
});

function showQuestion() {
  answered = false;

  const q = questions[current];

  document.getElementById("questionText").textContent =
    (current + 1) + ". " + q.question;

  document.getElementById("feedback").textContent = "";

  const options = document.getElementById("options");
  options.innerHTML = "";

  q.options.forEach(function(option, index) {
    const btn = document.createElement("button");

    btn.textContent = String.fromCharCode(65 + index) + ". " + option;

    btn.onclick = function() {
      checkAnswer(index);
    };

    options.appendChild(btn);
  });

  document.getElementById("nextBtn").disabled = true;
}

function checkAnswer(index) {
  if (answered) return;

  answered = true;

  const correct = questions[current].answer;
  const buttons = document.querySelectorAll("#options button");

  if (index === correct) {
    score++;
    document.getElementById("feedback").textContent =
      "Correct Answer!";
  } else {
    document.getElementById("feedback").textContent =
      "Wrong Answer! Correct answer: " +
      questions[current].options[correct];
  }

  buttons.forEach(function(btn) {
    btn.disabled = true;
  });

  document.getElementById("nextBtn").disabled = false;
}

document.getElementById("nextBtn").onclick = function() {
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  document.getElementById("quizPanel").classList.add("hidden");
  document.getElementById("resultPanel").classList.remove("hidden");

  document.getElementById("scoreText").textContent =
    score + " / " + questions.length;

  document.getElementById("resultMessage").textContent =
    "Thank you for completing the quiz!";
};

document.getElementById("restartBtn").onclick = function() {
  document.getElementById("resultPanel").classList.add("hidden");
  form.classList.remove("hidden");
  document.getElementById("status").textContent = "";

  current = 0;
  score = 0;
};
