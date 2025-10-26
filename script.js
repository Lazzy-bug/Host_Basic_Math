const questions = [
  { q: '5 + 3 = ?', options: ['6','7','8','9'], answer: 2 },
  { q: '9 - 4 = ?', options: ['6','5','4','3'], answer: 1 },
  { q: '6 × 7 = ?', options: ['42','36','48','40'], answer: 0 },
  { q: '12 ÷ 3 = ?', options: ['3','4','6','5'], answer: 1 },
  { q: 'What is 2 + 2 × 2?', options: ['8','6','4','2'], answer: 1 }
];

let current = 0;
const qnum = document.getElementById('qnum');
const qtotal = document.getElementById('qtotal');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const wrongModal = document.getElementById('wrongModal');
const closeModal = document.getElementById('closeModal');

qtotal.textContent = questions.length;

function renderQuestion() {
  const item = questions[current];
  qnum.textContent = current + 1;
  questionEl.textContent = item.q;
  feedbackEl.textContent = '';
  nextBtn.classList.add('hidden');
  restartBtn.classList.add('hidden');

  // Clear previous
  optionsEl.innerHTML = '';

  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-option';
    btn.textContent = opt;
    btn.setAttribute('data-index', idx);
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', onOptionClick);
    optionsEl.appendChild(btn);
  });
}

function showWrongPopup() {
  wrongModal.classList.remove('hidden');
  // Focus close button for accessibility
  closeModal.focus();
}

function hideWrongPopup() {
  wrongModal.classList.add('hidden');
}

function onOptionClick(e) {
  const idx = Number(e.currentTarget.getAttribute('data-index'));
  const correct = questions[current].answer;

  // mark pressed state
  Array.from(optionsEl.children).forEach(b => b.setAttribute('aria-pressed', 'false'));
  e.currentTarget.setAttribute('aria-pressed', 'true');

  if (idx === correct) {
    feedbackEl.textContent = 'Correct ✅';
    // Show next or finish
    if (current < questions.length - 1) {
      nextBtn.classList.remove('hidden');
    } else {
      feedbackEl.textContent = 'Well done! You finished the quiz.';
      restartBtn.classList.remove('hidden');
    }
  } else {
    // Wrong: show image popup
    showWrongPopup();
  }
}

nextBtn.addEventListener('click', () => {
  current = Math.min(current + 1, questions.length - 1);
  renderQuestion();
});

restartBtn.addEventListener('click', () => {
  current = 0;
  renderQuestion();
});

closeModal.addEventListener('click', () => {
  hideWrongPopup();
});

// Also hide modal when clicking outside the content
wrongModal.addEventListener('click', (e) => {
  if (e.target === wrongModal) hideWrongPopup();
});

// keyboard support: Esc to close
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !wrongModal.classList.contains('hidden')) {
    hideWrongPopup();
  }
});

// initialize
renderQuestion();
