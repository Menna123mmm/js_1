var questions = [
  {
    question: "Which keyword declares a constant in JavaScript?",
    answers: ["var", "let", "const", "define"],
    correct: "const",
  },
  {
    question: "Which method converts JSON string into an object?",
    answers: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "toObject()"],
    correct: "JSON.parse()",
  },
  {
    question: "Which company developed JavaScript?",
    answers: ["Microsoft", "Netscape", "Google", "Oracle"],
    correct: "Netscape",
  },
  {
    question: "What is the default value of uninitialized variables?",
    answers: ["null", "undefined", "0", "NaN"],
    correct: "undefined",
  },
  {
    question: "Which method adds an element to the end of an array?",
    answers: ["pop()", "push()", "shift()", "slice()"],
    correct: "push()",
  },
  {
    question: "Which keyword declares a variable?",
    answers: ["let", "print", "echo", "define"],
    correct: "let",
  },
  {
    question: "Which operator checks value and type?",
    answers: ["==", "=", "===", "!="],
    correct: "===",
  },
  {
    question: "Which method converts a string to uppercase?",
    answers: ["upper()", "toUpperCase()", "uppercase()", "toUpper()"],
    correct: "toUpperCase()",
  },
  {
    question: "Which symbol is used for comments?",
    answers: ["//", "##", "!!", "**"],
    correct: "//",
  },
  {
    question: "Which method removes the last array element?",
    answers: ["push()", "shift()", "pop()", "unshift()"],
    correct: "pop()",
  },
  {
    question: "What does typeof return?",
    answers: ["Variable value", "Data type", "Array", "Object value"],
    correct: "Data type",
  },
  {
    question: "Which function displays a message?",
    answers: ["alert()", "prompt()", "confirm()", "write()"],
    correct: "alert()",
  },
  {
    question: "Which keyword is used to create a function?",
    answers: ["function", "method", "func", "create"],
    correct: "function",
  },
  {
    question: "What does isNaN('text') return?",
    answers: ["true", "false", "NaN", "undefined"],
    correct: "true",
  },
  {
    question: "Which event fires when a user clicks a button?",
    answers: ["onmouseover", "onclick", "onchange", "onload"],
    correct: "onclick",
  },
];

var currentQuestion = 0;
var userAnswers = [];
var timeLeft = 120;
var timer;

function startExam() {
  document.getElementById("start").style.display = "none";
  document.getElementById("exam").style.display = "block";
  timer = setInterval(updateTimer, 1000);
  showQ();
}

function updateTimer() {
  timeLeft = timeLeft - 1;

  var minutes = Math.floor(timeLeft / 60);
  var seconds = timeLeft % 60;

  if (minutes < 10) {
    minutes = "0" + minutes;
  }
  if (seconds < 10) {
    seconds = "0" + seconds;
  }
  document.getElementById("timer").innerHTML = `
    Time Left: ${minutes} : ${seconds}`;
  if (timeLeft <= 0) {
    finishExam();
  }
}
function showQ() {
  var q = questions[currentQuestion];

  document.getElementById("question").innerHTML =
    currentQuestion + 1 + ". " + q.question;

  var html = "";
  for (var i = 0; i < q.answers.length; i++) {
    var checked = "";
    if (userAnswers[currentQuestion] == q.answers[i]) {
      checked = "checked";
    }
    html = `${html} <input type="radio" name="answer" value= ${q.answers[i]} ${checked} >  ${q.answers[i]}`;
  }
  document.getElementById("answers").innerHTML = html;

  if (currentQuestion == 0) {
    document.getElementById("previous").style.display = "none";
  } else {
    document.getElementById("previous").style.display = "inline";
  }
  if (currentQuestion == questions.length - 1) {
    document.getElementById("next").style.display = "none";
    document.getElementById("submit").style.display = "inline";
  } else {
    document.getElementById("next").style.display = "inline";
    document.getElementById("submit").style.display = "none";
  }
}
function saveAnswer() {
  var selected = document.querySelector('input[name="answer"]:checked');
  if (selected != null) {
    userAnswers[currentQuestion] = selected.value;
  }
}
function nextQuestion() {
  saveAnswer();
  currentQuestion = currentQuestion + 1;
  showQ();
}

function previousQuestion() {
  saveAnswer();
  currentQuestion = currentQuestion - 1;
  showQ();
}
function finishExam() {
  saveAnswer();
  clearInterval(timer);
  var name = document.getElementById("username").value;
  var score = 0;
  for (var i = 0; i < questions.length; i++) {
    if (userAnswers[i] == questions[i].correct) {
      score = score + 1;
    }
  }

  var percentage = (score / questions.length) * 100;
  var result = document.getElementById("result");

  if (percentage >= 50) {
    result.innerHTML = "! You passed! Score: " + percentage + "%";
    result.style.color = "green";
  } else {
    result.innerHTML = " you failed! Score: " + percentage + "%";
    result.style.color = "red";
  }

  document.getElementById("previous").disabled = true;
  document.getElementById("next").disabled = true;
  document.getElementById("submit").disabled = true;
}
