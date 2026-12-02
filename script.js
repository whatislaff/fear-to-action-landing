const startButtons = document.querySelectorAll("[data-start-quiz]");
const scrollButtons = document.querySelectorAll("[data-scroll-target]");
const quizCard = document.querySelector("[data-quiz-card]");
const backgroundCanvas = document.querySelector("#symbol-camo-bg");

if (backgroundCanvas && window.SymbolicCamoBackground) {
  window.freezePatternBackground = new window.SymbolicCamoBackground(backgroundCanvas, {
    cellSize: 15,
    density: 0.88,
    animationSpeed: 1.15,
    contrast: 1.6,
    opacity: 0.92,
    waveScale: 0.016,
    fps: 60,
    dprCap: 1.25,
    loopDuration: 8,
    colors: {
      low: [146, 153, 166],
      mid: [180, 202, 153],
      high: [155, 216, 77],
    },
    characterSet: {
      low: [".", ":"],
      mid: ["-", "=", "+"],
      high: ["*", "#", "%"],
    },
  });
}

const activateQuiz = () => {
  quizCard?.classList.add("is-active");
  quizCard?.scrollIntoView({ behavior: "smooth", block: "center" });
};

startButtons.forEach((button) => {
  button.addEventListener("click", activateQuiz);
});

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.scrollTarget);

    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Mini-quiz on the main page: any answer starts the full quiz
document.querySelectorAll("[data-quiz-card] .quiz-options button").forEach((button) => {
  button.addEventListener("click", () => {
    quizCard?.classList.add("is-active");
    button.classList.add("is-selected");
    setTimeout(() => {
      window.location.href = "quiz.html?start=1";
    }, 220);
  });
});
