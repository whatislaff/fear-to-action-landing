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
      prompt: "Masz ważne zadanie, które odkładasz od tygodnia. Co zwykle dzieje się najpierw?",
      answers: [
        ["Zaczynam analizować każdy możliwy scenariusz.", "overthinker", 2],
        ["Otwieram notatki, kalendarz albo aplikację z zadaniami i zaczynam porządkować.", "avoidantPlanner", 2],
        ["Wyobrażam sobie, jak zareagują inni.", "approvalFrozen", 2],
        ["Mówię sobie, że najpierw muszę się lepiej przygotować.", "failureProofer", 2],
        ["Nagle mam ochotę robić dosłownie cokolwiek innego.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Jaką wymówkę mówisz sobie najczęściej?",
      answers: [
        ['„Muszę to jeszcze przemyśleć.”', "overthinker", 2],
        ['„Potrzebuję lepszego planu.”', "avoidantPlanner", 2],
        ['„Nie wiem, jak to zostanie odebrane.”', "approvalFrozen", 2],
        ['„Jeszcze nie jestem gotowy.”', "failureProofer", 2],
        ['„Zrobię to później.”', "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Kiedy odkładasz coś ważnego, co zwykle robisz zamiast tego?",
      answers: [
        ["Szukam informacji.", "overthinker", 2],
        ["Planuję.", "avoidantPlanner", 2],
        ["Sprawdzam, co robią inni.", "approvalFrozen", 2],
        ["Uczę się więcej, zanim zacznę.", "failureProofer", 2],
        ["Scrolluję, oglądam filmiki, podjadam, gram.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Która sytuacja jest dla ciebie najbardziej niekomfortowa?",
      answers: [
        ["Podjęcie złej decyzji.", "overthinker", 2],
        ["Działanie bez jasnego systemu.", "avoidantPlanner", 2],
        ["Bycie ocenianym.", "approvalFrozen", 2],
        ["Publiczna porażka.", "failureProofer", 2],
        ["Uczucie dyskomfortu albo lęku.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Wyobraź sobie, że nikt by cię nie oceniał. Co nadal by cię zatrzymało?",
      answers: [
        ["Niepewność.", "overthinker", 2],
        ["Brak struktury.", "avoidantPlanner", 2],
        ["Wybierz inną odpowiedź.", null, 0],
        ["Strach przed porażką.", "failureProofer", 2],
        ["Opór i dyskomfort.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Które zdanie najlepiej opisuje twoje życie?",
      answers: [
        ["Więcej myślę, niż robię.", "overthinker", 3],
        ["Mam więcej planów niż działań.", "avoidantPlanner", 3],
        ["Za bardzo przejmuję się tym, co myślą inni.", "approvalFrozen", 3],
        ["Czekam, aż będę gotowy.", "failureProofer", 3],
        ["Uciekam od niekomfortowych zadań.", "comfortEscaper", 3],
      ],
    },
    {
      prompt: "Co dzieje się tuż przed tym, jak w końcu działasz?",
      answers: [
        ["Jestem psychicznie wyczerpany myśleniem.", "overthinker", 2],
        ["W końcu przestaję planować.", "avoidantPlanner", 2],
        ["Przestaję przejmować się tym, co myślą inni.", "approvalFrozen", 2],
        ["Akceptuję, że nie poczuję się w pełni gotowy.", "failureProofer", 2],
        ["Przepycham się przez dyskomfort.", "comfortEscaper", 2],
      ],
    },
    {
      prompt: "Które stwierdzenie wydaje ci się najbardziej prawdziwe?",
      answers: [
        ["Utykam w możliwościach.", "overthinker", 4],
        ["Chowam się w przygotowaniach.", "avoidantPlanner", 4],
        ["Zamieram, kiedy czuję, że ktoś patrzy.", "approvalFrozen", 4],
        ["Odkładam działanie, aż poczuję się pewnie.", "failureProofer", 4],
        ["Uciekam od dyskomfortu, zamiast się z nim zmierzyć.", "comfortEscaper", 4],
      ],
    },
  ];

  const results = {
    overthinker: {
      title: "Wieczny Analityk",
      status: "PĘTLA NIEPEWNOŚCI",
      diagnosis: [
        "Nie zamierasz dlatego, że brakuje ci inteligencji.",
        "Zamierasz, bo twój mózg próbuje wymyślić sobie pewność, zanim zaczniesz działać.",
      ],
      prompt: [
        "Nazwij decyzję.",
        "Wybierz najmniejszy ruch, który da się cofnąć.",
        "Działaj, zanim potrzeba pewności zdąży odbudować pętlę.",
      ],
    },
    avoidantPlanner: {
      title: "Planista-Uciekinier",
      status: "PĘTLA PRZYGOTOWAŃ",
      diagnosis: [
        "Planowanie daje ci chwilową ulgę.",
        "Ale kiedy plan zastępuje kontakt z rzeczywistością, staje się zamaskowanym unikaniem.",
      ],
      prompt: [
        "Zamknij plan.",
        "Zrób jeden prawdziwy krok w stronę zadania.",
        "Pozwól, żeby rzeczywistość poprawiła plan, kiedy już ruszysz.",
      ],
    },
    approvalFrozen: {
      title: "Zamrożony Oceną",
      status: "ZAMROŻENIE NA WIDOKU",
      diagnosis: [
        "Nie czekasz na jasność.",
        "Czekasz na pozwolenie, żeby ruszyć.",
      ],
      prompt: [
        "Oddziel opinię innych od pozwolenia.",
        "Zrób ruch, który można później poprawić.",
        "Zbieraj dowody, że bycie widocznym da się przeżyć.",
      ],
    },
    failureProofer: {
      title: "Asekurant",
      status: "BLOKADA GOTOWOŚCI",
      diagnosis: [
        "Próbujesz zapobiec bólowi, zanim się pojawi.",
        "Ale im bardziej chcesz, żeby działanie było bez ryzyka, tym trudniej ci działać.",
      ],
      prompt: [
        "Określ wersję błędu, którą da się przeżyć.",
        "Obniż stawkę pierwszego ruchu.",
        "Zbieraj dowody działaniem, zamiast najpierw żądać pewności.",
      ],
    },
    comfortEscaper: {
      title: "Uciekinier w Komfort",
      status: "DROGA ULGI",
      diagnosis: [
        "Nie unikasz dlatego, że ci nie zależy.",
        "Unikasz, bo komfort daje twojemu układowi nerwowemu szybkie wyjście spod presji.",
      ],
      prompt: [
        "Odłóż ucieczkę o dziesięć minut.",
        "Zresetuj ciało, zanim zaczniesz negocjować z zadaniem.",
        "Zacznij od ruchu na tyle małego, żeby przetrwać dyskomfort.",
      ],
      copy: [
        "Nie uciekasz od pracy.",
        "Uciekasz od dyskomfortu.",
        "Scrollowanie, YouTube, jedzenie, gry, przypadkowe zadania: to nie one są problemem.",
        "To droga ucieczki.",
        "Twoje wyzwanie to nauczyć się zostać z dyskomfortem na tyle długo, żeby zrobić jeden mały ruch.",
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

  // Started from the main page mini-quiz: skip the intro screen
  if (new URLSearchParams(window.location.search).get("start") === "1") {
    state.index = 0;
    renderQuestion();
  }

  function renderQuestion() {
    const question = questions[state.index];
    const questionNumber = state.index + 1;

    updateProgress(questionNumber);

    screen.innerHTML = `
      <p class="eyebrow">PYTANIE ${questionNumber} / ${questions.length}</p>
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
        <p class="eyebrow">WYNIK GOTOWY</p>
        <h1>Nie jesteś leniwy. Twoje odpowiedzi pokazują konkretny wzorzec zamrożenia.</h1>
        <p class="gate-subheadline">
          Twój wynik jest gotowy. Podaj e-mail, żeby odblokować pełną analizę.
        </p>
        <p class="gate-description">
          Wyślę ci darmową analizę w PDF: co oznacza twój wzorzec, dlaczego utykasz i jaki jest pierwszy krok, żeby go przerwać.
        </p>
      </div>
      <form class="pdf-form pdf-form-gate" data-pdf-form data-result-key="${resultKey}">
        <label>
          <span>Adres e-mail</span>
          <input type="email" name="email" placeholder="Wpisz swój e-mail" autocomplete="email" required />
        </label>
        <button class="primary-cta" type="submit">Odblokuj mój wzorzec</button>
        <p class="gate-trust">
          Zero spamu. Tylko twój wynik, darmowy PDF i praktyczne narzędzia do przerwania pętli zamrożenia.
        </p>
        <p class="pdf-form-status" data-email-status aria-live="polite"></p>
      </form>
      <button class="secondary-cta restart-button" type="button" data-restart>Zacznij od nowa</button>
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
      status.textContent = "Podaj poprawny adres e-mail, żeby otrzymać raport.";
      return;
    }

    if (!isWebhookConfigured()) {
      renderUnlockedResult(resultKey, email, false);
      return;
    }

    form.classList.add("is-loading");
    form.classList.remove("is-submitted");
    submitButton.disabled = true;
    status.textContent = "Odblokowuję twój wynik...";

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
      ? "Twoja darmowa analiza PDF jest już w drodze."
      : "Wynik odblokowany. Nie udało się potwierdzić wysyłki PDF z tej przeglądarki.";

    screen.innerHTML = `
      <section class="result-page">
        <p class="delivery-confirmation">${confirmationText}</p>
        ${deliveryConfirmed ? '<p class="spam-hint">Nie widzisz maila w ciągu kilku minut? Sprawdź folder <strong>Spam</strong> i <strong>Oferty</strong>, a potem oznacz wiadomość jako „To nie spam”.</p>' : ""}
        <p class="eyebrow">WZORZEC ODBLOKOWANY</p>
        <h1>Twój wzorzec zamrożenia: ${result.title}</h1>
        <div class="result-status">${result.status}</div>

        <div class="result-diagnosis">
          ${result.diagnosis.map((line) => `<p>${line}</p>`).join("")}
        </div>

        <section class="next-step-card" aria-labelledby="next-step-title">
          <p class="eyebrow">NASTĘPNY KROK</p>
          <h2 id="next-step-title">Wiesz już, jak zamierasz. Następny krok to wiedzieć, co zrobić, kiedy to się dzieje.</h2>
          <p>
            Przygotowałem praktyczną instrukcję właśnie na ten moment: Zestaw Naprawczy Fear-to-Action. To przewodnik, po który sięgasz, kiedy rozumiesz swój wzorzec, ale wciąż potrzebujesz pierwszego ruchu.
          </p>
          <a class="primary-cta" href="${REPAIR_KIT_URL}">Otwórz Zestaw Naprawczy Fear-to-Action</a>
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
    const label = step > questions.length ? "WYNIK" : step === 0 ? "START" : `P${step}`;

    progressFill.style.width = `${percent}%`;
    progressPercent.textContent = `${percent}%`;
    progressLabel.textContent = label;
    stepLabel.textContent = step > questions.length ? "Wynik" : `Etap ${step}`;

  }
})();
