const quizData = [
  {
    q: "O White Balance serve para...",
    options: [
      "eliminar completamente as sombras do rosto",
      "ajustar as cores da imagem à temperatura da luz",
      "tornar a imagem mais nítida",
      "aumentar a resolução do vídeo"
    ],
    correct: 1,
    explain: "O balanço de brancos corrige as cores de acordo com a fonte de luz. Não remove sombras, não aumenta a nitidez e não altera a resolução."
  },
  {
    q: "A Abertura Diafragma influencia...",
    options: [
      "a profundidade de campo e a quantidade de luz",
      "apenas o volume do som",
      "apenas o frame rate",
      "apenas o tamanho do ficheiro"
    ],
    correct: 0,
    explain: "A abertura regula a quantidade de luz que entra pela objetiva e influencia a profundidade de campo."
  },
  {
    q: "ISO é...",
    options: [
      "tempo de exposição",
      "sensibilidade do sensor",
      "número de frames por segundo",
      "tipo de microfone"
    ],
    correct: 1,
    explain: "ISO é a sensibilidade do sensor à luz. ISO mais alto deixa a imagem mais clara, mas também aumenta o ruído."
  },
  {
    q: "A Velocidade do Obturador define...",
    options: [
      "a temperatura da luz",
      "o tempo de exposição",
      "a posição do ator no enquadramento",
      "o tipo de microfone"
    ],
    correct: 1,
    explain: "Shutter Speed / Velocidade do Obturador é o tempo durante o qual o sensor recebe luz."
  },
  {
    q: "A Regra dos terços é usada para...",
    options: [
      "organizar melhor a composição do enquadramento",
      "gravar som sem ruído",
      "aumentar o ISO",
      "deixar o fundo completamente preto"
    ],
    correct: 0,
    explain: "A regra dos terços ajuda a posicionar os elementos do enquadramento de forma visualmente equilibrada."
  },
  {
    q: "Para captar diálogo em rodagem, normalmente são mais adequados...",
    options: [
      "lavalier ou shotgun",
      "coluna monitor",
      "coluna Bluetooth comum",
      "apenas microfone USB para streaming"
    ],
    correct: 0,
    explain: "O lavalier fica perto da pessoa que fala, e o shotgun capta o som de forma mais direcional. Por isso, são adequados para diálogos."
  },
  {
    q: "Key-light é a luz que...",
    options: [
      "suaviza as sombras",
      "é a fonte principal de iluminação",
      "liga a câmara",
      "protege o microfone do vento"
    ],
    correct: 1,
    explain: "Key-light é a luz principal da cena."
  },
  {
    q: "Fill-light serve para...",
    options: [
      "separar o sujeito do fundo",
      "suavizar as sombras",
      "alterar o codec",
      "gravar o som"
    ],
    correct: 1,
    explain: "Fill-light preenche e suaviza as sombras, tornando o contraste menos duro."
  },
  {
    q: "Back-light serve para...",
    options: [
      "separar o sujeito do fundo",
      "ser a luz principal",
      "substituir o microfone",
      "aumentar a resolução"
    ],
    correct: 0,
    explain: "Back-light ilumina por trás ou de trás-lado e cria um contorno visual que separa o sujeito do fundo."
  },
  {
    q: "A ordem correta da preparação de rodagem é:",
    options: [
      "Testes técnicos → Casting → Shotlist → Script Breakdown",
      "Script Breakdown → Casting → Shotlist → Testes técnicos",
      "Casting → Ação → Câmara → Som",
      "Shotlist → ISO → White Balance → Claquete"
    ],
    correct: 1,
    explain: "Primeiro analisa-se o guião, depois escolhem-se os participantes, depois planeiam-se os planos e, no fim, verificam-se os equipamentos."
  },
  {
    q: "A ordem correta para iniciar o take é:",
    options: [
      "Som → Câmara → Claquete → Ação",
      "Ação → Claquete → Som → Câmara",
      "Câmara → Ação → Som → Claquete",
      "Claquete → Ação → Câmara → Som"
    ],
    correct: 0,
    explain: "Primeiro começa o som, depois a câmara, depois a claquete e, por fim, dá-se a ação."
  },
  {
    q: "No exterior, para proteger o som do vento, usa-se...",
    options: [
      "tripé",
      "windshield ou deadcat",
      "shotlist",
      "regra dos terços"
    ],
    correct: 1,
    explain: "Windshield/deadcat protege fisicamente o microfone do vento e reduz o ruído."
  },
  {
    q: "Ao gravar diálogo, o microfone deve estar...",
    options: [
      "o mais longe possível da pessoa",
      "mais perto da fonte sonora",
      "sempre muito atrás da câmara",
      "junto a uma coluna"
    ],
    correct: 1,
    explain: "Quanto mais perto o microfone estiver da voz, melhor é a relação entre voz e ruído de fundo."
  },
  {
    q: "Um contraste elevado na iluminação normalmente cria...",
    options: [
      "drama, tensão ou mistério",
      "uma imagem plana de escritório",
      "aumento automático da resolução",
      "ficheiro de vídeo mais pequeno"
    ],
    correct: 0,
    explain: "A luz contrastada torna a cena mais dramática, tensa ou misteriosa."
  },
  {
    q: "A luz quente normalmente transmite...",
    options: [
      "conforto, proximidade e aconchego",
      "apenas medo",
      "erro técnico da câmara",
      "obrigatoriamente noite"
    ],
    correct: 0,
    explain: "A luz quente costuma ser associada a conforto, ambiente doméstico e proximidade emocional."
  },
  {
    q: "A luz fria pode transmitir...",
    options: [
      "distância, tristeza ou suspense",
      "apenas comédia",
      "aumento do ISO",
      "ausência de exposição"
    ],
    correct: 0,
    explain: "A luz fria é frequentemente usada para criar distância, tristeza, tensão ou suspense."
  }
];

const quizBox = document.getElementById("quizBox");
const checkBtn = document.getElementById("checkQuiz");
const resetBtn = document.getElementById("resetQuiz");
const scoreEl = document.getElementById("score");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

function renderQuiz() {
  quizBox.innerHTML = quizData.map((item, index) => {
    const options = item.options.map((option, optionIndex) => `
      <label class="quiz-option">
        <input type="radio" name="q${index}" value="${optionIndex}">
        <span>${option}</span>
      </label>
    `).join("");

    return `
      <div class="question" data-question="${index}">
        <h3>${index + 1}. ${item.q}</h3>
        ${options}
        <div class="feedback" id="feedback-${index}"></div>
      </div>
    `;
  }).join("");

  addInstantChecking();
}

function addInstantChecking() {
  quizData.forEach((item, index) => {
    const inputs = document.querySelectorAll(`input[name="q${index}"]`);

    inputs.forEach(input => {
      input.addEventListener("change", () => {
        const selectedValue = Number(input.value);
        const questionBox = document.querySelector(`[data-question="${index}"]`);
        const feedback = document.getElementById(`feedback-${index}`);

        questionBox.querySelectorAll(".quiz-option").forEach(label => {
          label.classList.remove("correct", "wrong");
        });

        const selectedLabel = input.closest(".quiz-option");

        if (selectedValue === item.correct) {
          selectedLabel.classList.add("correct");
          feedback.className = "feedback good";
          feedback.innerHTML = `<strong>Certo.</strong> ${item.explain}`;
        } else {
          selectedLabel.classList.add("wrong");

          const correctInput = document.querySelector(`input[name="q${index}"][value="${item.correct}"]`);
          correctInput.closest(".quiz-option").classList.add("correct");

          feedback.className = "feedback bad";
          feedback.innerHTML = `<strong>Errado.</strong> ${item.explain}`;
        }

        updateScore();
      });
    });
  });
}

function updateScore() {
  let answered = 0;
  let score = 0;

  quizData.forEach((item, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);

    if (selected) {
      answered++;

      if (Number(selected.value) === item.correct) {
        score++;
      }
    }
  });

  scoreEl.textContent = `Respondidas: ${answered} / ${quizData.length}. Certas: ${score} / ${quizData.length}.`;
}

function checkQuiz() {
  updateScore();

  quizData.forEach((item, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    const feedback = document.getElementById(`feedback-${index}`);

    if (!selected) {
      feedback.className = "feedback neutral";
      feedback.innerHTML = "<strong>Sem resposta.</strong> Escolhe uma opção para veres a explicação.";
    }
  });
}

renderQuiz();

if (checkBtn) {
  checkBtn.addEventListener("click", checkQuiz);
}

function resetQuiz() {
  document.querySelectorAll('input[type="radio"]').forEach(input => {
    input.checked = false;
  });

  document.querySelectorAll(".quiz-option").forEach(option => {
    option.classList.remove("correct");
    option.classList.remove("wrong");
  });

  document.querySelectorAll(".feedback").forEach(feedback => {
    feedback.className = "feedback";
    feedback.innerHTML = "";
  });

  scoreEl.textContent = "";
}

if (resetBtn) {
  resetBtn.addEventListener("click", resetQuiz);
}
