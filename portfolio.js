const portfolioDraft = {};
const portfolioStoreKey = 'prompt-edu-teaching-portfolio-v1';

function portfolioField(id, label, prompt) {
  return `<div class="portfolio-field"><label for="${id}">${label}</label><p class="field-hint" id="${id}-hint">${prompt}</p><textarea id="${id}" rows="4" maxlength="4000" aria-describedby="${id}-hint" data-portfolio-field></textarea><p class="print-entry" data-print-field="${id}"></p></div>`;
}

function portfolio() {
  return `${pageIntro('PROMPT-EDU · TERP4024', 'Clinical teaching portfolio', 'Helping Form 5 students write effective prompts for generative AI to support SPM English writing.')}
  <div class="container section portfolio-layout">
    <aside class="portfolio-sidebar"><nav aria-label="Portfolio sections"><p>Portfolio sections</p>
      <a href="#portfolio/issue">1. Identify the issue</a><a href="#portfolio/analysis">2. Critical analysis</a><a href="#portfolio/innovation">3. Proposed innovation</a><a href="#portfolio/artifact">4. Best-practice artifact</a><a href="#portfolio/reflection">5. Professional reflection</a>
    </nav><button class="button secondary" type="button" data-print-portfolio>Print or save as PDF</button><p class="field-hint" id="portfolio-save-status" role="status">Working notes save in this browser. Printing includes the notes you enter.</p></aside>

    <div class="portfolio-sections">
      <section class="panel portfolio-section lilac" id="portfolio-issue" tabindex="-1">
        <p class="eyebrow">01 · Identify the issue</p><h2>Effective AI prompts for English writing</h2>
        <p class="issue-statement">The proposed issue is that Form 5 students have limited skills in constructing effective prompts when using generative AI to support their English writing.</p>
        <p>The teaching focus is how we model a useful request for feedback. A prompt that leaves out the writing task or asks for a full answer gives the teacher little visibility into what the student understood or can revise independently.</p>
        <p>Use a short classroom activity to establish whether this issue applies to the learners observed. Start with the Part 2 food-waste task. Ask each student to write three planning points and one prompt they would use to get help. Check whether each prompt names the task, gives the student’s own ideas, asks for a specific kind of feedback and leaves the final writing to the student.</p>
        ${portfolioField('evidence-baseline', 'Clinical teaching evidence', 'Enter the lesson date and context, an anonymised example of an initial prompt, and the pattern you observed among the students whose work you reviewed.')}
      </section>

      <section class="panel portfolio-section mint" id="portfolio-analysis" tabindex="-1">
        <p class="eyebrow">02 · Critical analysis</p><h2>What might cause the difficulty?</h2>
        <div class="portfolio-table"><table><thead><tr><th scope="col">Possible contributing factor</th><th scope="col">What to check and why it matters</th></tr></thead><tbody>
          <tr><th scope="row">The lesson may give too little modelling of a feedback prompt.</th><td>Compare the teacher’s example with the prompts students wrote. If the example skips the audience or the task goal, students may get suggestions that miss the requirements of the writing task.</td></tr>
          <tr><th scope="row">Students may need help recognising the weakest part of their own draft.</th><td>Compare requests for help with the students’ planning notes. A student asking “Is this good?” may need a short checklist to decide what to ask about, such as whether a reason supports a claim.</td></tr>
          <tr><th scope="row">Students may be unclear about which decisions they should keep.</th><td>Check whether prompts ask for complete answers or invite questions about the student’s ideas. A generated answer can make it harder to see whether students can organise those ideas themselves.</td></tr>
        </tbody></table></div>
        <p>Graham and Perin’s research synthesis supports explicit writing strategy instruction for adolescents. Hattie and Timperley’s feedback review explains how clear goals and next steps can make feedback more useful. These findings motivate a modelled routine and a narrow request for feedback. UNESCO’s guidance supports preserving learner agency when using generative AI.</p>
        <ul class="portfolio-sources">
          <li><a href="https://doi.org/10.1037/0022-0663.99.3.445" target="_blank" rel="noopener noreferrer">Graham &amp; Perin (2007), <cite>A Meta-Analysis of Writing Instruction for Adolescent Students</cite></a></li>
          <li><a href="https://doi.org/10.3102/003465430298487" target="_blank" rel="noopener noreferrer">Hattie &amp; Timperley (2007), <cite>The Power of Feedback</cite></a></li>
          <li><a href="https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research" target="_blank" rel="noopener noreferrer">UNESCO (2023), <cite>Guidance for Generative AI in Education and Research</cite></a></li>
        </ul>
        ${portfolioField('evidence-observer', 'Supervisor or peer feedback', 'Record the date, the observer’s role and specific feedback about how you modelled prompting or how pupils responded.')}
        ${portfolioField('evidence-interpretation', 'Evidence-based interpretation', 'Explain which factor your evidence supports, what else might explain the pattern, and how it affects the usefulness of your teaching feedback.')}
      </section>

      <section class="panel portfolio-section peach" id="portfolio-innovation" tabindex="-1">
        <p class="eyebrow">03 · Proposed innovation</p><h2>Model and practise a four-step routine</h2>
        <p>Use <strong>Understand → Plan → Prompt → Revise</strong> as one teaching routine across the six modules. The teacher models a feedback request aloud, then students use their own ideas to build a prompt and choose one change to make to their writing.</p>
        <ol class="teaching-sequence"><li><strong>Understand.</strong> Identify the audience, purpose and required points.</li><li><strong>Plan.</strong> Write your own ideas and decide which one needs feedback.</li><li><strong>Prompt.</strong> Give the AI the task and your notes. Ask for feedback on a specific point and set a limit on what the AI should provide.</li><li><strong>Revise.</strong> Check the advice against the task, then revise the draft in your own words and explain one choice.</li></ol>
        <p>The prompt gives the teacher something concrete to assess before reading the final draft. Compare the initial and revised prompts using the same four criteria. Then check whether the student can explain one revision to the writing. This tests whether the routine helps students get and use feedback for a specific purpose.</p>
      </section>

      <section class="panel portfolio-section sky" id="portfolio-artifact" tabindex="-1">
        <p class="eyebrow">04 · Best-practice artifact</p><h2>PROMPT-EDU teacher guide</h2>
        <p>Use this routine with any module. For a first lesson, use the food-waste task in Part 2 Guided Writing. The activity takes about 30 minutes.</p>
        <ol class="teaching-sequence"><li><strong>Collect an initial prompt (5 minutes).</strong> Give students the practice task. Have them choose ideas and write an unaided prompt.</li><li><strong>Model one improvement (7 minutes).</strong> Compare the broad and focused requests below. Ask students to point out what the second request adds.</li><li><strong>Build and review prompts (10 minutes).</strong> In pairs, ask students to use the module’s prompt builder and score each other’s prompts with the checklist.</li><li><strong>Revise and explain (8 minutes).</strong> Students use teacher or peer feedback, or a school-approved AI tool, to revise a sentence. Collect the revised prompt and one reason for the writing change.</li></ol>
        <div class="task-box"><h3>Worked prompt comparison</h3><p><strong>Initial example.</strong> <span lang="en-MY">“Help me with my essay about food waste.”</span></p><p><strong>Revised example.</strong> <span lang="en-MY">“Act as my English writing coach. My Form 5 essay explains why students waste food and what students and the school can do. My notes are large portions, choosing smaller portions and offering two sizes in the canteen. Do my two actions address the cause? Ask me one question that would help me develop my ideas, then let me draft the essay.”</span></p></div>
        <h3>Reusable scoring checklist</h3><p>Award one point for each criterion that is clear in the prompt. Use the same checklist for the initial prompt and revision.</p>
        <ul class="check-list"><li>Identifies the writing task and its purpose.</li><li>Includes the student’s own notes or draft excerpt.</li><li>Requests one specific kind of feedback.</li><li>Sets a boundary that leaves the writing to the student.</li></ul>
        <div class="actions portfolio-tool"><a class="button primary" href="#modules">Choose any writing module ${arrow}</a><a class="button secondary" href="#lesson/guided">Open the worked example</a></div>
      </section>

      <section class="panel portfolio-section rose" id="portfolio-reflection" tabindex="-1">
        <p class="eyebrow">05 · Professional reflection</p><h2>Reflect on your teaching practice</h2>
        ${portfolioField('reflection-learning', 'What did I learn about clinical teaching?', 'Describe what you learned while designing the portfolio and connect it to an observation, feedback or specific decision.')}
        ${portfolioField('reflection-change', 'How did my thinking and practice change?', 'Describe a change in how you teach prompt writing or evaluate a student’s use of AI feedback. Identify any change you still plan to try.')}
        ${portfolioField('reflection-next', 'What will I do to develop professionally?', 'Name a specific next action and the evidence you will use to evaluate it. For example, plan a peer observation and decide which prompts or revisions to review together.')}
      </section>
    </div>
  </div>`;
}

function bindPortfolio() {
  const status = document.getElementById('portfolio-save-status');
  try {
    Object.assign(portfolioDraft, JSON.parse(localStorage.getItem(portfolioStoreKey) || '{}'));
  } catch {
    status.textContent = translate('Notes are available during this visit. Use Print or save as PDF to keep a copy.');
  }
  document.querySelectorAll('[data-portfolio-field]').forEach((field) => {
    const printEntry = document.querySelector(`[data-print-field="${field.id}"]`);
    field.value = portfolioDraft[field.id] || '';
    printEntry.textContent = field.value.trim() || translate('Entry pending.');
    field.addEventListener('input', () => {
      portfolioDraft[field.id] = field.value;
      printEntry.textContent = field.value.trim() || translate('Entry pending.');
      try {
        localStorage.setItem(portfolioStoreKey, JSON.stringify(portfolioDraft));
        status.textContent = translate('Notes saved in this browser. Printing includes the notes you enter.');
      } catch {
        status.textContent = translate('Notes are available during this visit. Use Print or save as PDF to keep a copy.');
      }
    });
  });
  document.querySelector('[data-print-portfolio]').addEventListener('click', () => window.print());

  const navLinks = [...document.querySelectorAll('.portfolio-sidebar nav a')];
  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const target = link.hash.split('/')[1];
      if (target === sectionId) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const currentSub = location.hash.slice(1).split('/')[1];
  setActiveLink(['issue', 'analysis', 'innovation', 'artifact', 'reflection'].includes(currentSub) ? currentSub : 'issue');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActiveLink(visible.target.id.replace('portfolio-', ''));
    }, { rootMargin: '-20% 0px -65% 0px' });
    document.querySelectorAll('.portfolio-section').forEach((section) => observer.observe(section));
  }
}
