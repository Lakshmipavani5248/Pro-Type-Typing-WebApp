import { db } from './firebase.js';
import { collection, addDoc } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const paragraphs = {
  easy: [`Learning to type correctly is an essential skill in the modern digital world.
It improves productivity and reduces fatigue.
Consistency is more important than speed when starting out.
Practice every day with focus and patience.
Allow your fingers to move naturally across the keyboard.
Avoid looking at the keys while typing.
Accuracy must come before speed.
Small improvements every day lead to great progress.
Build muscle memory through repetition.
Confidence will develop as you continue practicing.
Success is earned through effort and discipline.`],

  medium: [`Technology evolves faster than any previous generation has experienced.
Software engineers must continuously upgrade their skills.
Problem solving is the foundation of computer science.
Understanding algorithms improves logical thinking.
Clean code is easier to maintain and debug.
Collaboration is essential in large projects.
Communication bridges the gap between teams.
Testing ensures product reliability.
Performance optimization saves resources.
Security must never be overlooked.
Professional growth requires lifelong learning.`],

  hard: [`Artificial intelligence has transformed the future of computation.
Cloud computing enables scalable infrastructures.
Cybersecurity protects critical information systems.
Distributed networks power global communication.
Modern applications require efficient architectures.
System reliability ensures business continuity.
Data analysis drives intelligent decision making.
Optimization improves system performance significantly.
Software development is both an art and a science.
Innovation occurs through experimentation and research.
Sustainable engineering requires responsible design.`],

  scroll: [`Success begins with a single decision to improve yourself. Commitment strengthens your ability to persist through challenges. Consistency builds unstoppable momentum over time. Focus allows you to eliminate distractions. Hard work compounds when performed daily. Failures teach lessons that success never could. Growth demands stepping outside comfort zones. Discipline is the bridge between goals and achievement. Belief in yourself fuels progress. Persistence outlasts talent when talent fails to work. Your future is shaped by actions taken today.`]
};

const paragraphBox = document.getElementById("paragraphBox");
const inputBox = document.getElementById("inputBox");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const timerDisplay = document.getElementById("timer");

let timer;
let startTime;
let timerStarted = false;

function buildParagraph(text, singleLine = false) {
  paragraphBox.innerHTML = "";

  const wrapper = document.createElement("div");
  wrapper.className = singleLine ? "scroll-line" : "normal-line";

  [...text].forEach(char => {
    const span = document.createElement("span");
    span.textContent = char;
    span.className = "char";
    wrapper.appendChild(span);
  });

  paragraphBox.appendChild(wrapper);
  return wrapper;
}

function startTimer(seconds) {
  startTime = Date.now();
  let timeLeft = seconds;
  timerDisplay.textContent = formatTime(timeLeft);

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = formatTime(timeLeft);
    if (timeLeft <= 0) finishTest();
  }, 1000);
}

function formatTime(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

async function finishTest() {
  clearInterval(timer);
  inputBox.disabled = true;

  const chars = document.querySelectorAll(".char");
  const typed = inputBox.value;

  let correct = 0, wrong = 0;

  chars.forEach((span, i) => {
    if (typed[i] === span.textContent) correct++;
    else wrong++;
  });

  const minutes = (Date.now() - startTime) / 60000;
  const wpm = Math.round((typed.length / 5) / minutes);
  const accuracy = Math.round((correct / (correct + wrong)) * 100);

  let message = accuracy > 90 ? "Excellent accuracy! Keep pushing speed." :
                accuracy > 75 ? "Good job! Try to improve your speed." :
                "Focus on accuracy first — speed will come.";

  await addDoc(collection(db, "scores"), { wpm, accuracy, date: new Date() });

  alert(`WPM: ${wpm}\nAccuracy: ${accuracy}%\n${message}`);
}

startBtn.onclick = () => {
  clearInterval(timer);
  inputBox.value = "";
  inputBox.disabled = false;
  timerStarted = false;

  const mode = document.getElementById("difficulty").value;
  const text = paragraphs[mode][0];

  const isScroll = mode === "scroll";
  const wrapper = buildParagraph(text, isScroll);

  if (isScroll) {
    const words = text.split(" ").length;
    const duration = (words / 50) * 60;  // 50 WPM speed
    wrapper.classList.add("scroll-active");
    wrapper.style.animationDuration = `${duration}s`;
  }
};

inputBox.addEventListener("input", () => {

  if (!timerStarted) {
    const selected = document.getElementById("timeMode").value;
    if (selected !== "0") startTimer(parseInt(selected));
    timerStarted = true;
  }

  const chars = document.querySelectorAll(".char");
  const typed = inputBox.value.split("");

  chars.forEach((span, i) => {
    span.classList.remove("correct", "wrong", "active");

    if (typed[i] == null) span.classList.add("active");
    else if (typed[i] === span.textContent) span.classList.add("correct");
    else span.classList.add("wrong");
  });
});

restartBtn.onclick = () => {
  clearInterval(timer);
  inputBox.value = "";
  inputBox.disabled = true;
  paragraphBox.innerHTML = "";
  timerDisplay.textContent = "00:00";
  timerStarted = false;
};

inputBox.addEventListener("paste", e => e.preventDefault());
inputBox.addEventListener("copy", e => e.preventDefault());
inputBox.addEventListener("cut", e => e.preventDefault());