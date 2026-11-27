/**
 * Mr. O's General Knowledge Hub - Teacher Mode
 * PIN-protected answer key: every question in each subject, in order,
 * with the correct answer marked, the hint, and the explanations.
 */

const TEACHER_PIN = "9377";
const TEACHER_SUBJECTS = [
    { key: 'geography', label: '🌍 Geography' },
    { key: 'civics',    label: '🏛️ Civics & Gov' },
    { key: 'math',      label: '➕ Math' },
    { key: 'ela',       label: '📚 Language Arts' },
    // 📝 Test Words (11/26)
    { key: 'twmath1',   label: '📝 Question Words' },
    { key: 'twmath2',   label: '📝 Numbers & Fractions' },
    { key: 'twmath3',   label: '📝 Shapes & Measuring' },
    { key: 'twread1',   label: '📝 Reading Questions' },
    { key: 'twread2',   label: '📝 Author & Story' },
    { key: 'twread3',   label: '📝 Writing & Research' }
];

let teacherSubject = 'geography';
const TEACHER_PICK_KEY = 'gk_teacher_pick';   // sessionStorage: the quiz last picked (share.js keeps it for a teacher/admin guest)
const TEACHER_BACK_KEY = 'gk_teacher_back';   // sessionStorage: '1' = out on a 👀 Take it trip from Teacher Mode (PIN given)

/* `pass`: coming back from 👀 Take it as a student (below) — no PIN this one time */
function openTeacherMode(opts) {
    const pass = !!(opts && opts.pass);
    if (!window.SHARE_TEACHER && !pass) {   // the teacher/admin guest link opens it with no PIN (below)
        const pin = prompt("Teacher PIN:");
        if (pin === null) return;
        if (pin !== TEACHER_PIN) { alert("Incorrect PIN."); return; }
    }
    let pick = '';
    try { pick = sessionStorage.getItem(TEACHER_PICK_KEY) || ''; } catch (e) {}
    if (TEACHER_SUBJECTS.some(s => s.key === pick)) teacherSubject = pick;   // the quiz they were on, in this tab

    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('name-screen').style.display = 'none';   // it opens from the sign-in screen (11/20)
    document.getElementById('teacher-screen').style.display = 'block';
    renderTeacherTabs();
    renderTeacherReview();
    window.scrollTo(0, 0);
}

function closeTeacherMode() {
    window.speechSynthesis.cancel();
    document.getElementById('teacher-screen').style.display = 'none';
    showFirstScreen();   // back where it was opened: the sign-in screen, or (signed in · a guest link) the subjects
    window.scrollTo(0, 0);
}

function renderTeacherTabs() {
    const tabs = document.getElementById('teacher-tabs');
    tabs.innerHTML = '';
    TEACHER_SUBJECTS.forEach(({ key, label }) => {
        const btn = document.createElement('button');
        btn.className = 'teacher-tab' + (key === teacherSubject ? ' active' : '');
        btn.textContent = `${label} (${(quizData[key] || []).length})`;
        btn.onclick = () => {
            teacherSubject = key;
            try { sessionStorage.setItem(TEACHER_PICK_KEY, key); } catch (e) {}
            renderTeacherTabs();
            renderTeacherReview();
        };
        tabs.appendChild(btn);
    });
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
}

function renderTeacherReview() {
    const showAll = document.getElementById('teacher-show-all').checked;
    const questions = [...(quizData[teacherSubject] || [])]
        .sort((a, b) => (a.questionNumber || 0) - (b.questionNumber || 0));

    const label = TEACHER_SUBJECTS.find(s => s.key === teacherSubject).label;
    document.getElementById('teacher-count').textContent =
        `${label} — ${questions.length} questions (students see them in a random order)`;
    // the button says which quiz it opens (buttons say where they go)
    document.getElementById('teacher-try').textContent = `👀 Take ${label.replace(/^\S+\s+/, '')} as a student`;

    const list = document.getElementById('teacher-questions');
    list.innerHTML = '';
    // On paper only, first thing: what this is (Marcos 11/4: "every print version should have a title")
    const head = el('div', 'key-print-head');
    head.appendChild(el('h1', null, `General Knowledge Hub Answer Key — ${label.replace(/^\S+\s+/, '')}`));
    head.appendChild(el('p', null, `Mr. O's 4th Grade · ${questions.length} questions · the right answer has a ✅ · students see them in a random order`));
    list.appendChild(head);

    questions.forEach((q, i) => {
        const card = el('div', 'teacher-card');
        card.appendChild(el('div', 'teacher-qnum', `Q${q.questionNumber != null ? q.questionNumber : i + 1}`));
        card.appendChild(el('p', 'teacher-question', q.question));
        if (q.image) {
            const pic = document.createElement('img');
            pic.className = 'teacher-pic';
            pic.src = q.image;
            pic.alt = q.imageAlt || '';
            card.appendChild(pic);
        }

        const opts = el('ul', 'teacher-options');
        q.answerOptions.forEach(opt => {
            const li = el('li', opt.isCorrect ? 'correct' : 'wrong');
            li.appendChild(el('span', 'teacher-mark', opt.isCorrect ? '✅' : '▫️'));
            li.appendChild(el('span', 'teacher-opt-text', opt.text));
            if (opt.isCorrect || showAll) li.appendChild(el('div', 'teacher-rationale', opt.rationale));
            opts.appendChild(li);
        });
        card.appendChild(opts);

        if (q.hint) card.appendChild(el('p', 'teacher-hint', `💡 Hint: ${q.hint}`));
        list.appendChild(card);
    });
}

/* THE TEACHER/ADMIN GUEST LINK (share.js v9, Marcos 11/16: "do it for GK hub"). It arrives on this page with share.js's
   two big buttons in place of the subjects: 🎒 Student guest shows the subjects (the quizzes the way a student takes
   them, as Guest), 🧑‍🏫 Teacher / admin guest opens Teacher Mode, the answer key, with no PIN; ← Back comes back to the
   two buttons. The cards' lines are this hub's own (SHARE_CARDS): its Teacher Mode is the answer key, nothing more.
   The student guest link (?share=mro) and the students' page are unchanged. Nothing is saved or sent (share.js). */
function studentParts() {
    return document.querySelectorAll('#welcome-screen .subject-buttons, #welcome-screen [onclick="toggleScores()"]');
}
function guestPickSubject() {
    const row = document.querySelector('.guest-choice');
    if (row) row.style.display = 'none';
    studentParts().forEach(el => { el.style.display = ''; });
}
(function teacherGuest() {
    if (!window.SHARE_TEACHER) return;
    studentParts().forEach(el => { el.style.display = 'none'; });
    const pinLink = document.querySelector('.btn-teacher-link');
    if (pinLink) pinLink.style.display = 'none';
    window.SHARE_OPEN_TEACHER = () => openTeacherMode();
    window.SHARE_CARDS = {
        student: [
            ['\u{1F513}', 'Every quiz open', 'No sign-in. All 10 quizzes, Test Words too.'],
            ['\u2714\uFE0F', 'The right answer and why', 'After each question, and the score at the end.'],
            ['\u{1F6E1}\uFE0F', 'Nothing is saved', 'No scores go to Mr. O.']
        ],
        teacher: [
            ['\u2705', 'Answer key', 'All 10 quizzes, every question: the right answer and why, and the hint. Printable.']
        ]
    };
})();

/* 👀 TAKE IT AS A STUDENT (Marcos 11/27, from Teacher Mode: "i should have a take it as a student mode") — Math Module
   4's 👀 Try it as a student: the guest view (share.js: nothing is saved or sent, its own storage) on ?teach=<quiz>,
   started at the first question the way a student starts it (shuffled, Ava, the hint, the why, the score), with a bar
   at the bottom: "← Teacher Mode" comes back to Teacher Mode on the same quiz. With the PIN, that way back skips the PIN
   ONCE — the pass is only for that trip, so a kid on the same Chromebook tab still needs the PIN afterwards. The
   teacher/admin guest link keeps its own code all the way (it never needs the PIN). */
function teacherTry() {
    try {
        sessionStorage.setItem(TEACHER_PICK_KEY, teacherSubject);
        sessionStorage.setItem(TEACHER_BACK_KEY, '1');
    } catch (e) {}
    window.speechSynthesis.cancel();
    location.href = `${location.pathname}${window.SHARE_LINK}&teach=${teacherSubject}`;
}
function backToTeacherMode() {
    window.speechSynthesis.cancel();
    location.href = `${location.pathname}${window.SHARE_TEACHER ? window.SHARE_LINK : ''}#teacher`;
}
/* The guest view a 👀 Take it link opens: that quiz at once, and the bar. Only in the guest view — a plain page with
   ?teach= is the students' page as always (no skipping the sign-in). After share.js draws its cover (DOMContentLoaded). */
(function teacherTrying() {
    const key = new URLSearchParams(location.search).get('teach') || '';
    if (!window.SHARE_MODE || !quizData[key] || !quizData[key].length) return;
    const go = () => {
        const bar = document.createElement('div');
        bar.id = 'teach-bar';
        bar.className = 'teach-bar';
        const what = document.createElement('span');
        what.textContent = '🧑‍🏫 Taking it as a student · nothing is saved';
        const back = document.createElement('button');
        back.type = 'button';
        back.id = 'teach-back';
        back.textContent = '← Teacher Mode';
        back.onclick = backToTeacherMode;
        bar.append(what, back);
        document.body.appendChild(bar);
        document.body.classList.add('teach-on');
        startQuiz(key);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
/* Back from the trip (…#teacher): Teacher Mode on the quiz they were on — no PIN with the trip's pass, or on the
   teacher/admin guest link; anyone else lands on the page as always. */
(function teacherComeBack() {
    if (location.hash !== '#teacher') return;
    history.replaceState(null, '', location.pathname + location.search);
    let pass = false;
    try {
        pass = sessionStorage.getItem(TEACHER_BACK_KEY) === '1';
        sessionStorage.removeItem(TEACHER_BACK_KEY);
    } catch (e) {}
    if (window.SHARE_TEACHER || pass) openTeacherMode({ pass: true });
})();
