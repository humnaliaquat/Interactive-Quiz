let currentQuestionIndex = 0;
let score = 0;
let questions = [];

async function loadQuestions() {
  try {
    const res = await fetch("./data/questions.json");
    questions = await res.json();
    showQuestion();
  } catch (err) {
    console.error("Failed to load questions:", err);
  }
}

function showQuestion() {
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const current = questions[currentQuestionIndex];

  questionEl.textContent = current.question;
  optionsEl.innerHTML = ""; // clear old options

  current.options.forEach((option) => {
    const li = document.createElement("li");
    li.textContent = option;
    li.classList.add("option");

    li.onclick = () => {
      // remove old selection
      document
        .querySelectorAll(".option")
        .forEach((opt) => opt.classList.remove("selected"));
      li.classList.add("selected");

      // check answer
      checkAnswer(option, current.answer);
    };

    optionsEl.appendChild(li);
    progress();
    progressBar();
  });
}

function checkAnswer(selected, correct) {
  if (selected === correct) {
    score++;
  }
}

function nextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    localStorage.setItem("quizScore", score);
    localStorage.setItem("totalQuestions", questions.length);
    // hide the quiz content
    document.querySelector(".content").style.display = "none";

    // show result
    const resultDiv = document.getElementById("result");
    resultDiv.style.display = "flex";
    resultDiv.style.flexDirection = "column";
    resultDiv.style.justifyContent = "center";
    resultDiv.style.alignItems = "center";
    resultDiv.style.gap = "10px";

    resultDiv.innerHTML = `
      <h2>Quiz Finished</h2>
      <p>Your Score: ${score} / ${questions.length}</p>
      <button class="restart" onclick="restartQuiz()">Restart Quiz</button>
    `;
  }
}
function restartQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  localStorage.removeItem("quizScore");
  localStorage.removeItem("totalQuestions");
  // reset views
  document.querySelector(".content").style.display = "flex";
  document.getElementById("result").style.display = "none";

  showQuestion();
}

// Event listener for next button
document.addEventListener("click", function (e) {
  if (e.target.matches(".nextBtn")) {
    nextQuestion();
  }
});
function previousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  } else {
    alert("You cannot go back any further: ");
  }
}
document.addEventListener("click", function (e) {
  if (e.target.matches(".PreviousBtn")) {
    previousQuestion();
  }
});
function progress() {
  const text = document.querySelector(".progress-text");
  text.innerHTML = `Question ${currentQuestionIndex + 1} of ${
    questions.length
  }`;
}
function progressBar() {
  const area = document.getElementById("progress-bar");
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  area.style.width = `${progress}%`;
}

window.onload = loadQuestions;
