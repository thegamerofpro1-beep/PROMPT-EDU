const examGuide = 'https://ubc.usas.edu.my/wp-content/uploads/2020/12/BUKU-FORMAT-SPM-2021-1119-BAHASA-INGGERIS-YANG-DIJAJARKAN-KEPADA-CEFR-09101.pdf';

const lessons = [
  {
    id: 'email', title: 'Email', part: 1, words: 'About 80 words', minWords: 70, maxWords: 95, icon: 'mail', colour: 'lilac',
    summary: 'Write a clear, friendly reply that answers every question in the message.',
    scenario: 'Your friend Mei wants to do something outdoors this weekend. Reply to her email. Suggest an activity, explain why she might enjoy it, and say what she should bring. Write about 80 words.',
    read: ['Recipient and tone: a friend, so write naturally and warmly.', 'Cover three points: activity, reason and what to bring.', 'Use a greeting, a direct reply to Mei’s questions and a short sign-off.'],
    plan: ['Choose somewhere you know and explain why it suits Mei.', 'Add one useful detail, such as a meeting point or what to pack.', 'Plan your order: greeting → suggestion → reason → practical advice → sign-off.'],
    idea: 'A bike ride at the park. Mei likes quiet places. Bring water and a helmet.',
    ask: 'Check whether my notes answer all three questions and ask me one question that would make my advice more specific.',
    sample: 'Let’s cycle at the park on Saturday. You said you wanted somewhere quiet, and the paths are usually empty before nine.',
    why: 'The suggestion is specific, and the reason relates directly to what the friend wants.',
    revise: ['I respond to all three questions.', 'The greeting, tone and sign-off suit a friend.', 'My suggestion includes a reason and useful advice.']
  },
  {
    id: 'guided', title: 'Guided Writing', part: 2, words: '125–150 words', minWords: 125, maxWords: 150, icon: 'edit_note', colour: 'mint',
    summary: 'Turn the given points into a well-organised essay with your own ideas.',
    scenario: 'Your class has discussed reducing food waste. Write an essay explaining one reason students waste food, one action students can take and one way the school can help. Write 125–150 words.',
    read: ['Write an essay in an appropriate style for your teacher.', 'Address the cause, a student action and a school action.', 'Develop each point with a reason or concrete example.'],
    plan: ['Think of one cause you have actually noticed.', 'Pair your student action with a simple example.', 'Explain how your school action would address the cause.'],
    idea: 'Students take large portions. They can choose smaller portions. The canteen could offer two portion sizes.',
    ask: 'Ask a question about the weakest of my three points and suggest an outline using only the ideas in my notes.',
    sample: 'The canteen could offer two portion sizes so that pupils with smaller appetites can finish their meals.',
    why: 'This links the proposed action to the cause and explains how it could help.',
    revise: ['I develop all three points.', 'Each main idea has a reason or example.', 'The paragraphs connect logically.']
  },
  {
    id: 'review', title: 'Review', part: 3, words: '200–250 words', minWords: 200, maxWords: 250, icon: 'star', colour: 'peach',
    summary: 'Share a balanced opinion with details that help your readers decide.',
    scenario: 'Your school magazine wants reviews of places to study after school. Describe one place you know, evaluate its strengths and a drawback, and recommend who should use it. Write 200–250 words.',
    read: ['Your readers are students choosing where to study.', 'Describe, evaluate and make a recommendation.', 'Support your opinion with things you have observed.'],
    plan: ['List two concrete details about the place.', 'Decide what works well and what could make studying hard.', 'Recommend it to a specific kind of student.'],
    idea: 'The community library has wide desks and is quiet until 4 pm. Group work is hard when the study room is full.',
    ask: 'Check whether my details support my recommendation and ask what kind of student would benefit most.',
    sample: 'The wide desks make it easy to spread out your notes, although the library can get noisy after four when the group room fills up.',
    why: 'The description explains why a detail matters and gives a fair limitation.',
    revise: ['I support my judgement with first-hand details.', 'I include at least one limitation.', 'My recommendation names the readers who would benefit.']
  },
  {
    id: 'article', title: 'Article', part: 3, words: '200–250 words', minWords: 200, maxWords: 250, icon: 'article', colour: 'sky',
    summary: 'Engage a real audience with an inviting opening and useful examples.',
    scenario: 'Write an article for your school website about making new students feel welcome. Explain a challenge new students face, suggest two ways classmates can help and encourage readers to take a small action. Write 200–250 words.',
    read: ['Address students reading a school website.', 'Explain a challenge and give two practical suggestions.', 'End with a clear action your readers can take.'],
    plan: ['Picture a moment when a new student might feel left out.', 'Choose two actions classmates could take this week.', 'Draft a short heading and a final invitation to act.'],
    idea: 'Lunch can feel awkward. Invite someone to sit with you and offer to show them around after class.',
    ask: 'Give me two opening approaches described as techniques and ask me to choose one. Check whether my two suggestions are distinct.',
    sample: 'Imagine walking into the canteen on your first day and seeing every table already full of friends.',
    why: 'A familiar scene invites readers to see the problem from a new student’s point of view.',
    revise: ['My opening gives students a reason to keep reading.', 'The two actions are practical and distinct.', 'My final invitation follows naturally from the article.']
  },
  {
    id: 'story', title: 'Story', part: 3, words: '200–250 words', minWords: 200, maxWords: 250, icon: 'book_2', colour: 'rose',
    summary: 'Build a believable moment of change with a character, tension and a payoff.',
    scenario: 'Write a story for your school magazine that begins with “The moment I opened the door, I knew something had changed.” Include an unexpected discovery and a decision your character has to make. Write 200–250 words.',
    read: ['Use the required opening line.', 'Include a discovery and make the decision matter to the character.', 'Keep the events easy to follow in the space available.'],
    plan: ['Choose what is behind the door and why it matters.', 'Decide between two believable choices for your character.', 'Map the sequence: opening → discovery → decision → consequence.'],
    idea: 'A pupil sees water dripping onto the art club’s paintings. They are late for assembly but know where the caretaker keeps the keys.',
    ask: 'Check whether the discovery leads to a meaningful choice. Ask two questions about the stakes without inventing events or an ending.',
    sample: 'Water was dripping onto the paper roof of our model. From the hall, I could hear the head prefect call my class.',
    why: 'The details show the problem and the competing pressure, giving the character a reason to choose quickly.',
    revise: ['I include the required opening and events.', 'The discovery creates a believable decision.', 'The ending shows a consequence of that decision.']
  },
  {
    id: 'report', title: 'Report', part: 3, words: '200–250 words', minWords: 200, maxWords: 250, icon: 'rubric', colour: 'sun',
    summary: 'Present clear findings and practical recommendations for a decision-maker.',
    scenario: 'The teacher in charge asks for a report on your school’s reading corner. Describe its current use, explain one problem and recommend two improvements. Write 200–250 words.',
    read: ['Write for a teacher who needs to decide what to change.', 'Cover current use, one problem and two recommendations.', 'Use a factual tone and support findings with your notes.'],
    plan: ['Write down what you observed and when.', 'Identify a problem the observations actually support.', 'Link two practical recommendations to the finding.'],
    idea: 'The corner is used during recess. Some books are hard to find because they are mixed together. Add shelf labels and a return basket.',
    ask: 'Check whether each recommendation follows from my findings. Flag any unsupported claim and suggest short section headings.',
    sample: 'Books from different genres are kept together. Labelled shelves and a return basket would make it easier to find books and keep them in order.',
    why: 'The recommendations are practical responses to the finding.',
    revise: ['I organise findings and recommendations clearly.', 'My claims come from the observations in my notes.', 'Both recommendations address the problem.']
  }
];
