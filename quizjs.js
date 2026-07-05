const questions = [
  { text: "What is Full Form of HTML", type: "mcq", options: ["Hyper Text Language", "High Text Language", "Hyper Title Language"], answer: 0 },
  { text: "Select programming languages:", type: "multi", options: ["Java", "HTML", "Python"], answer: [0,2] },
  { text: "CSS Full Form ____", type: "text", answer: "Cascading Style Sheets" },
  { text: "HTML builds the structure", type: "truefalse", options: ["True", "False"], answer: 0 }
];

let currentQuestion = 0;
let score = 0;
let selected = [];

function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("progress").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById("question").textContent = q.text;

  const optionDiv = document.getElementById("options");
  optionDiv.innerHTML = "";
  selected = [];

  if (q.type === "mcq") {
    q.options.forEach((opt, i) => {
      optionDiv.innerHTML += `<button onclick="selectOption(${i})">${opt}</button>`;
    });
  } else if (q.type === "multi") {
    q.options.forEach((opt, i) => {
      optionDiv.innerHTML += `<label><input type="checkbox" onclick="toggleOption(${i})"> ${opt}</label><br>`;
    });
  } else if (q.type === "text") {
    optionDiv.innerHTML = `<input type="text" id="textAnswer" placeholder="Type your answer">`;
  } else if (q.type === "truefalse") {
    q.options.forEach((opt, i) => {
      optionDiv.innerHTML += `<button onclick="selectOption(${i})">${opt}</button>`;
    });
  }

  document.getElementById("feedback").textContent = "";
}

function selectOption(index) {
  selected = [index]; 
}

function toggleOption(index) {
  if (selected.includes(index)) {
    selected = selected.filter(i => i !== index);
  } else {
    selected.push(index);
  }
}

document.getElementById("submit").addEventListener("click", () => {
  const q = questions[currentQuestion];
  let correct = false;

  if (q.type === "mcq" || q.type === "truefalse") {
    if (selected.length === 0) {
      document.getElementById("feedback").textContent = "Please select an option!";
      return;
    }
    correct = selected[0] === q.answer;
  } else if (q.type === "multi") {
    correct = JSON.stringify(selected.sort()) === JSON.stringify(q.answer.sort());
  } else if (q.type === "text") {
    const ans = document.getElementById("textAnswer").value.trim();
    if (!ans) {
      document.getElementById("feedback").textContent = "Please enter an answer!";
      return;
    }
    correct = ans.toLowerCase() === q.answer.toLowerCase();
  }

  if (correct) {
    score++;
    document.getElementById("feedback").textContent = "Correct!";
  } else {
    document.getElementById("feedback").textContent = "Wrong!";
  }

  currentQuestion++;
  if (currentQuestion < questions.length) {
    setTimeout(loadQuestion, 1000);
  } else {
    document.getElementById("question").textContent = "Quiz Finished!";
    document.getElementById("options").innerHTML = "";
    document.getElementById("submit").style.display = "none";
    document.getElementById("score").textContent =
      `Final Score: ${score} / ${questions.length}`;
  }
});

loadQuestion();
