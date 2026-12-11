/**
 * Mr. O's 4th Grade General Knowledge Hub - Logic Engine
 * Features: Shuffling, TTS Highlighting, Progress Saving, Grading,
 *           Student Sign-In (the first screen, 11/20) + saving to Mr. O's
 *           Google Sheet — see saving.js
 */

// A refresh opens at the top of the page (Marcos 12/10, a picture of a refreshed page cut off at the top: "when i
// refresh, why is it starting there … im referring to the spot on the page"; 12/11 "Yes, all 38"). Chrome otherwise
// puts a refreshed page back near where it was scrolled.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const quizData = {
    geography: typeof geographyData !== 'undefined' ? geographyData : [],
    civics: typeof civicsData !== 'undefined' ? civicsData : [],
    math: typeof mathData !== 'undefined' ? mathData : [],
    ela: typeof elaData !== 'undefined' ? elaData : [],
    // 📝 Test Words (11/26): words the Grade 4 tests use in their questions
    twmath1: typeof twmath1Data !== 'undefined' ? twmath1Data : [],
    twmath2: typeof twmath2Data !== 'undefined' ? twmath2Data : [],
    twmath3: typeof twmath3Data !== 'undefined' ? twmath3Data : [],
    twread1: typeof twread1Data !== 'undefined' ? twread1Data : [],
    twread2: typeof twread2Data !== 'undefined' ? twread2Data : [],
    twread3: typeof twread3Data !== 'undefined' ? twread3Data : []
};
// Each quiz's name in the score list and on the quiz banner (the 4 GK quizzes keep their own names below)
const TEST_WORDS = {
    twmath1: { name: "Question Words",      icon: "➕" },
    twmath2: { name: "Numbers & Fractions", icon: "➕" },
    twmath3: { name: "Shapes & Measuring",  icon: "➕" },
    twread1: { name: "Reading Questions",   icon: "📚" },
    twread2: { name: "Author & Story",      icon: "📚" },
    twread3: { name: "Writing & Research",  icon: "📚" }
};

let currentQuiz = [];
let currentSubjectName = "";
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionObj = null;
let selectedButton = null;
let studentName = "";

let assignNow = null;           // 📌 the assignment this quiz is for (assign.js), or null = a quiz they picked
let answered = false;           // the current question has been checked
let streak = 0;                 // right answers in a row (for the 🔥 badge)

// Each subject's banner icon and color theme (style.css: [data-subject])
const SUBJECT_ICONS = { geography: "🌍", civics: "🏛️", math: "➕", ela: "📚" };

function setQuizTheme(subjectKey) {
    document.getElementById('quiz-screen').dataset.subject = subjectKey || "";
    document.getElementById('quiz-icon').textContent = SUBJECT_ICONS[subjectKey] || (TEST_WORDS[subjectKey] || {}).icon || "⭐";
}

window.onload = function () {
    displayScores();
    checkForProgress();
};

// --- 1. Student Sign-In — the FIRST screen (11/20/2026) ---
// Marcos 11/20: "It showed as assigned on my dashboard but when they logged in nothing popped up" → "shouldn't they
// have to log in BEFORE they pick a subject". The hub used to open on the subjects and ask for a name after a pick,
// so the first screen could not show Mr. O's quiz, and the opening page's Resume (this Chromebook's unfinished quiz)
// signed a kid in from that old quiz and skipped the assignment (a kid finished an old 10/30 Math quiz on 11/20; it
// did not count). Now: sign in → Mr. O's quiz (the banner) in place of the subjects when one is open, otherwise the
// subjects; the resume box is only ever the signed-in kid's own unfinished quiz.

async function submitName() {
    if (GKAssign.busy()) return;               // still checking for work from Mr. O
    if (!attemptLogin()) return;
    await GKAssign.atSignIn();                 // ⏳ Checking for work from Mr. O… (10 s at most)
    showFirstScreen();                         // signed out meanwhile → the sign-in screen again
}

/* The sign-in screen (nobody signed in on this tab). */
function showSignIn() {
    ['welcome-screen', 'quiz-screen', 'result-screen', 'teacher-screen'].forEach(id => { document.getElementById(id).style.display = 'none'; });
    document.getElementById('name-screen').style.display = 'block';
    resetLoginForm();
    setTimeout(() => document.getElementById('name-select').focus(), 100);
}

/* Where the hub starts: the sign-in screen, or — signed in — the subjects (or Mr. O's quiz in their place). */
function showFirstScreen() {
    if (!studentName) { showSignIn(); return; }
    ['name-screen', 'quiz-screen', 'result-screen', 'teacher-screen'].forEach(id => { document.getElementById(id).style.display = 'none'; });
    document.getElementById('welcome-screen').style.display = 'block';
    checkForProgress();
    if (window.GKAssign) GKAssign.renderWelcome();   // 📌 an open quiz from Mr. O: its banner, not the subjects
}

/* This Chromebook's unfinished quiz (one is kept), if it is the signed-in kid's own; another kid's is never offered. */
function ownSavedTry() {
    try {
        const s = JSON.parse(localStorage.getItem('savedQuizProgress'));
        return s && studentName && s.studentName === studentName && sameQuizNow(s) ? s : null;
    } catch (e) { return null; }
}
/* A try saved before its quiz changed (11/26: Test Words moved questions out, new ones came in) is not offered:
   it would finish with the old questions and the old total. */
function sameQuizNow(s) {
    const key = typeof SUBJECT_KEYS !== 'undefined' ? SUBJECT_KEYS[s.subject] : null;
    return !!(key && quizData[key] && Array.isArray(s.quizArray) && s.quizArray.length === quizData[key].length);
}

// --- 2. Randomization ---

function shuffleArray(array) {
    let shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    shuffled.forEach(q => {
        q.answerOptions = [...q.answerOptions];
        for (let i = q.answerOptions.length - 1; i > 0; i--) {
            const k = Math.floor(Math.random() * (i + 1));
            [q.answerOptions[i], q.answerOptions[k]] = [q.answerOptions[k], q.answerOptions[i]];
        }
    });
    return shuffled;
}

// --- 3. Progress & Resume Logic ---

function checkForProgress() {
    const saved = ownSavedTry();               // their own only (11/20)
    const resumeSection = document.getElementById('resume-section');
    if (window.GKAssign && GKAssign.locked()) {   // 📌 a quiz from Mr. O: its banner stands in for this
        resumeSection.style.display = 'none';
    } else if (saved) {
        resumeSection.style.display = 'block';
        document.getElementById('resume-btn').innerText = `Resume ${saved.subject} Quiz (Q${saved.index + 1})`;
    } else {
        resumeSection.style.display = 'none';
    }
}

function saveProgress() {
    const progress = {
        subject: currentSubjectName,
        quizArray: currentQuiz,
        index: currentQuestionIndex,
        currentScore: score,
        studentName: studentName,
        gkSession: gkSession,
        assign: assignNow
    };
    localStorage.setItem('savedQuizProgress', JSON.stringify(progress));
}

function deleteProgress() {
    const pin = prompt("Teacher PIN required to delete progress and start fresh:");
    if (pin === "9377") {
        localStorage.removeItem('savedQuizProgress');
        checkForProgress();
        alert("Progress cleared.");
    } else if (pin !== null) {
        alert("Incorrect PIN.");
    }
}

function resumeQuiz() {
    const saved = ownSavedTry();               // never another kid's quiz, never signing in as them (11/20)
    if (!saved) return;

    currentSubjectName = saved.subject;
    currentQuiz = saved.quizArray;
    currentQuestionIndex = saved.index;
    score = saved.currentScore;
    assignNow = saved.assign || null;
    gkSession = saved.gkSession ? { ...saved.gkSession, activeSince: null } : null;
    if (!gkSession) gkBeginSession(SUBJECT_KEYS[currentSubjectName]);
    else gkResumeClock();

    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('quiz-screen').style.display = 'block';

    const titles = {
        "Geography": "Geography Quiz",
        "Civics": "Civics & Government Quiz",
        "Math": "Math Quiz",
        "Language Arts": "Language Arts Quiz"
    };
    Object.values(TEST_WORDS).forEach(t => { titles[t.name] = `Test Words: ${t.name}`; });
    document.getElementById('quiz-title').innerText = titles[currentSubjectName] || "Quiz";
    setQuizTheme(SUBJECT_KEYS[currentSubjectName]);
    streak = 0;

    loadQuestion();
}

function confirmStart(subject) {
    if (ownSavedTry()) {                       // their own unfinished quiz (another kid's left here never blocks them)
        const pin = prompt("You have an unfinished quiz! Teacher PIN required to start a new one:");
        if (pin === "9377") {
            localStorage.removeItem('savedQuizProgress');
            showNameScreen(subject);
        } else if (pin !== null) {
            alert("Incorrect PIN. Please resume your current quiz.");
        }
    } else {
        showNameScreen(subject);
    }
}

function showNameScreen(subject) {
    // Signed in (the sign-in comes first, 11/20) — the quiz; nobody signed in — the sign-in screen
    if (studentName) startQuiz(subject);
    else showSignIn();
}

// --- 4. Core Quiz Engine ---

function startQuiz(subject, assignment = null) {
    if (!quizData[subject] || quizData[subject].length === 0) {
        alert("Questions not found!");
        return;
    }

    assignNow = assignment;
    currentQuiz = shuffleArray(quizData[subject]);
    currentQuestionIndex = 0;
    score = 0;

    const titles = { geography: "Geography", civics: "Civics", math: "Math", ela: "Language Arts" };
    currentSubjectName = titles[subject] || TEST_WORDS[subject].name;
    gkBeginSession(subject);

    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('name-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'none';
    document.getElementById('quiz-screen').style.display = 'block';

    const displayTitles = {
        geography: "Geography Quiz",
        civics: "Civics & Government Quiz",
        math: "Math Quiz",
        ela: "Language Arts Quiz"
    };
    document.getElementById('quiz-title').innerText = displayTitles[subject] || `Test Words: ${TEST_WORDS[subject].name}`;
    setQuizTheme(subject);
    streak = 0;

    loadQuestion();
}

/* Put a 🔊 in front of a .say block (the question, the hint). */
function addSpeaker(sayEl, label) {
    const row = sayEl.parentElement;
    const old = row.querySelector(':scope > .spk-btn');
    if (old) old.remove();
    row.insertBefore(makeSpeaker(sayEl, label), sayEl);
}

function loadQuestion() {
    gkSpeech.stop();
    answered = false;
    const feedback = document.getElementById('feedback');
    feedback.innerHTML = "";
    feedback.className = 'feedback';
    feedback.style.display = 'none';
    document.getElementById('submit-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('next-btn').innerText =
        currentQuestionIndex === currentQuiz.length - 1 ? '🏁 See My Score' : 'Next Question ➜';
    setHintOpen(false);
    document.getElementById('show-hint-btn').style.display = '';

    selectedOptionObj = null;
    selectedButton = null;

    const q = currentQuiz[currentQuestionIndex];
    const total = currentQuiz.length;
    document.getElementById('quiz-progress').innerText = `Question ${currentQuestionIndex + 1} of ${total}`;
    document.getElementById('progress-fill').style.width = `${Math.round((currentQuestionIndex / total) * 100)}%`;
    showStreak();

    const questionEl = document.getElementById('question-text');
    fillWords(questionEl, q.question);
    addSpeaker(questionEl, 'Read the question to me');
    showQuestionPicture(q);

    fillWords(document.getElementById('hint-text'), q.hint);
    addSpeaker(document.getElementById('hint-text'), 'Read the hint to me');

    const container = document.getElementById('options-container');
    container.innerHTML = "";
    container.classList.remove('locked');
    const grid = q.answerOptions.every(o => o.text.length <= 60);
    container.classList.toggle('grid', grid);
    document.querySelector('.question-card').classList.toggle('compact-pic', !grid);

    q.answerOptions.forEach((option) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        if (option.isCorrect) btn.dataset.correct = '1';
        const words = document.createElement('span');
        words.className = 'say';
        fillWords(words, option.text);
        btn.appendChild(makeSpeaker(words, 'Read this answer to me'));
        btn.appendChild(words);
        btn.onclick = () => selectOption(option, btn);
        container.appendChild(btn);
    });
    gkMarkQuestion();   // 📍 Right Now (11/20): a row as each question comes up, with every answer so far (saving.js)
}

function selectOption(option, btn) {
    if (answered) return;   // choices stay tappable after checking, so their 🔊 still works
    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedOptionObj = option;
    selectedButton = btn;
    const check = document.getElementById('submit-btn');
    check.style.display = 'block';
    // Questions with long answers can push the button below a Chromebook screen.
    check.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function submitAnswer() {
    if (answered || !selectedOptionObj) return;
    answered = true;
    gkSpeech.stop();
    document.getElementById('submit-btn').style.display = 'none';
    document.getElementById('show-hint-btn').style.display = 'none';
    document.getElementById('options-container').classList.add('locked');
    document.querySelectorAll('.option-btn').forEach(btn => btn.setAttribute('aria-disabled', 'true'));

    const right = selectedOptionObj.isCorrect;
    gkRecordAnswer(right, currentQuiz[currentQuestionIndex], selectedOptionObj.text);
    if (right) {
        score++;
        streak++;
        selectedButton.classList.add('is-right');
        starBurst(selectedButton);
    } else {
        streak = 0;
        selectedButton.classList.add('is-wrong');
        document.querySelectorAll('.option-btn[data-correct]').forEach(btn => btn.classList.add('show-right'));
    }
    showFeedback(right, selectedOptionObj.rationale);
    showStreak();
    document.getElementById('progress-fill').style.width =
        `${Math.round(((currentQuestionIndex + 1) / currentQuiz.length) * 100)}%`;
    const next = document.getElementById('next-btn');
    next.style.display = 'block';
    // The explanation and Next sit under the choices; bring them on screen.
    next.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* A map or math picture beside the question (data: "image", "imageAlt").
   Tapping it opens it big; tapping again closes it. */
function showQuestionPicture(q) {
    const card = document.querySelector('.question-card');
    const old = card.querySelector('.q-pic');
    if (old) old.remove();
    card.classList.toggle('has-pic', !!q.image);
    if (!q.image) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'q-pic';
    btn.title = 'Make the picture bigger';
    btn.setAttribute('aria-label', `Make the picture bigger: ${q.imageAlt || 'picture'}`);
    const img = document.createElement('img');
    img.src = q.image;
    img.alt = q.imageAlt || '';
    const zoom = document.createElement('span');
    zoom.className = 'q-pic-zoom';
    zoom.setAttribute('aria-hidden', 'true');
    zoom.textContent = '🔍';
    btn.append(img, zoom);
    btn.onclick = () => openPicture(q.image, q.imageAlt);
    card.appendChild(btn);
}

function openPicture(src, alt) {
    const box = document.getElementById('pic-zoom');
    const img = document.getElementById('pic-zoom-img');
    img.src = src;
    img.alt = alt || '';
    box.hidden = false;
    document.getElementById('pic-zoom-close').focus();
}

function closePicture() {
    document.getElementById('pic-zoom').hidden = true;
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closePicture(); });

function showStreak() {
    const badge = document.getElementById('streak');
    if (streak >= 2) {
        badge.textContent = `🔥 ${streak} in a row!`;
        badge.style.display = '';
    } else {
        badge.style.display = 'none';
    }
}

/* A quick burst of stars from a right answer. Decoration only. */
function starBurst(btn) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const burst = document.createElement('span');
    burst.className = 'burst';
    burst.setAttribute('aria-hidden', 'true');
    ['⭐', '✨', '🌟', '⭐', '✨', '🌟'].forEach((s, i) => {
        const star = document.createElement('span');
        star.textContent = s;
        star.style.setProperty('--angle', `${i * 60}deg`);
        burst.appendChild(star);
    });
    btn.appendChild(burst);
    setTimeout(() => burst.remove(), 900);
}

function nextQuestion() {
    gkSpeech.stop();
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuiz.length) {
        saveProgress();
        loadQuestion();
    } else {
        deleteProgressSilently();
        showResults();
    }
}

// --- 5. Scoring & Results ---

function getLetterGrade(percentage) {
    if (percentage >= 97) return "A+";
    if (percentage >= 93) return "A";
    if (percentage >= 90) return "A-";
    if (percentage >= 87) return "B+";
    if (percentage >= 83) return "B";
    if (percentage >= 80) return "B-";
    if (percentage >= 77) return "C+";
    if (percentage >= 73) return "C";
    if (percentage >= 70) return "C-";
    if (percentage >= 67) return "D+";
    if (percentage >= 65) return "D";
    return "F";
}

function showResults() {
    document.getElementById('quiz-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';

    let percentage = Math.round((score / currentQuiz.length) * 100);
    let grade = getLetterGrade(percentage);

    // 1 to 5 stars from the score; the stars pop in one by one (style.css)
    const stars = Math.max(1, Math.min(5, Math.round(percentage / 20)));
    const starRow = document.getElementById('result-stars');
    starRow.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const s = document.createElement('span');
        s.textContent = '⭐';
        s.className = i < stars ? 'star on' : 'star';
        s.style.animationDelay = `${i * 0.15}s`;
        starRow.appendChild(s);
    }
    document.getElementById('result-title').innerText =
        percentage >= 80 ? '🎉 Great job!' : percentage >= 60 ? '👍 Nice work!' : '💪 Keep practicing!';
    document.getElementById('final-score').innerText = `You got ${score} out of ${currentQuiz.length} right.`;
    document.getElementById('final-grade').innerText = `${percentage}% · Grade: ${grade}`;

    saveScoreToHistory(percentage, grade);
    gkSubmit(true);
    GKAssign.afterQuiz(assignNow, percentage);   // 📌 marks a quiz from Mr. O done; the buttons under the score
    assignNow = null;
}

// --- 7. Local Score History ---

// Each student sees only their own scores (kept on this computer).
const HISTORY_PER_STUDENT = 20;

function saveScoreToHistory(percentage, grade) {
    const history = JSON.parse(localStorage.getItem('quizScores')) || [];
    const today = new Date().toLocaleDateString();
    const entry = { name: studentName, subject: currentSubjectName, score, total: currentQuiz.length, percentage, grade, date: today };
    const mine = [entry, ...history.filter(h => h.name === studentName)].slice(0, HISTORY_PER_STUDENT);
    const others = history.filter(h => h.name && h.name !== studentName);
    localStorage.setItem('quizScores', JSON.stringify([...mine, ...others]));
    displayScores();
}

function displayScores() {
    const history = JSON.parse(localStorage.getItem('quizScores')) || [];
    const list = document.getElementById('score-list');
    if (!studentName) {
        list.innerHTML = "<li>Pick a subject and sign in to see your scores.</li>";
        return;
    }
    const mine = history.filter(h => h.name === studentName);
    list.innerHTML = mine.length === 0 ? "<li>No scores yet — take a quiz!</li>" : "";
    mine.forEach(item => {
        const li = document.createElement('li');
        li.innerText = `${item.date} - ${item.subject}: ${item.score}/${item.total} (${item.percentage}% - ${item.grade})`;
        list.appendChild(li);
    });
}

function toggleScores() {
    const board = document.getElementById('score-history');
    board.style.display = board.style.display === 'none' ? 'block' : 'none';
}

function clearScores() {
    const pin = prompt("Teacher PIN to clear scoreboard:");
    if (pin === "9377") {
        localStorage.removeItem('quizScores');
        displayScores();
        alert("Scores cleared.");
    } else if (pin !== null) alert("Incorrect PIN.");
}

function goHome() {
    document.getElementById('score-history').style.display = 'none';
    showFirstScreen();          // the subjects (📌 Mr. O's quiz in their place while one is open) · nobody signed in: the sign-in
}

function deleteProgressSilently() {
    localStorage.removeItem('savedQuizProgress');
}

// --- 8. Accessibility & Hints ---

function setHintOpen(open) {
    document.getElementById('hint-container').style.display = open ? 'block' : 'none';
    const btn = document.getElementById('show-hint-btn');
    btn.innerText = open ? '💡 Hide the Hint' : '💡 Show a Hint';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

/* One button opens and closes the hint. Opening it also reads it out loud:
   the students who need a hint most are the ones who can't read it yet. */
function toggleHint() {
    const open = document.getElementById('hint-container').style.display === 'none';
    setHintOpen(open);
    const hint = document.getElementById('hint-text');
    if (open) {
        gkSpeech.say(hint, hint.parentElement.querySelector('.spk-btn'));
    } else if (hint.contains(document.querySelector('.w.hl')) || gkSpeech.btn === hint.parentElement.querySelector('.spk-btn')) {
        gkSpeech.stop();
    }
}

/* The box under the choices after "Check My Answer": a title (Correct! /
   Not quite.) and the explanation, with its own 🔊. The title is spoken
   first but is not one of the lit-up words. */
function showFeedback(right, rationale) {
    const box = document.getElementById('feedback');
    box.className = 'feedback ' + (right ? 'feedback-right' : 'feedback-wrong');
    box.innerHTML = '';
    const title = document.createElement('p');
    title.className = 'feedback-title';
    title.textContent = right ? '✅ Correct!' : '❌ Not quite.';
    const row = document.createElement('p');
    row.className = 'speak-row';
    const words = document.createElement('span');
    words.className = 'say';
    words.dataset.lead = right ? 'Correct!' : 'Not quite.';
    fillWords(words, String(rationale || '').replace(/^Explanation:\s*/, ''));
    row.appendChild(makeSpeaker(words, 'Read this to me'));
    row.appendChild(words);
    box.appendChild(title);
    box.appendChild(row);
    box.style.display = 'block';
}