(function () {
  const N8N_WEBHOOK_URL = "https://n8n.kondaksolutions.com/webhook/de0aad87-1cca-4288-a195-69621f1f82be";
  const REPAIR_KIT_URL = "product.html";

  const reportFiles = {
    overthinker: {
      id: "freeze-pattern-overthinker",
      filename: "freeze-pattern-overthinker.pdf",
    },
    avoidantPlanner: {
      id: "freeze-pattern-avoidant-planner",
      filename: "freeze-pattern-avoidant-planner.pdf",
    },
    approvalFrozen: {
      id: "freeze-pattern-approval-frozen",
      filename: "freeze-pattern-approval-frozen.pdf",
    },
    failureProofer: {
      id: "freeze-pattern-failure-proofer",
      filename: "freeze-pattern-failure-proofer.pdf",
    },
    comfortEscaper: {
      id: "freeze-pattern-comfort-escaper",
      filename: "freeze-pattern-comfort-escaper.pdf",
    },
  };

  const questions = [
    {
      prompt: "You have an important task you've been avoiding for a week. What usually happens first?",
      answers: [
        ["I start thinking through every possible outcome.", "overthinker", 2],
        ["I open my notes, calendar, or task manager and start organizing.", "avoidantPlanner", 2],
        ["I imagine how other people might react.", "approvalFrozen", 2],
        ["I tell myself I need more preparation first.", "failureProofer", 2],
        ["I suddenly feel like doing literally anything else.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "What's the most common excuse you tell yourself?",
      answers: [
        ['"I need to think about this more."', "overthinker", 2],
        ['"I need a better plan."', "avoidantPlanner", 2],
        ['"I\'m not sure how this will be received."', "approvalFrozen", 2],
        ['"I\'m not ready yet."', "failureProofer", 2],
        ['"I\'ll do it later."', "comfortEscaper", 2],
      ],
    },
    {
      prompt: "When you postpone something important, what do you usually do instead?",
      answers: [
        ["Research.", "overthinker", 2],
        ["Plan.", "avoidantPlanner", 2],
        ["Check what other people are doing.", "approvalFrozen", 2],
        ["Learn more before starting.", "failureProofer", 2],
        ["Scroll, watch videos, snack, game.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Which situation feels most uncomfortable?",
      answers: [
        ["Making the wrong decision.", "overthinker", 2],
        ["Acting without a clear system.", "avoidantPlanner", 2],
        ["Being judged.", "approvalFrozen", 2],
        ["Failing publicly.", "failureProofer", 2],
        ["Feeling discomfort or anxiety.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Imagine nobody would judge you. What would still stop you?",
      answers: [
        ["Uncertainty.", "overthinker", 2],
        ["Lack of structure.", "avoidantPlanner", 2],
        ["Choose another answer.", null, 0],
        ["Fear of failing.", "failureProofer", 2],
        ["Resistance and discomfort.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Which sentence describes your life best?",
      answers: [
        ["I spend more time thinking than doing.", "overthinker", 3],
        ["I have more plans than actions.", "avoidantPlanner", 3],
        ["I worry too much about what people think.", "approvalFrozen", 3],
        ["I wait until I'm ready.", "failureProofer", 3],
        ["I escape uncomfortable tasks.", "comfortEscaper", 3],
      ],
    },
    {
      prompt: "What happens right before you finally act?",
      answers: [
        ["I become mentally exhausted from thinking.", "overthinker", 2],
        ["I finally stop planning.", "avoidantPlanner", 2],
        ["I stop caring what people think.", "approvalFrozen", 2],
        ["I accept I won't feel fully ready.", "failureProofer", 2],
        ["I force myself through discomfort.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Which statement feels most true?",
      answers: [
        ["I get trapped in possibilities.", "overthinker", 4],
        ["I hide inside preparation.", "avoidantPlanner", 4],
        ["I freeze when I feel observed.", "approvalFrozen", 4],
        ["I delay action until I feel confident.", "failureProofer", 4],
        ["I escape discomfort instead of facing it.", "comfortEscaper", 4],
      ],
    },
  ];

  const results = {
    overthinker: {
      title: "Overthinker",
      status: "UNCERTAINTY LOOP",
      diagnosis: [
        "You don't freeze because you lack intelligence.",
        "You freeze because your brain tries to think its way into certainty before you act.",
      ],
      prompt: [
        "Name the decision.",
        "Choose the smallest reversible move.",
        "Act before certainty has time to rebuild the loop.",
      ],
    },
    avoidantPlanner: {
      title: "Avoidant Planner",
      status: "PREPARATION LOOP",
      diagnosis: [
        "Planning gives you temporary relief.",
        "But when planning replaces contact with reality, it becomes avoidance in disguise.",
      ],
      prompt: [
        "Close the plan.",
        "Make one real-world contact with the task.",
        "Let reality update the plan after movement starts.",
      ],
    },
    approvalFrozen: {
      title: "Approval-Frozen",
      status: "VISIBILITY FREEZE",
      diagnosis: [
        "You're not waiting for clarity.",
        "You're waiting for permission to move.",
      ],
      prompt: [
        "Separate feedback from permission.",
        "Take the move that can be corrected later.",
        "Build proof that visibility is survivable.",
      ],
    },
    failureProofer: {
      title: "Failure-Proofer",
      status: "READINESS LOCK",
      diagnosis: [
        "You're trying to prevent pain before it happens.",
        "But the more you try to make action risk-free, the harder it becomes to act.",
      ],
      prompt: [
        "Define the survivable version of the mistake.",
        "Lower the stakes of the first move.",
        "Use action to collect evidence instead of demanding proof first.",
      ],
    },
    comfortEscaper: {
      title: "Comfort Escaper",
      status: "RELIEF ROUTE",
      diagnosis: [
        "You don't avoid because you don't care.",
        "You avoid because comfort gives your nervous system a fast exit from pressure.",
      ],
      prompt: [
        "Delay the escape by ten minutes.",
        "Reset the body before negotiating with the task.",
        "Start with a move small enough to survive discomfort.",
      ],
      copy: [
        "You don't run from work.",
        "You run from discomfort.",
        "Scrolling, YouTube, food, games, random tasks — they're not the problem.",
        "They're the escape route.",
        "Your challenge is learning how to stay with discomfort long enough to take one small action.",
      ],
    },
  };

  const state = {
    index: -1,
    resultKey: null,
    scores: {
      overthinker: 0,
      avoidantPlanner: 0,
      approvalFrozen: 0,
      failureProofer: 0,
      comfortEscaper: 0,
    },
  };

  const screen = document.querySelector("[data-quiz-screen]");
  const beginButton = document.querySelector("[data-begin-quiz]");
  const progressFill = document.querySelector("[data-progress-fill]");
  const progressPercent = document.querySelector("[data-progress-percent]");
  const progressLabel = document.querySelector("[data-progress-label]");
  const stepLabel = document.querySelector("[data-step-label]");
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
    });
  }

  beginButton?.addEventListener("click", () => {
    state.index = 0;
    renderQuestion();
  });

  function renderQuestion() {
    const question = questions[state.index];
    const questionNumber = state.index + 1;

    updateProgress(questionNumber);

    screen.innerHTML = `
      <p class="eyebrow">QUESTION ${questionNumber} / ${questions.length}</p>
      <h1>${question.prompt}</h1>
      <div class="answer-grid">
        ${question.answers
          .map(
            ([label, pattern, points], answerIndex) => `
              <button class="answer-option" type="button" data-answer="${answerIndex}">
                <span>${String.fromCharCode(65 + answerIndex)}</span>
                <strong>${label}</strong>
              </button>
            `,
          )
          .join("")}
      </div>
    `;

    screen.querySelectorAll("[data-answer]").forEach((button) => {
      button.addEventListener("click", () => selectAnswer(Number(button.dataset.answer)));
    });
  }

  function selectAnswer(answerIndex) {
    const [label, pattern, points] = questions[state.index].answers[answerIndex];

    if (!pattern) {
      screen.querySelector(`[data-answer="${answerIndex}"]`)?.classList.add("is-warning");
      return;
    }

    state.scores[pattern] += points;
    state.index += 1;

    if (state.index >= questions.length) {
      renderResult();
      return;
    }

    renderQuestion();
  }

  function renderResult() {
    const resultKey = resolveResult();
    state.resultKey = resultKey;

    updateProgress(questions.length + 1);

    screen.innerHTML = `
      <div class="email-gate">
        <p class="eyebrow">RESULT READY</p>
        <h1>You're not lazy. Your results show a specific freeze pattern.</h1>
        <p class="gate-subheadline">
          Your result is ready. Enter your email to unlock the full breakdown.
        </p>
        <p class="gate-description">
          I'll send you your free PDF breakdown, including what your pattern means, why you get
          stuck, and the first step to interrupt it.
        </p>
      </div>
      <form class="pdf-form pdf-form-gate" data-pdf-form data-result-key="${resultKey}">
        <label>
          <span>Email address</span>
          <input type="email" name="email" placeholder="Enter your email" autocomplete="email" required />
        </label>
        <button class="primary-cta" type="submit">Unlock My Freeze Pattern</button>
        <p class="gate-trust">
          No spam. Just your quiz result, your free PDF, and practical tools for breaking the
          freeze loop.
        </p>
        <p class="pdf-form-status" data-email-status aria-live="polite"></p>
      </form>
      <button class="secondary-cta restart-button" type="button" data-restart>Restart Scan</button>
    `;

    screen.querySelector("[data-pdf-form]")?.addEventListener("submit", submitPdfForm);
    screen.querySelector("[data-restart]")?.addEventListener("click", restartQuiz);
  }

  async function submitPdfForm(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const email = new FormData(form).get("email")?.toString().trim();
    const status = form.querySelector("[data-email-status]");
    const submitButton = form.querySelector('button[type="submit"]');
    const resultKey = form.dataset.resultKey || state.resultKey;

    if (!email || !form.checkValidity()) {
      status.textContent = "Enter a valid email address to receive the report.";
      return;
    }

    if (!isWebhookConfigured()) {
      renderUnlockedResult(resultKey, email, false);
      return;
    }

    form.classList.add("is-loading");
    form.classList.remove("is-submitted");
    submitButton.disabled = true;
    status.textContent = "Unlocking your result...";

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(buildWebhookPayload(email, resultKey)),
      });

      if (!response.ok) {
        throw new Error(`n8n returned HTTP ${response.status}`);
      }

      renderUnlockedResult(resultKey, email, true);
    } catch (error) {
      console.error("Failed to submit report request to n8n", error);
      renderUnlockedResult(resultKey, email, false);
    } finally {
      form.classList.remove("is-loading");
      submitButton.disabled = false;
    }
  }

  function renderUnlockedResult(resultKey, email, deliveryConfirmed) {
    const result = results[resultKey];
    const confirmationText = deliveryConfirmed
      ? "Your free PDF breakdown is on the way."
      : "Your result is unlocked. PDF delivery could not be confirmed from this browser.";

    screen.innerHTML = `
      <section class="result-page">
        <p class="delivery-confirmation">${confirmationText}</p>
        <p class="eyebrow">PATTERN UNLOCKED</p>
        <h1>Your Freeze Pattern: ${result.title}</h1>
        <div class="result-status">${result.status}</div>

        <div class="result-diagnosis">
          ${result.diagnosis.map((line) => `<p>${line}</p>`).join("")}
        </div>

        <section class="next-step-card" aria-labelledby="next-step-title">
          <p class="eyebrow">NEXT STEP</p>
          <h2 id="next-step-title">Now you know how you freeze. The next step is knowing what to do when it happens.</h2>
          <p>
            I made a practical instruction for that exact moment: the Fear-to-Action Repair Kit.
            It is the guide to open when you understand the pattern, but still need a first move.
          </p>
          <a class="primary-cta" href="${REPAIR_KIT_URL}">Open the Fear-to-Action Repair Kit</a>
        </section>
      </section>
    `;
  }

  function buildWebhookPayload(email, resultKey) {
    const safeResultKey = resultKey || state.resultKey;
    const result = results[safeResultKey];
    const reportFile = reportFiles[safeResultKey];

    return {
      event: "freeze_pattern_report_requested",
      email,
      resultKey: toSnakeCase(safeResultKey),
      resultTitle: result.title,
      resultStatus: result.status,
      reportFileId: reportFile.id,
      reportFileName: reportFile.filename,
      scores: { ...state.scores },
      submittedAt: new Date().toISOString(),
      pageUrl: window.location.href,
    };
  }

  function isWebhookConfigured() {
    return N8N_WEBHOOK_URL && !N8N_WEBHOOK_URL.includes("PASTE_N8N_WEBHOOK_URL_HERE");
  }

  function toSnakeCase(value) {
    return value.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
  }

  function resolveResult() {
    const entries = Object.entries(state.scores);
    const maxScore = Math.max(...entries.map(([, score]) => score));
    const tied = entries.filter(([, score]) => score === maxScore).map(([key]) => key);

    if (tied.length === 1) {
      return tied[0];
    }

    if (tied.includes("comfortEscaper") && state.scores.comfortEscaper >= 10) {
      return "comfortEscaper";
    }

    if (tied.includes("approvalFrozen") && tied.includes("failureProofer")) {
      return "approvalFrozen";
    }

    if (tied.includes("overthinker") && tied.includes("failureProofer")) {
      return "failureProofer";
    }

    if (tied.includes("overthinker") && tied.includes("avoidantPlanner")) {
      return "avoidantPlanner";
    }

    return tied[0];
  }

  function restartQuiz() {
    state.index = 0;
    state.resultKey = null;
    Object.keys(state.scores).forEach((key) => {
      state.scores[key] = 0;
    });
    renderQuestion();
  }

  function updateProgress(step) {
    const totalSteps = questions.length + 1;
    const percent = Math.min(100, Math.round((step / totalSteps) * 100));
    const label = step > questions.length ? "RESULT" : step === 0 ? "INTRO" : `Q${step}`;

    progressFill.style.width = `${percent}%`;
    progressPercent.textContent = `${percent}%`;
    progressLabel.textContent = label;
    stepLabel.textContent = step > questions.length ? "Result" : `Checkpoint ${step}`;

  }
})();
