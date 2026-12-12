const MCQ_TOPICS = [["1.1","Physical quantities and measurement techniques"],["1.2","Motion"],["1.3","Mass and weight"],["1.4","Density"],["1.5","Forces"],["1.6","Momentum"],["1.7","Energy, work and power"],["1.8","Pressure"],["2.1","Kinetic particle model of matter"],["2.2","Thermal properties and temperature"],["2.3","Transfer of thermal energy"],["3.1","General properties of waves"],["3.2","Light"],["3.3","Electromagnetic spectrum"],["3.4","Sound"],["4.1","Simple phenomena of magnetism"],["4.2","Electrical quantities"],["4.3","Electric circuits"],["4.4","Electrical safety"],["4.5","Electromagnetic effects"],["5.1","The nuclear model of the atom"],["5.2","Radioactivity"],["6.1","The Earth and the Solar System"],["6.2","Stars and the Universe"]];
const MCQ_LETTERS = ['A', 'B', 'C', 'D'];
function optionPresent(option) {
  return typeof option === 'string' ? Boolean(option.trim()) :
    Boolean(option && (option.text || option.math || option.image || option.cells?.length));
}
function moduleQuestions(bank, module) {
  const ids = new Set();
  return bank.filter(q => {
    if (!q || !(Array.isArray(module) ? module.includes(q.category) : q.module === module) || !q.id || ids.has(q.id) ||
        !(q.prompt || q.image) || !MCQ_LETTERS.includes(q.correctAnswer) ||
        !MCQ_LETTERS.every(letter => q.options && optionPresent(q.options[letter]))) return false;
    ids.add(q.id);
    return true;
  });
}
function sampleMCQ(bank, module, count, random = Math.random) {
  if (!Number.isInteger(count) || count < 1 || count > 20) throw new Error('Choose a whole number from 1 to 20.');
  const pool = moduleQuestions(bank, module);
  if (pool.length < count) throw new Error('The selection has ' + pool.length + ' questions available. Choose a smaller number.');
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
class MCQSession {
  constructor(questions, mode) {
    this.questions = questions;
    this.mode = mode;
    this.answers = new Map();
    this.finished = false;
  }
  answer(id, choice) {
    if (this.mode !== 'test' || this.finished) return false;
    if (!this.questions.some(q => q.id === id) || !MCQ_LETTERS.includes(choice)) return false;
    this.answers.set(id, choice);
    return true;
  }
  finish() {
    this.finished = true;
    const answered = this.questions.filter(q => this.answers.has(q.id));
    return {
      total: this.questions.length, answered: answered.length,
      correct: answered.filter(q => this.answers.get(q.id) === q.correctAnswer).length,
      responses: answered.map(q => ({ question: q, selected: this.answers.get(q.id), correct: this.answers.get(q.id) === q.correctAnswer }))
    };
  }
}
if (typeof module !== 'undefined') module.exports = { moduleQuestions, sampleMCQ, MCQSession, MCQ_TOPICS };

if (typeof document !== 'undefined') {
  const bank = window.mcqQuestionBank || [];
  const byId = id => document.getElementById(id);
  let selectedTopics = [], session = null, current = 0;
  const screenIds = ['module-screen', 'setup-screen', 'workspace-screen', 'mcq-results'];
  function screen(id) {
    if (id !== 'workspace-screen' && document.fullscreenElement === byId('question-viewer')) {
      document.exitFullscreen().catch(() => {});
    }
    screenIds.forEach(name => { byId(name).hidden = name !== id; });
  }
  const viewer = byId('question-viewer');
  const expandButton = byId('expand-viewer');
  expandButton.addEventListener('click', async () => {
    const status = byId('viewer-status');
    status.hidden = true;
    try {
      if (document.fullscreenElement === viewer) await document.exitFullscreen();
      else if (viewer.requestFullscreen) await viewer.requestFullscreen();
      else throw new Error('Fullscreen unavailable');
    } catch (_) {
      status.textContent = 'Fullscreen is unavailable in this browser. You can continue in this window.';
      status.hidden = false;
    }
  });
  viewer.addEventListener('fullscreenchange', () => {
    const expanded = document.fullscreenElement === viewer;
    const label = expanded ? 'Exit expanded view (Esc)' : 'Expand question window';
    expandButton.setAttribute('aria-label', label);
    expandButton.title = label;
  });
  function heading(id) { byId(id).focus(); }
  function element(tag, text, className) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function addImage(parent, src, alt) {
    if (!src) return;
    const img = element('img', '', 'mcq-image');
    img.src = src;
    img.alt = alt;
    parent.append(img);
  }
  function optionContent(parent, option, headers) {
    const value = typeof option === 'string' ? { text: option } : option;
    if (headers && value.cells) {
      const fields = element('dl', '', 'mcq-option-fields');
      value.cells.forEach((cell, index) => {
        const field = element('div');
        field.append(element('dt', headers[index]), element('dd', cell));
        fields.append(field);
      });
      parent.append(fields);
      return;
    }
    if (value.text) parent.append(element('span', value.text));
    if ((value.fraction || value.math) && typeof window.MathMLElement === 'function') {
      const mathNS = 'http://www.w3.org/1998/Math/MathML';
      const mathText = text => {
        const node = document.createElementNS(mathNS, 'mtext');
        node.textContent = text;
        return node;
      };
      const math = document.createElementNS(mathNS, 'math');
      if (value.fraction) {
        const { numerator, denominator, before, after } = value.fraction;
        const row = document.createElementNS(mathNS, 'mrow');
        const fraction = document.createElementNS(mathNS, 'mfrac');
        fraction.append(mathText(numerator), mathText(denominator));
        if (before) row.append(mathText(before));
        row.append(fraction);
        if (after) row.append(mathText(after));
        math.append(row);
      } else {
        math.append(mathText(value.math));
      }
      parent.append(math);
      return;
    }
    if (value.math && !value.image) parent.append(element('span', value.math));
    addImage(parent, value.image, 'Answer option diagram');
  }
  function showMarkScheme(parent, q) {
    parent.append(element('h3', 'Correct answer: ' + q.correctAnswer));
    parent.append(element('p', 'Source: ' + (q.source || 'Not specified')));
  }
  function openSetup(module) {
    selectedTopics = module;
    const available = moduleQuestions(bank, module).length;
    byId('setup-heading').textContent = 'Choose your test';
    byId('chosen-topics').textContent = topicLabel(module);
    byId('available-count').textContent = available + ' questions available.';
    byId('setup-status').textContent = available ? '' : 'Questions for these topics will be added next.';
    byId('start-mcq').disabled = available === 0;
    byId('browse-mcq').disabled = available === 0;
    const options = byId('question-count').options;
    for (let i = 0; i < options.length; i++) options[i].disabled = Number(options[i].value) > available;
    byId('question-count').value = String(Math.min(10, Math.max(1, available)));
    screen('setup-screen');
    heading('setup-heading');
  }
  const topicInputs = [...document.querySelectorAll('input[name="topic"]')];
  function topicLabel(ids) {
    return MCQ_TOPICS.filter(([id]) => ids.includes(id)).map(([id, name]) => id + ' ' + name).join(' · ');
  }
  function selectedTopicIds() { return topicInputs.filter(input => input.checked).map(input => input.value); }
  function updateTopicStatus() {
    const ids = selectedTopicIds();
    byId('topic-selection-status').textContent = ids.length + ' topics selected · ' + moduleQuestions(bank, ids).length + ' questions available.';
  }
  topicInputs.forEach(input => input.addEventListener('change', updateTopicStatus));
  byId('select-all-topics').addEventListener('click', () => { topicInputs.forEach(input => input.checked = true); updateTopicStatus(); });
  byId('clear-topics').addEventListener('click', () => { topicInputs.forEach(input => input.checked = false); updateTopicStatus(); });
  byId('topic-selection-form').addEventListener('submit', event => {
    event.preventDefault();
    const ids = selectedTopicIds();
    if (!ids.length) {
      byId('topic-selection-status').textContent = 'Please select at least one topic.';
      topicInputs[0].focus();
      return;
    }
    openSetup(ids);
  });
  updateTopicStatus();
  byId('back-modules').addEventListener('click', () => { screen('module-screen'); heading('module-heading'); });
  function openWorkspace(mode) {
    try {
      const questions = mode === 'test' ?
        sampleMCQ(bank, selectedTopics, Number(byId('question-count').value)) :
        moduleQuestions(bank, selectedTopics);
      if (!questions.length) throw new Error('No questions have been added to these topics yet.');
      session = new MCQSession(questions, mode);
      current = 0;
      byId('workspace-heading').textContent = selectedTopics.length === 1 ? topicLabel(selectedTopics) : 'Mixed-topic MCQ Test';
      byId('mode-label').textContent = mode === 'test' ? 'Test mode' : 'View all · Answers cannot be selected';
      byId('end-mcq').hidden = mode !== 'test';
      screen('workspace-screen');
      renderQuestion();
      heading('workspace-heading');
    } catch (error) { byId('setup-status').textContent = error.message; }
  }
  byId('count-form').addEventListener('submit', event => { event.preventDefault(); openWorkspace('test'); });
  byId('browse-mcq').addEventListener('click', () => openWorkspace('browse'));
  byId('continue-question').addEventListener('click', () => {
    setTab('question');
    heading('question-title');
  });
  byId('back-setup').addEventListener('click', () => {
    if (session && session.mode === 'test' && !session.finished) finishTest();
    else openSetup(selectedTopics);
  });
  function setTab(name) {
    for (const tab of ['question', 'mark']) {
      const active = tab === name;
      byId(tab + '-tab').setAttribute('aria-selected', String(active));
      byId(tab + '-tab').tabIndex = active ? 0 : -1;
      byId(tab + '-panel').hidden = !active;
    }
  }
  for (const name of ['question', 'mark']) {
    byId(name + '-tab').addEventListener('click', () => setTab(name));
    byId(name + '-tab').addEventListener('keydown', event => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        const next = event.key === 'Home' ? 'question' : event.key === 'End' ? 'mark' : name === 'question' ? 'mark' : 'question';
        setTab(next); byId(next + '-tab').focus();
      }
    });
  }
  function renderList() {
    const list = byId('question-list'); list.replaceChildren();
    byId('list-count').textContent = session.questions.length + ' questions';
    session.questions.forEach((q, index) => {
      const button = element('button', '', 'question-item');
      button.type = 'button';
      if (index === current) button.setAttribute('aria-current', 'true');
      const title = q.title || q.topic || q.id;
      const source = q.source || q.id;
      button.title = title + ' · ' + source;
      button.setAttribute('aria-label', title + ', Source: ' + source + (session.answers.has(q.id) ? ', answered' : ''));
      button.append(element('strong', title, 'question-row-title'));
      button.append(element('span', source, 'question-row-source'));
      if (session.answers.has(q.id)) button.setAttribute('data-answered', 'true');
      button.addEventListener('click', () => { current = index; renderQuestion(); });
      list.append(button);
    });
  }
  function renderQuestion() {
    const q = session.questions[current];
    renderList(); setTab('question');
    byId('question-panel').scrollTop = 0;
    byId('mark-panel').scrollTop = 0;
    byId('mcq-progress').textContent = 'Question ' + (current + 1) + ' of ' + session.questions.length +
      (session.mode === 'test' ? ' · Answered ' + session.answers.size : '');
    byId('question-title').textContent = q.title || q.topic || 'Question';
    const content = byId('question-content'); content.replaceChildren();
    if (q.prompt) content.append(element('p', q.prompt));
    addImage(content, q.image, 'Question diagram');
    const choices = byId('mcq-options'); choices.replaceChildren();
    MCQ_LETTERS.forEach(letter => {
      const label = element('label', '', 'mcq-option');
      const radio = element('input');
      radio.type = 'radio'; radio.name = 'mcq-choice'; radio.value = letter;
      radio.disabled = session.mode !== 'test';
      radio.checked = session.answers.get(q.id) === letter;
      radio.addEventListener('change', () => {
        session.answer(q.id, letter);
        renderList();
        byId('mcq-progress').textContent = 'Question ' + (current + 1) + ' of ' + session.questions.length + ' · Answered ' + session.answers.size;
      });
      const text = element('div', '', 'option-content');
      text.append(element('strong', letter));
      optionContent(text, q.options[letter], q.optionHeaders);
      label.append(radio, text); choices.append(label);
    });
    const mark = byId('mark-panel'); mark.replaceChildren(); showMarkScheme(mark, q);
    byId('previous-mcq').disabled = current === 0;
    byId('next-mcq').disabled = current === session.questions.length - 1;
  }
  byId('previous-mcq').addEventListener('click', () => { if (current > 0) { current--; renderQuestion(); heading('question-title'); } });
  byId('next-mcq').addEventListener('click', () => { if (current < session.questions.length - 1) { current++; renderQuestion(); heading('question-title'); } });
  function finishTest() {
    const result = session.finish();
    byId('mcq-score').textContent = 'Correct: ' + result.correct + ' / Answered: ' + result.answered +
      ' · Total questions: ' + result.total + ' · Unanswered: ' + (result.total - result.answered);
    const review = byId('mcq-review'); review.replaceChildren();
    if (!result.answered) review.append(element('p', 'No answers submitted.'));
    result.responses.forEach(response => {
      const q = response.question;
      const card = element('article', '', 'mcq-result-card');
      card.append(element('h3', q.title || q.topic || q.id),
        element('p', response.correct ? 'Correct' : 'Incorrect', response.correct ? 'verdict-correct' : 'verdict-incorrect'));
      if (q.prompt) card.append(element('p', q.prompt));
      addImage(card, q.image, 'Question diagram');
      card.append(element('strong', 'Your answer: ' + response.selected));
      optionContent(card, q.options[response.selected], q.optionHeaders);
      const reference = element('div', '', 'mcq-reference');
      showMarkScheme(reference, q); card.append(reference); review.append(card);
    });
    screen('mcq-results'); heading('results-heading');
  }
  byId('end-mcq').addEventListener('click', finishTest);
  byId('restart-mcq').addEventListener('click', () => openSetup(selectedTopics));
}
