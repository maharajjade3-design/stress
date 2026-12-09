

const button = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const continueButton = document.getElementById("continue");

const chapter2 = document.getElementById("chapter2");
const secretMessage = document.getElementById("secretMessage");
const secretText = document.getElementById("secretText");
const progressText = document.getElementById("progressText");
const nextChapter = document.getElementById("nextChapter");

const secrets = [
  "I genuinely love hanging out together and being in your company. ♡",

  "Sometimes I catch myself smiling at something that reminds me of you. I would deny this under oath, obviously. I WILL PLEAD THE FIFTH",

  "You like to ragebait me tooo much buh I love you still. ♥"
];

let discovered = [];

// OPEN THE ENVELOPE
button.addEventListener("click", function() {
  envelope.classList.add("open");

  button.textContent = "Opened with love ♡";

  setTimeout(function() {
    letter.classList.remove("hidden");
    button.style.display = "none";
  }, 900);
});

// ENTER CHAPTER TWO
continueButton.addEventListener("click", function() {
  letter.classList.add("hidden");
  chapter2.classList.remove("hidden");
});

// REVEAL SECRET HEARTS
document.querySelectorAll(".secret-heart").forEach(function(heart) {

  heart.addEventListener("click", function() {

    const index = Number(heart.dataset.secret);

    secretText.textContent = secrets[index];

    secretMessage.classList.remove("hidden");

    heart.classList.add("discovered");

    if (!discovered.includes(index)) {
      discovered.push(index);
    }

    progressText.textContent =
      discovered.length + " of 3 secrets discovered.";

    if (discovered.length === 3) {
      nextChapter.disabled = false;
      nextChapter.textContent = "You've unlocked the next chapter ♡";
    }

  });

});
// NEXT CHAPTER
nextChapter.addEventListener("click", function() {
  if (discovered.length === 3) {

    chapter2.classList.add("hidden");

    document.getElementById("chapter3")
      .classList.remove("hidden");

  }
});

// CHAPTER THREE QUIZ

const quizAnswers = {};
const quizButtons = document.querySelectorAll(".answer");

const quizProgress = document.getElementById("quizProgress");
const confession = document.getElementById("confession");

quizButtons.forEach(function(answer) {

  answer.addEventListener("click", function() {

    const question = answer.dataset.question;

    // Save the selected answer
    quizAnswers[question] = answer.textContent.trim();

    // Highlight the selected answer
    document.querySelectorAll(
      '.answer[data-question="' + question + '"]'
    ).forEach(function(button) {
      button.classList.remove("selected");
    });

    answer.classList.add("selected");

    // Update progress
    const total = Object.keys(quizAnswers).length;

    quizProgress.textContent =
      total + " of 3 questions answered.";

    // Unlock the confession
    if (total === 3) {
      confession.classList.remove("hidden");
    }

  });

});

// UNLOCK FINAL CHAPTER

document.getElementById("finalButton")
.addEventListener("click", function() {

  document.getElementById("chapter3")
    .classList.add("hidden");

  document.getElementById("finalChapter")
    .classList.remove("hidden");

});

// FINAL SURPRISE

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", function() {
  surpriseMessage.classList.remove("hidden");
  surpriseButton.textContent = "You found it. ♡";
  surpriseButton.disabled = true;
});

// FLOATING HEART ANIMATION

function createFloatingHeart() {
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 18) + "px";

  document.body.appendChild(heart);

  setTimeout(function() {
    heart.remove();
  }, 7000);
}

setInterval(createFloatingHeart, 900);
