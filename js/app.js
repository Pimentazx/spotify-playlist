(() => {
  const STORAGE_KEY = 'spotify-course-progress-v1';

  const ANSWERS = {
    q1: { type: 'single', correct: 'main' },
    q2: { type: 'multiple', correct: ['font-size','font-weight'] },
    q3: { type: 'select', correct: 'CSS' }
  };

  const defaultState = () => {
    const obj = {};
    Object.keys(ANSWERS).forEach(k => {
      obj[k] = { attemptsLeft: 3, attemptsUsed: 0, status: null, lastAnswer: null };
    });
    return obj;
  };

  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      console.error('Erro ao carregar estado:', e);
      return defaultState();
    }
  };

  const saveState = (state) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch(e) { console.error('Erro ao salvar estado:', e); }
  };

  const arraysEqual = (a,b) => {
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    return [...a].sort().every((v,i) => v === [...b].sort()[i]);
  };

  const renderExercise = (id, state) => {
    const section = document.getElementById(id);
    if (!section) return;
    const attemptsSpan = section.querySelector('.attempts-num');
    const feedbackEl = section.querySelector('.exercise__feedback');
    const respondBtn = section.querySelector('[data-action="answer"]');

    if (attemptsSpan) attemptsSpan.textContent = state[id].attemptsLeft;
    const isFinal = state[id].status === 'correct' || state[id].attemptsLeft <= 0;

    if (respondBtn) respondBtn.style.display = isFinal ? 'none' : '';
    section.querySelectorAll('input, select').forEach(i => i.disabled = isFinal);

    if (state[id].status === 'correct') {
      feedbackEl.textContent = 'Correto!';
      feedbackEl.className = 'exercise__feedback feedback-correct';
    } else if (state[id].attemptsLeft <= 0) {
      const corr = ANSWERS[id].correct;
      feedbackEl.textContent = `Esgotou as tentativas. Resposta correta: ${Array.isArray(corr) ? corr.join(', ') : corr}`;
      feedbackEl.className = 'exercise__feedback feedback-wrong';
    } else if (state[id].attemptsUsed > 0) {
      feedbackEl.textContent = 'Resposta incorreta. Tente novamente.';
      feedbackEl.className = 'exercise__feedback feedback-wrong';
    } else {
      feedbackEl.textContent = '';
      feedbackEl.className = 'exercise__feedback';
    }
  };

  const renderAll = (state) => Object.keys(ANSWERS).forEach(id => renderExercise(id, state));

  const checkAnswer = (id, userAnswer) => {
    const def = ANSWERS[id];
    if (!def) return false;
    if (def.type === 'single' || def.type === 'select') return userAnswer === def.correct;
    if (def.type === 'multiple') return arraysEqual(userAnswer, def.correct);
    return false;
  };

  const handleRespond = (e, state) => {
    e.preventDefault();
    const section = e.currentTarget.closest('.exercise');
    const id = section?.id;
    if (!id || state[id].attemptsLeft <= 0 || state[id].status === 'correct') return;

    const type = ANSWERS[id].type;
    let userAnswer = null;

    if (type === 'single') {
      const sel = section.querySelector('input[type="radio"]:checked');
      if (!sel) { alert('Selecione uma opção antes de responder.'); return; }
      userAnswer = sel.value;
    } else if (type === 'multiple') {
      const checked = Array.from(section.querySelectorAll('input[type="checkbox"]:checked')).map(i => i.value);
      if (!checked.length) { alert('Marque ao menos uma opção.'); return; }
      userAnswer = checked;
    } else if (type === 'select') {
      const sel = section.querySelector('select');
      userAnswer = sel?.value ?? '';
      if (!userAnswer) { alert('Escolha uma opção do menu.'); return; }
    }

    const isCorrect = checkAnswer(id, userAnswer);
    state[id].attemptsUsed += 1;
    state[id].lastAnswer = userAnswer;

    if (isCorrect) state[id].status = 'correct';
    else state[id].attemptsLeft = Math.max(0, state[id].attemptsLeft - 1);

    saveState(state);
    renderExercise(id, state);
  };

  const computeScore = (state) => {
    const total = Object.keys(ANSWERS).filter(id => state[id].status === 'correct').length;
    return { total, max: Object.keys(ANSWERS).length };
  };

  const initTheme = () => {
    const apply = (theme) => {
      document.documentElement.classList.toggle('light', theme === 'light');
      document.querySelectorAll('[id^="theme-toggle"]').forEach(btn => {
        btn.setAttribute('aria-pressed', theme === 'light');
        btn.textContent = theme === 'light' ? 'Modo Escuro' : 'Modo Claro';
      });
    };
    const stored = localStorage.getItem('site-theme') || 'dark';
    apply(stored);

    document.querySelectorAll('[id^="theme-toggle"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = document.documentElement.classList.contains('light') ? 'dark' : 'light';
        localStorage.setItem('site-theme', next);
        apply(next);
      });
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    const state = loadState();
    renderAll(state);

    document.querySelectorAll('.exercise').forEach(section => {
      const btn = section.querySelector('[data-action="answer"]');
      if (btn) btn.addEventListener('click', e => handleRespond(e, state));
    });

    const showScoreBtn = document.getElementById('show-score');
    if (showScoreBtn) showScoreBtn.addEventListener('click', () => {
      const { total, max } = computeScore(state);
      document.getElementById('final-score').textContent = `Pontuação: ${total} / ${max} (${Math.round((total/max)*100)}%)`;
    });
  });

})();

document.addEventListener('DOMContentLoaded', () => {
  const images = [
    'assets/samba-capa.webp',
    'assets/rapbr-capa.webp',
    'assets/mpb-capa.webp',
    'assets/rap-capa.webp'
  ];

  let current = 0;
  const imgEl = document.getElementById('music-img');

  setInterval(() => {
    current = (current + 1) % images.length;
    imgEl.src = images[current];
  }, 5000); // troca a cada 5 segundos
});

