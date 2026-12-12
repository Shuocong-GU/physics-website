document.querySelectorAll('main details').forEach(section => {
  const chapter = section.querySelector('summary').textContent.trim();
  const questions = (window.definitionQuestionBank || []).filter(q => q.chapter === chapter);
  if (!questions.length) return;
  const container = section.querySelector('.definitions');
  const list = document.createElement('dl');
  questions.forEach(q => {
    const question = document.createElement('dt');
    question.textContent = `Define ${q.term.toLowerCase()}.`;
    const answer = document.createElement('dd');
    // Display the teacher's original reference answer, never marking keywords.
    answer.textContent = q.referenceAnswer || 'Full reference answer to be added.';
    answer.style.whiteSpace = 'pre-wrap';
    list.append(question, answer);
  });
  container.replaceChildren(list);
});
