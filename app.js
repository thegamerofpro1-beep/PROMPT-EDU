const main = document.querySelector('main');
const navigation = document.querySelector('#site-nav');
const menuToggle = document.querySelector('.menu-toggle');
const languageToggle = document.querySelector('.language-toggle');
const announcement = document.querySelector('#announcement');
const icon = (name) => `<span class="icon" aria-hidden="true">${name}</span>`;
const arrow = icon('arrow_forward');
const states = new Map();
const contactDraft = { topic: 0, message: '', output: '' };
const steps = [
  { id: 'understand', title: 'Understand', icon: 'book_2', detail: 'Break down the task' },
  { id: 'plan', title: 'Plan', icon: 'edit_note', detail: 'Choose your ideas' },
  { id: 'prompt', title: 'Prompt', icon: 'auto_awesome', detail: 'Ask for specific help' },
  { id: 'revise', title: 'Revise', icon: 'check', detail: 'Improve your draft' }
];

const genreMotifs = {
  email: `<svg class="card-motif" viewBox="0 0 120 72" aria-hidden="true"><rect x="16" y="16" width="66" height="44" rx="8" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.2"/><polyline points="20,20 49,42 78,20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M84 22 L110 10 L100 32 L93 25 Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8"/></svg>`,
  guided: `<svg class="card-motif" viewBox="0 0 120 72" aria-hidden="true"><rect x="20" y="10" width="62" height="54" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.2"/><line x1="32" y1="24" x2="70" y2="24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><line x1="32" y1="36" x2="66" y2="36" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><line x1="32" y1="48" x2="58" y2="48" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="96" cy="26" r="10" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2"/></svg>`,
  review: `<svg class="card-motif" viewBox="0 0 120 72" aria-hidden="true"><polygon points="54,10 61,26 78,28 65,39 69,56 54,47 39,56 43,39 30,28 47,26" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="94" cy="22" r="7" fill="currentColor" fill-opacity="0.22"/><circle cx="98" cy="48" r="11" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.8"/></svg>`,
  article: `<svg class="card-motif" viewBox="0 0 120 72" aria-hidden="true"><rect x="16" y="12" width="76" height="50" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.2"/><rect x="26" y="22" width="24" height="18" rx="4" fill="currentColor" fill-opacity="0.24"/><line x1="58" y1="26" x2="82" y2="26" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><line x1="58" y1="36" x2="78" y2="36" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><line x1="26" y1="50" x2="82" y2="50" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  story: `<svg class="card-motif" viewBox="0 0 120 72" aria-hidden="true"><path d="M18 54 V18 C34 12, 48 14, 58 20 C68 14, 82 12, 98 18 V54 C82 48, 68 50, 58 56 C48 50, 34 48, 18 54 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><line x1="58" y1="20" x2="58" y2="56" stroke="currentColor" stroke-width="2"/><path d="M98 10 L101 16 L107 19 L101 22 L98 28 L95 22 L89 19 L95 16 Z" fill="currentColor" fill-opacity="0.35"/></svg>`,
  report: `<svg class="card-motif" viewBox="0 0 120 72" aria-hidden="true"><rect x="24" y="10" width="60" height="54" rx="8" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="2.2"/><rect x="40" y="6" width="28" height="10" rx="4" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="2"/><rect x="34" y="38" width="10" height="16" rx="2" fill="currentColor" fill-opacity="0.28"/><rect x="49" y="30" width="10" height="24" rx="2" fill="currentColor" fill-opacity="0.4"/><rect x="64" y="24" width="10" height="30" rx="2" fill="currentColor" fill-opacity="0.24"/></svg>`
};

function moduleStatus(lesson) {
  const state = states.get(lesson.id);
  if (!state) return '';
  if ((state.checks?.length || 0) >= lesson.revise.length) return 'done';
  if (state.notes?.trim() || state.ideas?.trim() || state.prompt || state.draft?.trim() || state.checks?.length) return 'active';
  return '';
}

function stepDone(lesson, stepId) {
  const state = states.get(lesson.id);
  if (!state) return false;
  if (stepId === 'plan') return Boolean(state.notes?.trim());
  if (stepId === 'prompt') return Boolean(state.prompt);
  if (stepId === 'revise') return (state.checks?.length || 0) >= lesson.revise.length;
  return false;
}

function countWords(text) {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function isBroadRequest(request) {
  const clean = request.trim().toLowerCase();
  if (!clean) return false;
  return /\b(write|do|finish|complete)\s+(my|the|this)\s+(email|essay|review|article|story|report|homework)\b/.test(clean) || countWords(clean) < 4;
}

function moduleCard(lesson) {
  const label = bahasaMelayu ? `Buka modul ${translate(lesson.title)}, Bahagian ${lesson.part}` : `Open ${lesson.title} module, Part ${lesson.part}`;
  const status = moduleStatus(lesson);
  const badge = status === 'done'
    ? `<span class="status-pill is-done">${icon('check')}<span>Completed</span></span>`
    : status === 'active'
      ? `<span class="status-pill is-active"><span>In progress</span></span>`
      : '';
  return `<a class="module-card ${lesson.colour}" href="#lesson/${lesson.id}" aria-label="${label}">
    <div class="card-banner">
      ${genreMotifs[lesson.id] || ''}
      <div class="card-top"><span class="module-icon">${icon(lesson.icon)}</span><div class="card-badges">${badge}<span class="part">PART ${lesson.part}</span></div></div>
    </div>
    <div class="card-body">
      <h3>${lesson.title}</h3><p>${lesson.summary}</p>
      <div class="card-bottom"><span class="word-pill">${lesson.words}</span><span class="card-action">Open module ${arrow}</span></div>
    </div>
  </a>`;
}

function moduleGrid() {
  return `<div class="module-grid">${lessons.map(moduleCard).join('')}</div>`;
}

function home() {
  return `<section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="hero-label">${icon('school')} FORM 5 <span>·</span> SPM ENGLISH WRITING</div>
        <h1>Write with purpose.<br><span>Prompt with confidence.</span></h1>
        <p>Practise SPM writing and learn to ask AI for better feedback while keeping your ideas and voice your own.</p>
        <div class="actions"><a href="#modules" class="button primary">Explore writing modules ${arrow}</a><a href="#about" class="button secondary">About the project</a></div>
        <a href="#portfolio" class="text-link portfolio-entry">View the teaching portfolio ${arrow}</a>
      </div>
      <div class="hero-art">
        <div class="art-frame">
          <div class="art-field"></div>
          <img src="assets/study-together.webp" alt="Two students plan an essay together with a notebook, pencil and laptop" width="1000" height="748">
          <span class="art-spark" aria-hidden="true">✦</span>
          <span class="art-spark art-spark-secondary" aria-hidden="true">✦</span>
        </div>
      </div>
    </div>
  </section>
  <section class="process" aria-label="The four learning steps"><div class="container process-grid">
    ${steps.map((step, index) => `<div class="process-step ${lessons[index].colour}"><span class="module-icon">${icon(step.icon)}</span><div><span class="step-num" aria-hidden="true">0${index + 1}</span><h2>${step.title}</h2><p>${step.detail}</p></div></div>`).join('')}
  </div></section>
  <section class="section container home-modules" aria-labelledby="writing-title">
    <div class="section-heading"><div><h2 id="writing-title">Choose your writing task</h2><p>Open one of the six modules to practise that type of SPM writing.</p></div><a class="text-link" href="#modules">View writing modules ${arrow}</a></div>
    ${moduleGrid()}
  </section>
  <section class="container bottom-section"><div class="callout"><div><h2>What makes a prompt helpful?</h2><p>Compare a vague request with a prompt that gives the AI a clear role and a limit.</p></div><a class="button light" href="#gallery">See prompt examples ${arrow}</a></div></section>`;
}

function pageIntro(label, title, description) {
  return `<section class="page-intro"><div class="container"><p class="eyebrow">${label}</p><h1>${title}</h1><p>${description}</p></div></section>`;
}

function modules() {
  return `${pageIntro('SPM English Paper 2', 'Writing modules', 'Explore the task, plan your response, build a prompt and revise your own writing.')}
    <section class="container section catalog">
      <div class="exam-strip" aria-label="SPM Paper 2 structure">
        <div class="exam-pill lilac"><span class="exam-dot" aria-hidden="true"></span><span>Part 1 · Compulsory</span></div>
        <div class="exam-pill mint"><span class="exam-dot" aria-hidden="true"></span><span>Part 2 · Compulsory</span></div>
        <div class="exam-pill peach"><span class="exam-dot" aria-hidden="true"></span><span>Part 3 · Choose 1 of 4</span></div>
      </div>
      <div class="section-heading"><div><h2>Choose a writing task</h2><p>In the exam, answer Parts 1 and 2, then choose one question in Part 3.</p></div></div>
      ${moduleGrid()}<p class="source-note">Format reference <a href="${examGuide}" target="_blank" rel="noopener noreferrer">Lembaga Peperiksaan’s SPM English assessment guide</a>.</p>
    </section>`;
}

function about() {
  return `${pageIntro('The project', 'About PROMPT-EDU', 'A digital portfolio and practice space for Form 5 students learning to write in English and use AI responsibly.')}
    <section class="container section split-section"><div class="prose"><h2>Ask for feedback you can use</h2><p>PROMPT-EDU treats prompt writing as part of revision. Start by reading the task and deciding what you want to say. Then ask for focused help with one area, such as whether your examples support a claim.</p><p>In each module you can build a prompt from your own notes, compare it with a worked example and check a draft against genre-specific criteria.</p><div class="actions"><a class="button primary" href="#modules">Browse the modules ${arrow}</a><a class="button secondary" href="#portfolio">Teaching portfolio</a></div></div><div class="about-art"><img src="assets/art-prompt-craft.svg" alt="Illustration of a student notebook turning into a structured four-part AI feedback prompt" width="640" height="480"></div></section>
    <section class="container bottom-section"><div class="section-heading"><div><h2>Using AI responsibly</h2></div></div><div class="three-grid">
      <article class="info-card lilac"><span class="module-icon">${icon('draw')}</span><h3>Start with your own notes</h3><p>Choose your ideas and write the first draft yourself. Share only the excerpt needed to get feedback.</p></article>
      <article class="info-card mint"><span class="module-icon">${icon('insights')}</span><h3>Check the advice</h3><p>Compare any suggestion with the question, your evidence and your teacher’s guidance. Revise in your own words.</p></article>
      <article class="info-card peach"><span class="module-icon">${icon('school')}</span><h3>Follow classroom rules</h3><p>Ask your teacher when AI is allowed. Keep names and private details out of your prompts, and practise independently for the exam.</p></article>
    </div></section>`;
}

function gallery() {
  return `${pageIntro('Project portfolio', 'Gallery', 'Explore teaching materials from the project and see how they work inside the modules.')}
    <section class="container section"><div class="three-grid gallery-grid">
      <article class="gallery-card"><div class="gallery-art lilac"><div class="mini-sheet"><span class="mini-label">EMAIL · PROMPT COMPARISON</span><s lang="en-MY">Write my email.</s><strong lang="en-MY">Check whether I cover all three points.</strong><small lang="en-MY">Ask me one question to improve my plan.</small></div></div><div class="gallery-text"><h2>Prompt comparison</h2><p>See how a specific request can turn a broad instruction into actionable feedback.</p><a href="#lesson/email/prompt" class="text-link">Open the example ${arrow}</a></div></article>
      <article class="gallery-card"><div class="gallery-art mint"><div class="mini-sheet second-sheet"><span class="mini-label">STORY · PLOT PLAN</span><strong>Discovery → Choice → Consequence</strong><small>What changes after the decision?</small></div></div><div class="gallery-text"><h2>Story planning example</h2><p>Connect an unexpected discovery to a decision and a believable consequence.</p><a href="#lesson/story/plan" class="text-link">Open the plan ${arrow}</a></div></article>
      <article class="gallery-card"><div class="gallery-art peach"><div class="mini-sheet third-sheet"><span class="mini-label">REPORT · REVISION</span><strong>✓ Use evidence from notes</strong><small>✓ Link recommendations to findings</small></div></div><div class="gallery-text"><h2>Revision checklist</h2><p>Check that your recommendations follow from what you observed.</p><a href="#lesson/report/revise" class="text-link">Open the checklist ${arrow}</a></div></article>
    </div></section>`;
}

function testimonials() {
  return `${pageIntro('Project portfolio', 'Testimonials', 'Student and teacher reflections on using PROMPT-EDU.')}
    <section class="container section"><div class="split-section testimonial-layout"><div class="prose"><h2>Share a reflection</h2><p>Published testimonials will appear here after students or teachers have given permission to share them.</p><div class="reflection-art"><img src="assets/art-writing-studio.svg" alt="Illustration of a study desk with stacked notebooks, an open journal and reflection speech bubbles" width="640" height="420"></div><a class="button primary" href="#contact">Draft feedback ${arrow}</a></div><article class="info-card lilac"><span class="module-icon">${icon('forum')}</span><h3>Questions to reflect on</h3><ul class="check-list"><li>Which step helped you make a writing decision?</li><li>What did you change in your draft after getting feedback?</li><li>What would make the activity easier to use in class?</li></ul></article></div></section>`;
}

function contact() {
  return `${pageIntro('Get in touch', 'Contact', 'Prepare a question or share feedback about the project.')}
    <section class="container section split-section contact-layout"><div class="prose"><h2>Project feedback</h2><p>Draft a message and share it with your teacher or the project team through your school’s usual channel. Use the form to prepare and copy your message.</p><article class="info-card sky contact-guide"><h3>How it works</h3><ol class="teaching-sequence"><li>Choose a topic and write your feedback or question.</li><li>Copy the prepared draft and share it via your school’s usual channel.</li></ol></article></div>
    <form class="panel contact-form"><h2>Draft a message</h2><label for="topic">Topic</label><select id="topic"><option>Question about a module</option><option>Student reflection</option><option>Teacher feedback</option><option>Project enquiry</option></select><label for="message">Message</label><textarea id="message" rows="5" required maxlength="3000" placeholder="What would you like the project team to know?"></textarea><button class="button primary" type="submit">Prepare message ${arrow}</button><div id="message-result" hidden><label for="message-draft">Your message draft</label><textarea id="message-draft" rows="6" readonly></textarea><button type="button" class="button secondary" data-copy="message-draft">${icon('content_copy')} Copy message</button></div></form></section>`;
}

function list(items) {
  return `<ul class="check-list">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
}

function taskReminder(lesson) {
  return `<details class="task-reminder"><summary>${icon('book_2')}<span>View practice question</span></summary><p lang="en-MY">${lesson.scenario}</p></details>`;
}

function promptText(lesson, ideas, request) {
  return `Act as a Form 5 English writing coach. I am practising SPM Part ${lesson.part} ${lesson.title} (${lesson.words.toLowerCase()}).\n\nPractice task: ${lesson.scenario}\n\nMy own notes: ${ideas}\n\nPlease help me with this: ${request}\n\nGive brief feedback and questions. Use only the information I give you. Let me make the writing decisions and write the response in my own words.`;
}

function lessonContent(lesson, step) {
  const state = states.get(lesson.id) || {};
  if (step === 'understand') {
    return `<h2>Understand the task</h2><p>Identify your audience, purpose and the points you are expected to cover.</p><div class="task-box"><h3>Practice question</h3><p lang="en-MY">${lesson.scenario}</p></div><h3>What to look for</h3>${list(lesson.read)}`;
  }
  if (step === 'plan') {
    return `<h2>Plan your own ideas</h2>${taskReminder(lesson)}${list(lesson.plan)}<div class="task-box"><h3>Example planning notes</h3><p lang="en-MY">${lesson.idea}</p></div><label for="plan-notes">Your planning notes</label><textarea id="plan-notes" rows="4" maxlength="2400" placeholder="Write a few key points in your own words."></textarea><p class="field-hint">These notes carry over to the prompt builder during this visit.</p>`;
  }
  if (step === 'prompt') {
    const broad = isBroadRequest(state.request || '');
    return `<h2>Build a prompt</h2><p>Give the AI the task, share your notes and ask for one kind of feedback.</p>${taskReminder(lesson)}<details class="example"><summary>Compare two prompt examples</summary><div class="example-body"><h3>Too broad</h3><p lang="en-MY">“Write my ${lesson.title.toLowerCase()}.”</p><h3>Asks for focused help</h3><p lang="en-MY">“${lesson.ask} Leave the final writing to me.”</p></div></details>
    <form id="prompt-builder"><label for="prompt-ideas">Your own ideas or draft excerpt</label><textarea id="prompt-ideas" rows="4" maxlength="2400" required placeholder="Add your own ideas first."></textarea><label for="prompt-request">What feedback would you like?</label><textarea id="prompt-request" rows="3" maxlength="1000" required placeholder="Ask for something specific, such as a check of your supporting details."></textarea><p class="coach-tip" id="coach-tip" ${broad ? '' : 'hidden'}>Tip: Ask for feedback on one specific part instead of asking AI to write the full response for you.</p><div class="actions"><button class="button primary" type="submit">${icon('auto_awesome')} Build my prompt</button><button class="button secondary" type="button" data-example>Load example</button></div></form>
    <div class="prompt-result" id="prompt-result" ${state.prompt ? '' : 'hidden'}>
      <div class="prompt-rubric" aria-label="Prompt check">
        <span class="rubric-chip">${icon('check')}<span>Task & purpose</span></span>
        <span class="rubric-chip">${icon('check')}<span>Your own notes</span></span>
        <span class="rubric-chip">${icon('check')}<span>Specific feedback</span></span>
        <span class="rubric-chip">${icon('check')}<span>Your own voice</span></span>
      </div>
      <label for="prompt-draft">Your prompt</label><textarea id="prompt-draft" rows="11" readonly lang="en-MY"></textarea><button class="button secondary" type="button" data-copy="prompt-draft">${icon('content_copy')} Copy prompt</button><p class="field-hint">This activity assembles your prompt in the browser. Use it with an AI tool only where your teacher allows it.</p></div>`;
  }
  const draftCount = countWords(state.draft || '');
  const checkedCount = state.checks?.length || 0;
  const targetState = draftCount === 0 ? '' : draftCount < lesson.minWords ? 'is-short' : draftCount <= lesson.maxWords ? 'is-target' : 'is-over';
  const targetMessage = draftCount < lesson.minWords ? 'Keep writing' : draftCount <= lesson.maxWords ? 'On target' : 'Slightly over target';
  return `<h2>Revise your own writing</h2><p>Write a draft and use the checklist to decide what to change. Check any AI suggestion against the task before accepting it.</p>${taskReminder(lesson)}<div class="task-box"><h3>Worked example</h3><blockquote lang="en-MY">${lesson.sample}</blockquote><p>${lesson.why}</p></div>
    <div class="draft-workspace">
      <div class="draft-header">
        <label for="revise-draft">Your draft (optional)</label>
        <div class="word-meter ${targetState}" id="word-meter">
          <span>Word count:</span> <strong id="word-count-num" aria-hidden="true">${draftCount}</strong>
          <span aria-hidden="true">·</span>
          <span>Target:</span> <span>${lesson.words}</span>
          <span class="meter-badge" id="meter-status" ${draftCount === 0 ? 'hidden' : ''}>${targetMessage}</span>
        </div>
      </div>
      <textarea id="revise-draft" rows="5" maxlength="3200" placeholder="Draft or paste your paragraph here to check your word count against the SPM target."></textarea>
    </div>
    <fieldset class="revision-list"><legend>My revision checklist</legend><p class="checklist-meta"><span>Checklist progress:</span> <strong id="check-count" aria-hidden="true">${checkedCount}/${lesson.revise.length}</strong><span class="checklist-done" id="check-done" ${checkedCount >= lesson.revise.length ? '' : 'hidden'}>All checks complete!</span></p>${lesson.revise.map((item, index) => `<label><input type="checkbox" value="${index}" ${state.checks?.includes(index) ? 'checked' : ''}><span>${item}</span></label>`).join('')}</fieldset>`;
}

function lessonPage(lesson, current) {
  const index = steps.findIndex((step) => step.id === current);
  const previous = steps[index - 1];
  const next = steps[index + 1];
  const link = (step) => `#lesson/${lesson.id}/${step.id}`;
  return `<section class="lesson-intro ${lesson.colour}"><div class="container"><a class="text-link back-link" href="#modules">${icon('arrow_back')} All writing modules</a><div class="lesson-heading"><span class="module-icon">${icon(lesson.icon)}</span><div><p class="eyebrow">PART ${lesson.part} <span>·</span> ${lesson.words}</p><h1>${lesson.title}</h1></div></div><p>${lesson.summary}</p></div></section>
    <div class="container lesson-layout"><nav class="step-nav" aria-label="Writing activity steps">${steps.map((step, number) => `<a href="${link(step)}" class="${stepDone(lesson, step.id) ? 'is-complete' : ''}" ${step.id === current ? 'aria-current="step"' : ''}><span>${number + 1}</span>${step.title}<i class="step-dot" aria-hidden="true"></i></a>`).join('')}</nav><section class="panel lesson-panel" aria-label="${steps[index].title} activity">${lessonContent(lesson, current)}<div class="lesson-actions">${previous ? `<a class="button secondary" href="${link(previous)}">${icon('arrow_back')} ${previous.title}</a>` : '<span></span>'}${next ? `<a class="button primary" href="${link(next)}">${next.title} ${arrow}</a>` : `<a class="button primary" href="#modules">Choose another module ${arrow}</a>`}</div></section></div>`;
}

function focusStatus(message) {
  announcement.textContent = translate(message);
}

async function copyField(id, button) {
  const field = document.getElementById(id);
  try {
    await navigator.clipboard.writeText(field.value);
    const label = button.innerHTML;
    button.innerHTML = `${icon('check')} ${translate('Copied')}`;
    focusStatus('Copied to the clipboard.');
    setTimeout(() => { button.innerHTML = label; }, 1500);
  } catch {
    field.focus();
    field.select();
    focusStatus('Text selected. Use your device’s copy command.');
  }
}

function bindLesson(lesson, step) {
  if (!states.has(lesson.id)) states.set(lesson.id, {});
  const state = states.get(lesson.id);
  const syncStepDot = (stepId, complete) => {
    const link = document.querySelector(`.step-nav a[href="#lesson/${lesson.id}/${stepId}"]`);
    if (link) link.classList.toggle('is-complete', complete);
  };
  if (step === 'plan') {
    const notes = document.getElementById('plan-notes');
    notes.value = state.notes ?? '';
    notes.addEventListener('input', () => {
      state.notes = notes.value;
      state.ideas = notes.value;
      delete state.prompt;
      syncStepDot('plan', Boolean(notes.value.trim()));
      syncStepDot('prompt', false);
    });
  }
  if (step === 'prompt') {
    const ideas = document.getElementById('prompt-ideas');
    const request = document.getElementById('prompt-request');
    const result = document.getElementById('prompt-result');
    const output = document.getElementById('prompt-draft');
    const tip = document.getElementById('coach-tip');
    ideas.value = state.ideas ?? state.notes ?? '';
    request.value = state.request ?? '';
    output.value = state.prompt ?? '';
    const edit = () => {
      state.ideas = ideas.value;
      state.request = request.value;
      delete state.prompt;
      result.hidden = true;
      tip.hidden = !isBroadRequest(request.value);
      syncStepDot('prompt', false);
    };
    for (const field of [ideas, request]) field.addEventListener('input', edit);
    document.querySelector('[data-example]').addEventListener('click', () => {
      ideas.value = lesson.idea;
      request.value = lesson.ask;
      edit();
      ideas.focus();
      focusStatus('Example loaded. You can edit both fields.');
    });
    document.querySelector('#prompt-builder').addEventListener('submit', (event) => {
      event.preventDefault();
      const blank = [ideas, request].find((field) => !field.value.trim());
      if (blank) { blank.focus(); focusStatus('Enter your ideas and a request for feedback.'); return; }
      state.prompt = promptText(lesson, ideas.value.trim(), request.value.trim());
      output.value = state.prompt;
      result.hidden = false;
      syncStepDot('prompt', true);
      output.focus();
      focusStatus('Your prompt is ready to copy.');
    });
  }
  if (step === 'revise') {
    const draft = document.getElementById('revise-draft');
    const meter = document.getElementById('word-meter');
    const countNum = document.getElementById('word-count-num');
    const status = document.getElementById('meter-status');
    draft.value = state.draft ?? '';
    const updateMeter = () => {
      const words = countWords(draft.value);
      countNum.textContent = String(words);
      meter.classList.remove('is-short', 'is-target', 'is-over');
      if (words === 0) {
        status.hidden = true;
      } else {
        status.hidden = false;
        const msg = words < lesson.minWords ? 'Keep writing' : words <= lesson.maxWords ? 'On target' : 'Slightly over target';
        meter.classList.add(words < lesson.minWords ? 'is-short' : words <= lesson.maxWords ? 'is-target' : 'is-over');
        status.textContent = translate(msg);
      }
    };
    draft.addEventListener('input', () => {
      state.draft = draft.value;
      updateMeter();
    });
    const checklist = document.querySelector('.revision-list');
    const checkCount = document.getElementById('check-count');
    const checkDone = document.getElementById('check-done');
    checklist.addEventListener('change', () => {
      state.checks = [...checklist.querySelectorAll(':checked')].map((field) => Number(field.value));
      checkCount.textContent = `${state.checks.length}/${lesson.revise.length}`;
      const complete = state.checks.length >= lesson.revise.length;
      checkDone.hidden = !complete;
      syncStepDot('revise', complete);
    });
  }
}

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', translate('Open menu'));
  menuToggle.querySelector('.icon').textContent = 'menu';
}

const pages = { home, about, modules, gallery, testimonials, contact, portfolio };

function render(focus) {
  const [page, lessonId, stepId] = location.hash.slice(1).split('/');
  if (page === 'main-content') { main.focus(); return; }
  const lesson = page === 'lesson' ? lessons.find(({ id }) => id === lessonId) : null;
  const step = steps.some(({ id }) => id === stepId) ? stepId : 'understand';
  const active = lesson ? 'modules' : Object.hasOwn(pages, page) ? page : 'home';
  main.innerHTML = lesson ? lessonPage(lesson, step) : pages[active]();
  translateTree(main);
  document.body.classList.toggle('showing-portfolio', active === 'portfolio');
  document.title = `${main.querySelector('h1').textContent.replace(/\s+/g, ' ').trim()} | PROMPT-EDU`;
  if (active === 'home') document.title = translate('PROMPT-EDU | SPM English Writing & AI Literacy');
  navigation.querySelectorAll('a').forEach((link) => {
    if (link.hash === `#${active === 'portfolio' ? 'about' : active}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  closeMenu();
  if (lesson) bindLesson(lesson, step);
  if (active === 'portfolio') bindPortfolio();
  if (active === 'contact') {
    const form = document.querySelector('.contact-form');
    const topic = form.querySelector('#topic');
    const message = form.querySelector('#message');
    const output = form.querySelector('#message-draft');
    const result = form.querySelector('#message-result');
    topic.selectedIndex = contactDraft.topic;
    message.value = contactDraft.message;
    output.value = contactDraft.output;
    result.hidden = !contactDraft.output;
    form.addEventListener('input', () => {
      contactDraft.topic = topic.selectedIndex;
      contactDraft.message = message.value;
      contactDraft.output = '';
      result.hidden = true;
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!message.value.trim()) { message.focus(); focusStatus('Enter a message first.'); return; }
      contactDraft.output = `PROMPT-EDU · ${topic.value}\n\n${message.value.trim()}`;
      output.value = contactDraft.output;
      result.hidden = false;
      output.focus();
      focusStatus('Message drafted. You can now copy it.');
    });
  }
  if (focus !== 'language' && active === 'portfolio' && ['issue', 'analysis', 'innovation', 'artifact', 'reflection'].includes(lessonId)) {
    const section = document.getElementById(`portfolio-${lessonId}`);
    section.scrollIntoView({ block: 'start' });
    section.focus({ preventScroll: true });
  } else if (focus === true) {
    window.scrollTo(0, 0);
    const heading = main.querySelector('h1');
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  }
}

menuToggle.addEventListener('click', () => {
  if (menuToggle.getAttribute('aria-expanded') === 'true') { closeMenu(); return; }
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', translate('Close menu'));
  menuToggle.querySelector('.icon').textContent = 'close';
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});
document.querySelector('.skip').addEventListener('click', (event) => {
  event.preventDefault();
  main.focus();
});
document.addEventListener('click', (event) => {
  const copy = event.target.closest('[data-copy]');
  if (copy) copyField(copy.dataset.copy, copy);
  const link = event.target.closest('#site-nav a');
  if (link && link.hash === location.hash) closeMenu();
});
function updateLanguage() {
  document.documentElement.lang = bahasaMelayu ? 'ms-MY' : 'en-MY';
  document.body.classList.toggle('language-ms', bahasaMelayu);
  for (const selector of ['.skip', '.site-header', '.site-footer']) translateTree(document.querySelector(selector));
  languageToggle.setAttribute('aria-label', bahasaMelayu ? 'Tukar kepada Bahasa Inggeris' : 'Switch to Bahasa Melayu');
}

languageToggle.addEventListener('click', () => {
  setLanguage(!bahasaMelayu);
  updateLanguage();
  render('language');
  announcement.textContent = bahasaMelayu ? 'Bahasa Melayu dipilih.' : 'English selected.';
});

window.addEventListener('hashchange', () => render(true));
updateLanguage();
languageToggle.hidden = false;
render(false);
