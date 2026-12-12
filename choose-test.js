function selectTestQuestions(bank, chapters, count = 20, random = Math.random) {
  if (!chapters.length) throw new Error('Please choose at least one chapter.');
  const seen = new Set();
  const pool = bank.filter(q => {
    if (!chapters.includes(q.chapter) || !q.id || !q.term || !q.answer || seen.has(q.id)) return false;
    seen.add(q.id);
    return true;
  });
  if (pool.length < count) throw new Error(`Only ${pool.length} questions are available in the selected chapters. At least ${count} are needed.`);
  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }
  // Randomise chapter order so remainder questions do not favour one chapter.
  const groups = shuffle([...new Set(chapters)]).map(chapter =>
    shuffle(pool.filter(q => q.chapter === chapter))
  );
  const picked = [];
  // Take one from each available chapter per round. Exhausted chapters
  // drop out, allowing the other chapters to supply the remaining places.
  while (picked.length < count) {
    for (const group of groups) {
      if (group.length) picked.push(group.pop());
      if (picked.length === count) break;
    }
  }
  return shuffle(picked);
}

if (typeof module !== 'undefined') module.exports = { selectTestQuestions };

if (typeof document !== 'undefined') {
  const form = document.getElementById('choose-form');
  const status = document.getElementById('choose-status');
  const quiz = document.getElementById('custom-quiz');
  const bank = window.definitionQuestionBank || [];
  let questions = [], position = 0, responses = [], running = false;
  const selected = () => [...form.querySelectorAll('input:checked')].map(input => input.value);
  const available = chapters => bank.filter(q => chapters.includes(q.chapter) && q.id && q.term && q.answer);

  function updateCount() {
    const count = new Set(available(selected()).map(q => q.id)).size;
    status.textContent = selected().length + ' chapters selected · ' + count + ' questions available. The test balances 20 different questions across your selected chapters, where available.';
  }
  form.addEventListener('change', updateCount);
  updateCount();

  function showQuestion() {
    const q = questions[position];
    document.getElementById('quiz-progress').textContent = 'Question ' + (position + 1) + ' of ' + questions.length + ' · ' + q.chapter;
    document.getElementById('quiz-heading').textContent = 'Define ' + q.term.toLowerCase() + '.';
    document.getElementById('quiz-input').value = '';
    document.getElementById('answer-status').textContent = '';
    document.getElementById('quiz-submit').textContent = position === questions.length - 1 ? 'Submit & View Results' : 'Submit & Next';
    document.getElementById('quiz-input').focus();
  }

  function startTest(items) {
    questions = items;
    position = 0;
    responses = [];
    running = true;
    document.getElementById('test-selection').hidden = true;
    document.getElementById('quiz-results').hidden = true;
    document.getElementById('quiz-question').hidden = false;
    quiz.hidden = false;
    showQuestion();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    try { startTest(selectTestQuestions(bank, selected())); }
    catch (error) { status.textContent = error.message; }
  });

  document.querySelectorAll('[data-chapter]').forEach(button => {
    button.addEventListener('click', () => {
      const chapter = button.dataset.chapter;
      const count = new Set(available([chapter]).map(q => q.id)).size;
      if (!count) {
        const dialog = document.getElementById('chapter-dialog');
        document.getElementById('dialog-title').textContent = chapter;
        document.getElementById('dialog-message').textContent = 'Questions for this chapter have not been added yet.';
        dialog.showModal();
        return;
      }
      startTest(selectTestQuestions(bank, [chapter], count));
    });
  });

  function saveCurrentAnswer() {
    const answer = document.getElementById('quiz-input').value.trim();
    if (!answer) return false;
    responses.push({ question: questions[position], answer, correct: gradeDefinition(questions[position], answer) });
    return true;
  }

  function finishTest() {
    if (!running) return;
    running = false;
    document.getElementById('quiz-question').hidden = true;
    document.getElementById('quiz-results').hidden = false;
    function updateScore() {
      const right = responses.filter(response => response.correct === true).length;
      const checked = responses.filter(response => response.correct !== null).length;
      document.getElementById('quiz-score').textContent =
        'Correct: ' + right + ' / Answered: ' + responses.length +
        ' · Automatically checked: ' + checked + ' of ' + responses.length +
        ' · Total questions: ' + questions.length;

    }
    updateScore();
    const container = document.getElementById('quiz-review');
    container.replaceChildren();
    if (!responses.length) {
      const empty = document.createElement('p');
      empty.textContent = 'No answers submitted.';
      container.appendChild(empty);
    }
    responses.forEach((response, i) => {
      const card = document.createElement('article');
      card.className = 'result-card';
      const heading = document.createElement('h3');
      heading.textContent = (i + 1) + '. Define ' + response.question.term.toLowerCase() + '.';
      const studentLabel = document.createElement('strong');
      studentLabel.textContent = 'Your answer';
      const studentAnswer = document.createElement('p');
      studentAnswer.textContent = response.answer;
      const reference = document.createElement('div');
      reference.className = 'result-reference';
      const referenceLabel = document.createElement('strong');
      referenceLabel.textContent = 'Reference answer';
      const referenceAnswer = document.createElement('p');
      referenceAnswer.textContent = response.question.referenceAnswer || 'Full reference answer to be added.';
      reference.append(referenceLabel, referenceAnswer);
      const verdict = document.createElement('p');
      verdict.textContent = response.correct === true ? 'Correct' : response.correct === false ? 'Incorrect' : 'No marking rule available';
      card.append(heading, verdict, studentLabel, studentAnswer, reference);
      container.appendChild(card);
    });
    document.getElementById('quiz-complete').focus();
  }

  document.getElementById('answer-form').addEventListener('submit', event => {
    event.preventDefault();
    if (!running) return;
    if (!saveCurrentAnswer()) {
      document.getElementById('answer-status').textContent = 'Type an answer, or choose Skip.';
      document.getElementById('quiz-input').focus();
      return;
    }
    position++;
    if (position >= questions.length) finishTest(); else showQuestion();
  });
  document.getElementById('quiz-skip').addEventListener('click', () => {
    if (!running) return;
    position++;
    if (position >= questions.length) finishTest(); else showQuestion();
  });
  document.getElementById('quiz-finish').addEventListener('click', () => {
    if (!running) return;
    // Keep any non-empty answer still being typed when End Test is pressed.
    saveCurrentAnswer();
    finishTest();
  });
  document.getElementById('quiz-exit').addEventListener('click', () => {
    quiz.hidden = true;
    document.getElementById('test-selection').hidden = false;
    document.querySelector('[data-chapter]').focus();
  });
}


