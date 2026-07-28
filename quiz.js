/* ==========================================================================
   QUIZ — renders QUIZ data from config.js, tracks progress, shows result.
   ========================================================================== */

function initQuiz() {
  let index = 0;
  const progressEl = document.getElementById('quizProgress');
  const questionEl = document.getElementById('quizQuestion');
  const optionsEl = document.getElementById('quizOptions');
  const funEl = document.getElementById('quizFun');
  const bodyEl = document.getElementById('quizBody');
  const resultEl = document.getElementById('quizResult');

  progressEl.innerHTML = QUIZ.map(() => '<span></span>').join('');

  function renderQuestion() {
    const item = QUIZ[index];
    questionEl.textContent = item.q;
    funEl.textContent = '';
    optionsEl.innerHTML = '';

    item.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleAnswer(i, btn));
      optionsEl.appendChild(btn);
    });

    [...progressEl.children].forEach((dot, i) => {
      dot.classList.toggle('done', i < index);
    });
  }

  function handleAnswer(i, btn) {
    const item = QUIZ[index];
    [...optionsEl.children].forEach((b) => (b.style.pointerEvents = 'none'));
    btn.classList.add('correct');
    funEl.textContent = item.fun;

    setTimeout(() => {
      index++;
      if (index >= QUIZ.length) {
        [...progressEl.children].forEach((dot) => dot.classList.add('done'));
        bodyEl.style.display = 'none';
        resultEl.classList.add('show');
      } else {
        renderQuestion();
      }
    }, 1200);
  }

  renderQuestion();
}
