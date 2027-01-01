/* =========================================================
   Intro aux Probabilités — Application Controller
   ========================================================= */

(function () {
  'use strict';

  const STORAGE_KEY = 'proba_l2_nantes_2027_v1';

  const DEFAULT_STATE = {
    theme: 'light',
    activeView: 'home',
    activeChapterId: 'chap1a',
    readChapters: {},      // { [id]: true }
    flashcardStatus: {},   // { [id]: 'mastered' | 'review' }
    exerciseDone: {},      // { [id]: true }
    sprintDone: {},        // { [id]: true }
    examGrades: {}         // { [questionId]: 0 | 0.5 | 1 }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  let state = loadState();

  // Ephemeral UI state
  let fcFilter = 'all';
  let fcOrder = window.FLASHCARDS_DATA.map((_, i) => i);
  let fcIndex = 0;
  let fcRevealed = false;
  let fcMode = 'cards'; // 'cards' | 'quiz'
  let quizState = null;

  let exoFilter = 'all';
  let exoOpen = {}; // { [id]: { hint: bool, sol: bool } }

  // All TD page state
  let allTdSheet = 'all';    // 'all' | 'TD1' | 'TD2'
  let allTdStatus = 'all';   // 'all' | 'priority' | 'bonus' | 'out'
  let allTdSearch = '';
  let allTdExpandAll = false;

  // Mock Exam state
  let mockCourseIds = [1, 3, 6, 12, 15]; // Initial 5 official questions drawn from the 15
  let mockRevealAll = false;
  let mockChecks = {}; // { [qid]: { val, ok, msg } }
  let timerSeconds = 90 * 60;
  let timerRunning = false;
  let timerInterval = null;

  const SPRINT_BLOCKS = [
    { id: 'b1', time: '1h00', title: 'Les 15 questions de cours officielles', desc: 'Parcours les 15 flashcards jusqu’à tout maîtriser : c’est 4 points garantis le 7 janvier.', targetView: 'flashcards' },
    { id: 'b2', time: '1h30', title: 'Chapitre 1A : Univers, événements & ensembles', desc: 'Lis la fiche visuelle 1A puis fais les exos TD1 : 1, 4 et 5 (sans regarder la correction).', targetView: 'courses', chapter: 'chap1a' },
    { id: 'b3', time: '2h00', title: 'Chapitre 1B : Dénombrement (Poids fort !)', desc: String.raw`Maîtrise l’arbre de décision ($n^k$, $A_n^k$, $\binom{n}{k}$) puis fais TD1 : 7, 10 et 11.`, targetView: 'courses', chapter: 'chap1b' },
    { id: 'b4', time: '1h30', title: 'Chapitre 2 : Probabilités finies & Poincaré', desc: 'Réflexe « au moins un » et découpage disjoint, puis TD1 : 14, 16 et 17.', targetView: 'courses', chapter: 'chap2' },
    { id: 'b5', time: '2h00', title: 'Chapitre 3 : Conditionnement, Bayes & Indépendance', desc: 'Arbres pondérés, piège incompatible ≠ indépendant, puis TD2 : 2, 3, 4, 7 et 9.', targetView: 'courses', chapter: 'chap3' },
    { id: 'b6', time: '2h00', title: 'Chapitres 4–6 + Test blanc 1h30 chronométré', desc: '5 lois usuelles, tableaux conjoints, espérance, TD2 : 13 & 16, puis simule l’examen réel.', targetView: 'mock-exam' }
  ];

  const mainEl = document.getElementById('main-content');
  const sidebarEl = document.getElementById('sidebar');
  const overlayEl = document.getElementById('sidebar-overlay');
  const menuToggleBtn = document.getElementById('menu-toggle');

  /* ---------------- KaTeX Helper ---------------- */
  function renderMath(root) {
    if (!root) return;
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(root, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        strict: 'ignore'
      });
    } else {
      // KaTeX script still loading (defer)
      setTimeout(() => renderMath(root), 120);
    }
  }

  /* ---------------- Theme ---------------- */
  function sunIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 7.34l1.41-1.41"/></svg>';
  }
  function moonIcon() {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = state.theme === 'dark' ? sunIcon() : moonIcon();
    const b1 = document.getElementById('theme-toggle');
    const b2 = document.getElementById('theme-toggle-mobile');
    if (b1) b1.innerHTML = icon;
    if (b2) b2.innerHTML = icon;
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  }

  /* ---------------- Progress ---------------- */
  function getStats() {
    const coursesTotal = window.COURSES_DATA.length;
    const coursesDone = window.COURSES_DATA.filter(c => state.readChapters[c.id]).length;
    const fcTotal = window.FLASHCARDS_DATA.length;
    const fcDone = window.FLASHCARDS_DATA.filter(f => state.flashcardStatus[f.id] === 'mastered').length;
    const exoTotal = window.EXERCISES_DATA.length;
    const exoDone = window.EXERCISES_DATA.filter(e => state.exerciseDone[e.id]).length;
    const allTdTotal = (window.ALL_TD_DATA || []).length;
    const allTdDone = (window.ALL_TD_DATA || []).filter(e => state.exerciseDone[e.id]).length;
    const total = coursesTotal + fcTotal + exoTotal;
    const done = coursesDone + fcDone + exoDone;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { coursesDone, coursesTotal, fcDone, fcTotal, exoDone, exoTotal, allTdDone, allTdTotal, done, total, pct };
  }

  function updateSidebarProgress() {
    const s = getStats();
    document.getElementById('nav-count-courses').textContent = `${s.coursesDone}/${s.coursesTotal}`;
    document.getElementById('nav-count-flashcards').textContent = `${s.fcDone}/${s.fcTotal}`;
    document.getElementById('nav-count-exercises').textContent = `${s.exoDone}/${s.exoTotal}`;
    const allTdBadge = document.getElementById('nav-count-alltd');
    if (allTdBadge) allTdBadge.textContent = `${s.allTdDone}/${s.allTdTotal}`;
    document.getElementById('global-progress-pct').textContent = `${s.pct}%`;
    document.getElementById('global-progress-bar').style.width = `${s.pct}%`;
    document.getElementById('global-progress-detail').textContent = `${s.done} / ${s.total} éléments validés`;
    const examBadge = document.querySelector('.nav-badge-new');
    if (examBadge) {
      const sc = computeMockScore();
      examBadge.textContent = sc > 0 ? `${sc.toFixed(1).replace(/\.0$/, '')}/20` : '/20';
    }
  }

  /* ---------------- Navigation ---------------- */
  function closeDrawer() {
    sidebarEl.classList.remove('open');
    overlayEl.classList.remove('open');
    menuToggleBtn.setAttribute('aria-expanded', 'false');
  }

  function navigate(view, opts = {}) {
    state.activeView = view;
    if (opts.chapter) state.activeChapterId = opts.chapter;
    saveState();

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    closeDrawer();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCurrentView() {
    updateSidebarProgress();
    switch (state.activeView) {
      case 'home': renderHome(); break;
      case 'courses': renderCourses(); break;
      case 'flashcards': renderFlashcards(); break;
      case 'exercises': renderExercises(); break;
      case 'all-td': renderAllTd(); break;
      case 'mock-exam': renderMockExam(); break;
      default: renderHome();
    }
    renderMath(mainEl);
  }

  /* =========================================================
     VIEW 1: HOME & STRATÉGIE 10H
     ========================================================= */
  function renderHome() {
    const s = getStats();
    const sprintCount = SPRINT_BLOCKS.filter(b => state.sprintDone[b.id]).length;

    mainEl.innerHTML = `
      <header class="view-header">
        <div class="eyebrow">🎯 Sprint 10h · Nantes Université · L2 Info</div>
        <h1>Introduction aux probabilités — Tout le programme en un seul endroit</h1>
        <p class="view-lead">
          Condensé directement à partir de tes <strong>cours 2026–2027 (Gabriel Rivière)</strong>, des notes de la séance de révision du 08/12, des feuilles de TD1 &amp; TD2, du <strong>Programme de révision officiel</strong> et des infos de ton webmail étudiant.
        </p>
      </header>

      <div class="stats-strip">
        <div class="stat-tile" data-goto="courses">
          <div class="stat-num">${s.coursesDone}/${s.coursesTotal}</div>
          <div class="stat-label">Fiches visuelles lues</div>
        </div>
        <div class="stat-tile" data-goto="flashcards">
          <div class="stat-num">${s.fcDone}/${s.fcTotal}</div>
          <div class="stat-label">Questions de cours</div>
        </div>
        <div class="stat-tile" data-goto="exercises">
          <div class="stat-num">${s.exoDone}/${s.exoTotal}</div>
          <div class="stat-label">Exos types maîtrisés</div>
        </div>
        <div class="stat-tile" data-goto="mock-exam">
          <div class="stat-num">${computeMockScore().toFixed(1).replace(/\.0$/, '')}/20</div>
          <div class="stat-label">Dernier test blanc</div>
        </div>
      </div>

      <section class="exam-alert">
        <div class="exam-alert-top">
          <h2>📢 Aménagements blocus &amp; format officiel (MADOC + Webmail)</h2>
          <span class="badge badge-s">Mis à jour déc. 2026</span>
        </div>
        <div class="exam-alert-grid">
          <div class="alert-pill">
            <div class="alert-pill-title">Date &amp; Coefficient</div>
            <div class="alert-pill-val">Examen unique le <strong>7 janvier 2027 (1h30)</strong> = <strong>100 % de la note</strong>. Les CC sont annulés (rattrapage possible en juin).</div>
          </div>
          <div class="alert-pill">
            <div class="alert-pill-title">Structure du sujet</div>
            <div class="alert-pill-val"><strong>5 parties équilibrées (~4 pts chacune)</strong> : questions de cours + 2 exos Présentiel (Ch. 1) + 2 exos Distanciel (Ch. 2–6).</div>
          </div>
          <div class="alert-pill">
            <div class="alert-pill-title">Consigne de l’équipe</div>
            <div class="alert-pill-val">Sujet conçu et corrigé avec <strong>bienveillance</strong>. Priorité absolue aux 15 résultats et aux 16 exos types listés ici.</div>
          </div>
        </div>
        <div class="logistics-box">
          <strong>⚠️ Infos pratiques trouvées dans ton webmail (UFR Sciences) :</strong>
          <ul>
            <li><strong>Salles modifiées (mail du 21/12)</strong> : vérifie ta salle exacte sur <code>MADOC → SPE:XLICS2SC → Contrôle des connaissances → Evaluations → Examens → Semestre 1 → Répartition dans les salles</code> (aucun affichage papier).</li>
            <li><strong>Stadium Pierre Quinon</strong> : arriver <strong>30 à 45 min en avance</strong> avec carte étudiante (20 min minimum dans les autres salles). <strong>Aucun bagage</strong> autorisé ; téléphone éteint rangé dans le sac.</li>
            <li><strong>Calculatrice &amp; fiche</strong> : aucune autorisation spécifique à <code>XLG3MU050</code> n’a été annoncée dans les mails/forums → <strong>prépare-toi à composer sans calculatrice ni antisèche</strong> (laisse les fractions/factorielles exactes quand c’est propre).</li>
          </ul>
        </div>
      </section>

      <h2 class="section-title">⚖️ Matrice de rentabilité pour tes 10 heures</h2>
      <div class="grid-3">
        <div class="prio-card prio-s">
          <span class="badge badge-s">Priorité S · ~12 à 14 pts</span>
          <h3>À maîtriser les yeux fermés</h3>
          <ul>
            <li>Les <strong>15 questions de cours</strong> officielles (4 pts quasi offerts).</li>
            <li><strong>Univers, ensembles &amp; dénombrement</strong> (Ch. 1 = 2 exos complets = <strong>8 pts !</strong>).</li>
            <li><strong>Probabilités finies</strong> : Poincaré, complémentaire, tirages urne/cartes.</li>
            <li><strong>Conditionnement &amp; Bayes</strong> : arbres pondérés, probabilités totales.</li>
          </ul>
        </div>
        <div class="prio-card prio-a">
          <span class="badge badge-a">Priorité A · ~6 à 8 pts</span>
          <h3>Important à sécuriser</h3>
          <ul>
            <li><strong>Indépendance</strong> d’événements (2 à 2 vs mutuelle, incompatibles ≠ indépendants).</li>
            <li>Les <strong>5 lois usuelles</strong> + espérances ($\\mathcal{U}, \\mathcal{B}(p), \\mathcal{B}(n,p), \\mathcal{G}(p), \\mathcal{P}(\\lambda)$).</li>
            <li><strong>Tableaux de loi conjointe</strong> : lois marginales &amp; test d’indépendance de $(X, Y)$.</li>
            <li><strong>Linéarité de l’espérance</strong> : $\\mathbb{E}(aX+bY) = a\\mathbb{E}(X)+b\\mathbb{E}(Y)$.</li>
          </ul>
        </div>
        <div class="prio-card prio-out">
          <span class="badge badge-muted">Hors sujet · 0 pt en janv.</span>
          <h3>Ne perds pas de temps dessus</h3>
          <ul>
            <li>Variance &amp; écart-type (mentionnés fin Ch. 6 mais non demandés dans la fiche officielle).</li>
            <li>Covariance, Bienaymé-Tchebychev, Loi des grands nombres (fin TD2).</li>
            <li>Lois continues, loi normale, TCL.</li>
            <li>Algorithmes Monte-Carlo / Las Vegas (syllabus théorique non traité cette année).</li>
          </ul>
        </div>
      </div>

      <h2 class="section-title">⏱️ Parcours guidé 10h <span class="badge badge-ok">${sprintCount}/${SPRINT_BLOCKS.length} blocs cochés</span></h2>
      <div class="sprint-list">
        ${SPRINT_BLOCKS.map(b => {
          const done = !!state.sprintDone[b.id];
          return `
            <div class="sprint-item ${done ? 'done' : ''}">
              <input type="checkbox" class="sprint-check" data-sprint="${b.id}" ${done ? 'checked' : ''} aria-label="Marquer le bloc ${b.title} comme fait" />
              <div class="sprint-time">${b.time}</div>
              <div class="sprint-body">
                <div class="sprint-title">${b.title}</div>
                <div class="sprint-desc">${b.desc}</div>
              </div>
              <button class="btn btn-sm ${done ? '' : 'btn-primary'}" data-goto="${b.targetView}" ${b.chapter ? `data-chapter="${b.chapter}"` : ''}>Ouvrir →</button>
            </div>
          `;
        }).join('')}
      </div>

      <div class="all-td-banner">
        <p><strong>Tu veux aussi t’entraîner sur les autres exercices ?</strong> Retrouve l’intégralité des feuilles TD1 (21 exos) et TD2 (30 exos) regroupés et corrigés.</p>
        <button class="btn btn-primary btn-sm" id="goto-all-td-btn">📂 Voir les 51 exos de TD →</button>
      </div>
    `;

    document.getElementById('goto-all-td-btn')?.addEventListener('click', () => navigate('all-td'));

    mainEl.querySelectorAll('[data-goto]').forEach(el => {
      el.addEventListener('click', () => navigate(el.dataset.goto, { chapter: el.dataset.chapter }));
    });
    mainEl.querySelectorAll('[data-sprint]').forEach(chk => {
      chk.addEventListener('change', () => {
        state.sprintDone[chk.dataset.sprint] = chk.checked;
        saveState();
        renderHome();
        renderMath(mainEl);
      });
    });
  }

  /* =========================================================
     VIEW 2: FICHES DE COURS VISUELLES
     ========================================================= */
  function renderCourses() {
    const chapters = window.COURSES_DATA;
    const idx = Math.max(0, chapters.findIndex(c => c.id === state.activeChapterId));
    const ch = chapters[idx];
    const isRead = !!state.readChapters[ch.id];
    const prev = idx > 0 ? chapters[idx - 1] : null;
    const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    mainEl.innerHTML = `
      <header class="view-header">
        <div class="eyebrow">📚 Cours 2026–2027 condensé &amp; illustré</div>
        <h1>Fiches de cours visuelles</h1>
        <p class="view-lead">Tout le programme officiel de janvier 2027 expliqué avec des schémas, des tableaux de traduction, des méthodologies étape par étape et les pièges à éviter.</p>
      </header>

      <div class="chapter-tabs" role="tablist">
        ${chapters.map(c => {
          const active = c.id === ch.id;
          const read = !!state.readChapters[c.id];
          return `
            <button class="chapter-tab ${active ? 'active' : ''} ${read ? 'read' : ''}" data-chapter-tab="${c.id}" role="tab" aria-selected="${active}">
              <span>${read ? '✓' : '○'}</span>
              <span>${c.shortTitle}</span>
            </button>
          `;
        }).join('')}
      </div>

      <article class="course-article">
        <div class="course-header">
          <div>
            <div class="course-meta">
              <span class="badge ${ch.priority === 'S' ? 'badge-s' : 'badge-a'}">${ch.priorityLabel}</span>
              <span class="badge badge-indigo">${ch.mode}</span>
              <span class="badge badge-muted">⏱ ${ch.duration}</span>
            </div>
            <h2>${ch.title}</h2>
            <p class="course-subtitle">${ch.subtitle}</p>
          </div>
          <button id="toggle-chapter-read" class="btn ${isRead ? 'btn-emerald' : 'btn-primary'}" type="button">
            ${isRead ? '✓ Fiche maîtrisée' : 'Marquer comme lue'}
          </button>
        </div>

        <div class="course-body">
          ${ch.html}
        </div>

        <div class="course-footer-nav">
          <div>
            ${prev ? `<button class="btn" data-nav-ch="${prev.id}">← ${prev.shortTitle}</button>` : ''}
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            ${ch.relatedExoFilter ? `<button class="btn btn-amber" data-jump-exo="${ch.relatedExoFilter}">🧩 Pratiquer les exos liés</button>` : ''}
            ${next ? `<button class="btn btn-primary" data-nav-ch="${next.id}">${next.shortTitle} →</button>` : `<button class="btn btn-primary" data-jump-view="flashcards">⚡ Passer aux 15 questions de cours →</button>`}
          </div>
        </div>
      </article>
    `;

    mainEl.querySelectorAll('[data-chapter-tab], [data-nav-ch]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeChapterId = btn.dataset.chapterTab || btn.dataset.navCh;
        saveState();
        renderCourses();
        renderMath(mainEl);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    document.getElementById('toggle-chapter-read').addEventListener('click', () => {
      state.readChapters[ch.id] = !state.readChapters[ch.id];
      saveState();
      updateSidebarProgress();
      renderCourses();
      renderMath(mainEl);
    });

    mainEl.querySelectorAll('[data-jump-exo]').forEach(btn => {
      btn.addEventListener('click', () => {
        exoFilter = btn.dataset.jumpExo;
        navigate('exercises');
      });
    });

    mainEl.querySelectorAll('[data-jump-view]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.jumpView));
    });
  }

  /* =========================================================
     VIEW 3: 15 QUESTIONS DE COURS OFFICIELLES
     ========================================================= */
  function getFilteredCardIndices() {
    return fcOrder.filter(idx => {
      const card = window.FLASHCARDS_DATA[idx];
      const st = state.flashcardStatus[card.id];
      if (fcFilter === 'mastered') return st === 'mastered';
      if (fcFilter === 'review') return st !== 'mastered';
      return true;
    });
  }

  function startExpressQuiz() {
    const indices = [...Array(window.FLASHCARDS_DATA.length).keys()]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);
    quizState = { indices, step: 0, score: 0, chosen: null };
    fcMode = 'quiz';
    renderFlashcards();
    renderMath(mainEl);
  }

  function renderFlashcards() {
    const cards = window.FLASHCARDS_DATA;
    const masteredCount = cards.filter(c => state.flashcardStatus[c.id] === 'mastered').length;

    const headerHtml = `
      <header class="view-header">
        <div class="eyebrow">⚡ 1/5 de la note finale · Liste officielle MADOC</div>
        <h1>Les 15 questions de cours à savoir par cœur</h1>
        <p class="view-lead">Toutes les formules et définitions exactement listées dans le <em>Programme de révision</em> du 7 janvier 2027. Clique sur une carte pour révéler la réponse.</p>
      </header>

      <div class="toolbar">
        <div class="filter-pills">
          <button class="pill ${fcMode === 'cards' && fcFilter === 'all' ? 'active' : ''}" data-fc-filter="all">Toutes (${cards.length})</button>
          <button class="pill ${fcMode === 'cards' && fcFilter === 'review' ? 'active' : ''}" data-fc-filter="review">À revoir (${cards.length - masteredCount})</button>
          <button class="pill ${fcMode === 'cards' && fcFilter === 'mastered' ? 'active' : ''}" data-fc-filter="mastered">Maîtrisées (${masteredCount})</button>
        </div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn btn-sm" id="fc-shuffle-btn">🔀 Mélanger</button>
          <button class="btn btn-sm ${fcMode === 'quiz' ? 'btn-primary' : 'btn-emerald'}" id="fc-quiz-btn">
            ${fcMode === 'quiz' ? '↻ Nouveau Quiz (5 Q)' : '🎮 Quiz Express (5 Q)'}
          </button>
        </div>
      </div>
    `;

    let bodyHtml = '';

    if (fcMode === 'quiz' && quizState) {
      if (quizState.step >= quizState.indices.length) {
        const score = quizState.score;
        bodyHtml = `
          <div class="quiz-card" style="text-align:center;">
            <div class="eyebrow">Résultat du Quiz Express</div>
            <h2 style="font-size:2.2rem; margin:0.5rem 0;">${score} / ${quizState.indices.length}</h2>
            <p style="color:var(--text-secondary);">
              ${score === 5 ? 'Impeccable ! Tu es prêt sur ces 5 questions de cours 🎉' : score >= 3 ? 'Bon début ! Revois les formules manquées avec les flashcards.' : 'Concentre-toi encore un peu sur les flashcards : ce sont des points faciles le jour J !'}
            </p>
            <div style="display:flex; gap:0.7rem; justify-content:center; margin-top:1.4rem; flex-wrap:wrap;">
              <button class="btn btn-primary" id="quiz-restart">↻ Rejouer (5 nouvelles questions)</button>
              <button class="btn" id="quiz-back">← Retour aux flashcards</button>
            </div>
          </div>
        `;
      } else {
        const card = cards[quizState.indices[quizState.step]];
        const chosen = quizState.chosen;
        bodyHtml = `
          <div class="quiz-card">
            <div class="fc-top">
              <span class="badge badge-indigo">${card.category}</span>
              <span class="fc-num">Question ${quizState.step + 1} / ${quizState.indices.length} · Score : ${quizState.score}</span>
            </div>
            <div class="fc-question">${card.question}</div>
            <div class="quiz-options">
              ${card.quizOptions.map((opt, i) => {
                let cls = 'quiz-opt';
                if (chosen !== null) {
                  if (i === card.quizAnswerIndex) cls += ' correct';
                  else if (i === chosen) cls += ' wrong';
                }
                return `<button class="${cls}" data-quiz-opt="${i}" ${chosen !== null ? 'disabled' : ''}>${opt}</button>`;
              }).join('')}
            </div>
            ${chosen !== null ? `
              <div class="callout ${chosen === card.quizAnswerIndex ? 'method' : 'trap'}" style="margin-top:1.2rem;">
                <div class="callout-title">${chosen === card.quizAnswerIndex ? '✓ Exact !' : '✗ Pas tout à fait — Réponse attendue :'}</div>
                <p>${card.answer}</p>
                <p style="font-size:0.86rem; margin-top:0.4rem;"><strong>Astuce / Piège :</strong> ${card.trap}</p>
              </div>
              <div style="display:flex; justify-content:flex-end; margin-top:1rem;">
                <button class="btn btn-primary" id="quiz-next">${quizState.step + 1 < quizState.indices.length ? 'Question suivante →' : 'Voir mon score →'}</button>
              </div>
            ` : ''}
          </div>
        `;
      }
    } else {
      const visible = getFilteredCardIndices();
      if (!visible.length) {
        bodyHtml = `
          <div class="card" style="text-align:center; padding:2.5rem;">
            <p style="font-size:1.1rem; margin:0 0 1rem;">Aucune carte dans ce filtre${fcFilter === 'review' ? ' — tu as tout maîtrisé ! 🏆' : '.'}</p>
            <button class="btn btn-primary" data-fc-filter="all">Voir les 15 questions</button>
          </div>
        `;
      } else {
        if (fcIndex >= visible.length) fcIndex = 0;
        const card = cards[visible[fcIndex]];
        const st = state.flashcardStatus[card.id];
        bodyHtml = `
          <div class="flashcard-stage">
            <div class="flashcard-meta">
              <span>Carte ${fcIndex + 1} / ${visible.length} (officielle n°${card.num})</span>
              <span>${st === 'mastered' ? '✅ Maîtrisée' : st === 'review' ? '↻ À revoir' : 'Non évaluée'}</span>
            </div>

            <div class="flashcard ${fcRevealed ? 'revealed' : ''}" id="active-flashcard" role="button" tabindex="0" aria-label="Afficher la réponse">
              <div class="fc-top">
                <span class="badge badge-indigo">${card.category}</span>
                <span class="fc-num">#${card.num} / 15</span>
              </div>
              <div class="fc-question">${card.question}</div>
              ${fcRevealed ? `
                <div class="fc-answer-panel">
                  <div class="fc-answer-main">${card.answer}</div>
                  <div class="fc-extra">
                    <div class="fc-extra-box">
                      <strong>Exemple rapide</strong>
                      <div>${card.example}</div>
                    </div>
                    <div class="fc-extra-box trap">
                      <strong>Conditions &amp; piège</strong>
                      <div>${card.trap}</div>
                    </div>
                  </div>
                </div>
              ` : `
                <div class="fc-tap-hint">👆 Clique n’importe où sur la carte pour révéler la formule</div>
              `}
            </div>

            <div class="fc-controls">
              <div style="display:flex; gap:0.5rem;">
                <button class="btn btn-sm" id="fc-prev">← Précédente</button>
                <button class="btn btn-sm" id="fc-next">Suivante →</button>
              </div>
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <button class="btn btn-sm btn-amber" id="fc-mark-review">↻ À revoir</button>
                <button class="btn btn-sm btn-emerald" id="fc-mark-mastered">✓ Maîtrisée</button>
              </div>
            </div>
          </div>

          <h3 class="section-title" style="margin-top:2.4rem;">📋 Accès rapide aux 15 questions officielles</h3>
          <div class="fc-grid-mini">
            ${cards.map((c, idx) => {
              const cst = state.flashcardStatus[c.id];
              const isActive = c.id === card.id;
              return `
                <button class="fc-mini ${isActive ? 'active' : ''} ${cst === 'mastered' ? 'mastered' : cst === 'review' ? 'review' : ''}" data-fc-jump="${idx}">
                  <span class="fc-dot"></span>
                  <span><strong>#${c.num}</strong> · ${c.shortLabel}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }
    }

    mainEl.innerHTML = headerHtml + bodyHtml;

    // Bindings
    mainEl.querySelectorAll('[data-fc-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        fcMode = 'cards';
        fcFilter = btn.dataset.fcFilter;
        fcIndex = 0;
        fcRevealed = false;
        renderFlashcards();
        renderMath(mainEl);
      });
    });

    document.getElementById('fc-shuffle-btn')?.addEventListener('click', () => {
      fcMode = 'cards';
      fcOrder = [...fcOrder].sort(() => Math.random() - 0.5);
      fcIndex = 0;
      fcRevealed = false;
      renderFlashcards();
      renderMath(mainEl);
    });

    document.getElementById('fc-quiz-btn')?.addEventListener('click', startExpressQuiz);
    document.getElementById('quiz-restart')?.addEventListener('click', startExpressQuiz);
    document.getElementById('quiz-back')?.addEventListener('click', () => {
      fcMode = 'cards';
      renderFlashcards();
      renderMath(mainEl);
    });

    mainEl.querySelectorAll('[data-quiz-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.quizOpt);
        const card = window.FLASHCARDS_DATA[quizState.indices[quizState.step]];
        quizState.chosen = chosen;
        if (chosen === card.quizAnswerIndex) {
          quizState.score++;
          state.flashcardStatus[card.id] = 'mastered';
        } else {
          state.flashcardStatus[card.id] = 'review';
        }
        saveState();
        updateSidebarProgress();
        renderFlashcards();
        renderMath(mainEl);
      });
    });

    document.getElementById('quiz-next')?.addEventListener('click', () => {
      quizState.step++;
      quizState.chosen = null;
      renderFlashcards();
      renderMath(mainEl);
    });

    const cardEl = document.getElementById('active-flashcard');
    if (cardEl) {
      const flip = () => {
        fcRevealed = !fcRevealed;
        renderFlashcards();
        renderMath(mainEl);
      };
      cardEl.addEventListener('click', flip);
      cardEl.addEventListener('keydown', e => {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
      });
    }

    const visible = getFilteredCardIndices();
    document.getElementById('fc-prev')?.addEventListener('click', () => {
      fcIndex = (fcIndex - 1 + visible.length) % visible.length;
      fcRevealed = false;
      renderFlashcards();
      renderMath(mainEl);
    });
    document.getElementById('fc-next')?.addEventListener('click', () => {
      fcIndex = (fcIndex + 1) % visible.length;
      fcRevealed = false;
      renderFlashcards();
      renderMath(mainEl);
    });
    document.getElementById('fc-mark-mastered')?.addEventListener('click', () => {
      const card = cards[visible[fcIndex]];
      state.flashcardStatus[card.id] = 'mastered';
      saveState();
      updateSidebarProgress();
      fcIndex = (fcIndex + 1) % Math.max(1, getFilteredCardIndices().length);
      fcRevealed = false;
      renderFlashcards();
      renderMath(mainEl);
    });
    document.getElementById('fc-mark-review')?.addEventListener('click', () => {
      const card = cards[visible[fcIndex]];
      state.flashcardStatus[card.id] = 'review';
      saveState();
      updateSidebarProgress();
      fcIndex = (fcIndex + 1) % Math.max(1, visible.length);
      fcRevealed = false;
      renderFlashcards();
      renderMath(mainEl);
    });

    mainEl.querySelectorAll('[data-fc-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetIdx = Number(btn.dataset.fcJump);
        fcFilter = 'all';
        fcOrder = window.FLASHCARDS_DATA.map((_, i) => i);
        fcIndex = targetIdx;
        fcRevealed = false;
        renderFlashcards();
        renderMath(mainEl);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* =========================================================
     VIEW 4: 16 EXERCICES TYPES OFFICIELS
     ========================================================= */
  const EXO_CATEGORIES = [
    { id: 'all', label: 'Tous (16)' },
    { id: 'univers', label: 'Univers & Ensembles' },
    { id: 'denombrement', label: 'Dénombrement' },
    { id: 'probas', label: 'Probas finies' },
    { id: 'cond', label: 'Conditionnement & Bayes' },
    { id: 'indep', label: 'Indépendance' },
    { id: 'va', label: 'Variables aléatoires' }
  ];

  function renderExercises() {
    const all = window.EXERCISES_DATA;
    const filtered = exoFilter === 'all' ? all : all.filter(e => e.category === exoFilter);
    const doneCount = all.filter(e => state.exerciseDone[e.id]).length;

    mainEl.innerHTML = `
      <header class="view-header">
        <div class="eyebrow">🧩 Sélection officielle · Feuilles TD1 &amp; TD2</div>
        <h1>Les 16 exercices types à maîtriser</h1>
        <p class="view-lead">Chaque exercice recommandé par Gabriel Rivière pour le 7 janvier 2027, avec un <strong>indice méthodologique</strong> pour chercher avant de lire, puis la <strong>correction complète vérifiée</strong> (coquilles des PDF corrigées).</p>
      </header>

      <div class="toolbar">
        <div class="filter-pills">
          ${EXO_CATEGORIES.map(cat => `
            <button class="pill ${exoFilter === cat.id ? 'active' : ''}" data-exo-cat="${cat.id}">${cat.label}</button>
          `).join('')}
        </div>
        <span class="badge badge-ok">${doneCount} / ${all.length} maîtrisés</span>
      </div>

      <div class="exercise-list">
        ${filtered.map(exo => {
          const done = !!state.exerciseDone[exo.id];
          const open = exoOpen[exo.id] || { hint: false, sol: false };
          return `
            <article class="exo-card ${done ? 'done' : ''}" id="exo-${exo.id}">
              <div class="exo-header">
                <div class="exo-badges">
                  <span class="badge badge-indigo">${exo.td} · Exo ${exo.num}</span>
                  <span class="badge ${exo.mode === 'Présentiel' ? 'badge-s' : 'badge-sky'}">${exo.mode}</span>
                  <span class="badge badge-muted">${exo.categoryLabel}</span>
                </div>
                <label class="exo-done-label">
                  <input type="checkbox" data-exo-done="${exo.id}" ${done ? 'checked' : ''} />
                  <span>${done ? 'Maîtrisé ✓' : 'Marquer maîtrisé'}</span>
                </label>
              </div>
              <h3 class="exo-title">${exo.title}</h3>
              <div class="exo-statement">${exo.statement}</div>

              <div class="exo-actions">
                <button class="btn btn-sm ${open.hint ? 'btn-amber' : ''}" data-exo-toggle="${exo.id}" data-kind="hint">
                  💡 ${open.hint ? 'Masquer l’indice' : 'Indice & réflexe méthodologique'}
                </button>
                <button class="btn btn-sm ${open.sol ? 'btn-emerald' : 'btn-primary'}" data-exo-toggle="${exo.id}" data-kind="sol">
                  ✅ ${open.sol ? 'Masquer la correction' : 'Correction détaillée'}
                </button>
              </div>

              <div class="collapse-panel hint ${open.hint ? 'open' : ''}">
                <div class="panel-heading">💡 Réflexe méthodologique</div>
                ${exo.hint}
              </div>

              <div class="collapse-panel solution ${open.sol ? 'open' : ''}">
                <div class="panel-heading">✅ Correction détaillée pas à pas</div>
                ${exo.solution}
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <div class="all-td-banner">
        <p><strong>Tu veux aussi t’entraîner sur les autres exercices ?</strong> Retrouve l’intégralité des feuilles TD1 (21 exos) et TD2 (30 exos) regroupés et corrigés.</p>
        <button class="btn btn-primary btn-sm" id="goto-all-td-btn">📂 Voir les 51 exos de TD →</button>
      </div>
    `;

    document.getElementById('goto-all-td-btn')?.addEventListener('click', () => navigate('all-td'));

    mainEl.querySelectorAll('[data-exo-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        exoFilter = btn.dataset.exoCat;
        renderExercises();
        renderMath(mainEl);
      });
    });

    mainEl.querySelectorAll('[data-exo-done]').forEach(chk => {
      chk.addEventListener('change', () => {
        state.exerciseDone[chk.dataset.exoDone] = chk.checked;
        saveState();
        updateSidebarProgress();
        renderExercises();
        renderMath(mainEl);
      });
    });

    mainEl.querySelectorAll('[data-exo-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.exoToggle;
        const kind = btn.dataset.kind;
        if (!exoOpen[id]) exoOpen[id] = { hint: false, sol: false };
        exoOpen[id][kind] = !exoOpen[id][kind];
        renderExercises();
        renderMath(mainEl);
      });
    });
  }

  /* =========================================================
     VIEW 4B: TOUS LES TD (51 EXERCICES TD1 + TD2)
     ========================================================= */
  function stripHtml(html) {
    return String(html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').toLowerCase();
  }

  function getFilteredAllTd() {
    const all = window.ALL_TD_DATA || [];
    const q = allTdSearch.trim().toLowerCase();
    return all.filter(e => {
      if (allTdSheet !== 'all' && e.td !== allTdSheet) return false;
      if (allTdStatus !== 'all' && e.status !== allTdStatus) return false;
      if (q) {
        const hay = `${e.td} exo ${e.num} exercice ${e.num} ${e.title} ${e.rubric} ${e.categoryLabel} ${stripHtml(e.statement)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderAllTdResults() {
    const resultsEl = document.getElementById('all-td-results');
    const countEl = document.getElementById('all-td-match-count');
    if (!resultsEl) return;

    const filtered = getFilteredAllTd();
    if (countEl) countEl.textContent = `${filtered.length} affiché${filtered.length > 1 ? 's' : ''}`;

    if (!filtered.length) {
      resultsEl.innerHTML = `
        <div class="card" style="text-align:center; padding:2.2rem;">
          <p style="margin:0 0 0.85rem; color:var(--text-secondary);">Aucun exercice ne correspond à ta recherche.</p>
          <button class="btn btn-sm btn-primary" id="all-td-clear-filters">Réinitialiser les filtres</button>
        </div>
      `;
      document.getElementById('all-td-clear-filters')?.addEventListener('click', () => {
        allTdSheet = 'all';
        allTdStatus = 'all';
        allTdSearch = '';
        renderAllTd();
        renderMath(mainEl);
      });
      return;
    }

    // Group by (td, rubric) preserving numeric order
    const groups = [];
    for (const exo of filtered) {
      const key = `${exo.td} — ${exo.rubric}`;
      let g = groups[groups.length - 1];
      if (!g || g.key !== key) {
        g = { key, td: exo.td, rubric: exo.rubric, items: [] };
        groups.push(g);
      }
      g.items.push(exo);
    }

    resultsEl.innerHTML = groups.map(g => `
      <div class="rubric-divider">
        <h2>
          <span class="badge ${g.td === 'TD1' ? 'badge-s' : 'badge-sky'}">${g.td}</span>
          <span>${g.rubric}</span>
        </h2>
        <span class="rubric-count">${g.items.length} exo${g.items.length > 1 ? 's' : ''}</span>
      </div>
      <div class="exercise-list">
        ${g.items.map(exo => {
          const done = !!state.exerciseDone[exo.id];
          const open = exoOpen[exo.id] || { hint: false, sol: false };
          const solOpen = allTdExpandAll || open.sol;
          const statusBadge = exo.status === 'priority'
            ? '<span class="badge badge-s">⭐ Prioritaire examen</span>'
            : exo.status === 'out'
              ? '<span class="badge badge-muted">🚫 Hors prog. janv. 2027</span>'
              : '<span class="badge badge-sky">📘 Entraînement</span>';

          return `
            <article class="exo-card ${done ? 'done' : ''} ${exo.status === 'out' ? 'out-of-scope' : ''}" id="alltd-${exo.id}">
              <div class="exo-header">
                <div class="exo-badges">
                  <span class="badge badge-indigo">${exo.td} · Exo ${exo.num}</span>
                  ${statusBadge}
                  <span class="badge badge-muted">${exo.categoryLabel}</span>
                </div>
                <label class="exo-done-label">
                  <input type="checkbox" data-alltd-done="${exo.id}" ${done ? 'checked' : ''} />
                  <span>${done ? 'Fait ✓' : 'Marquer fait'}</span>
                </label>
              </div>
              <h3 class="exo-title">${exo.title}</h3>
              <div class="exo-statement">${exo.statement}</div>

              <div class="exo-actions">
                <button class="btn btn-sm ${open.hint ? 'btn-amber' : ''}" data-alltd-toggle="${exo.id}" data-kind="hint">
                  💡 ${open.hint ? 'Masquer l’indice' : 'Indice'}
                </button>
                <button class="btn btn-sm ${solOpen ? 'btn-emerald' : 'btn-primary'}" data-alltd-toggle="${exo.id}" data-kind="sol">
                  ✅ ${solOpen ? 'Masquer la correction' : 'Correction détaillée'}
                </button>
              </div>

              <div class="collapse-panel hint ${open.hint ? 'open' : ''}">
                <div class="panel-heading">💡 Réflexe méthodologique</div>
                ${exo.hint}
              </div>

              <div class="collapse-panel solution ${solOpen ? 'open' : ''}">
                <div class="panel-heading">✅ Correction détaillée pas à pas</div>
                ${exo.solution}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `).join('');

    resultsEl.querySelectorAll('[data-alltd-done]').forEach(chk => {
      chk.addEventListener('change', () => {
        state.exerciseDone[chk.dataset.alltdDone] = chk.checked;
        saveState();
        updateSidebarProgress();
        const donePill = document.getElementById('all-td-done-pill');
        if (donePill) {
          const allList = window.ALL_TD_DATA || [];
          const dc = allList.filter(e => state.exerciseDone[e.id]).length;
          donePill.textContent = `${dc} / ${allList.length} faits`;
        }
        renderAllTdResults();
        renderMath(resultsEl);
      });
    });

    resultsEl.querySelectorAll('[data-alltd-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.alltdToggle;
        const kind = btn.dataset.kind;
        if (!exoOpen[id]) exoOpen[id] = { hint: false, sol: false };
        if (kind === 'sol' && allTdExpandAll) {
          allTdExpandAll = false;
          const expandBtn = document.getElementById('all-td-expand-btn');
          if (expandBtn) expandBtn.textContent = '👁 Tout déplier (corrigés)';
        }
        exoOpen[id][kind] = !exoOpen[id][kind];
        renderAllTdResults();
        renderMath(resultsEl);
      });
    });
  }

  function renderAllTd() {
    const all = window.ALL_TD_DATA || [];
    const td1Count = all.filter(e => e.td === 'TD1').length;
    const td2Count = all.filter(e => e.td === 'TD2').length;
    const prioCount = all.filter(e => e.status === 'priority').length;
    const bonusCount = all.filter(e => e.status === 'bonus').length;
    const outCount = all.filter(e => e.status === 'out').length;
    const doneCount = all.filter(e => state.exerciseDone[e.id]).length;

    mainEl.innerHTML = `
      <header class="view-header">
        <div class="eyebrow">📂 Banque complète · TD1 (21) + TD2 (30)</div>
        <h1>Tous les exercices de TD (${all.length})</h1>
        <p class="view-lead">L’intégralité des feuilles de TD officielles de Nantes Université, classées par feuille et rubrique, avec indice, correction complète et repère de priorité pour le <strong>7 janvier 2027</strong>. Ta progression est synchronisée avec la page <em>16 Exos types</em>.</p>
      </header>

      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.85rem; margin-bottom:0.85rem;">
        <div class="td-sheet-tabs" role="tablist">
          <button class="td-sheet-tab ${allTdSheet === 'all' ? 'active' : ''}" data-td-sheet="all">Toutes (${all.length})</button>
          <button class="td-sheet-tab ${allTdSheet === 'TD1' ? 'active' : ''}" data-td-sheet="TD1">TD1 — Dénombrement &amp; probas (${td1Count})</button>
          <button class="td-sheet-tab ${allTdSheet === 'TD2' ? 'active' : ''}" data-td-sheet="TD2">TD2 — Cond., v.a. &amp; suites (${td2Count})</button>
        </div>
        <span class="badge badge-ok" id="all-td-done-pill">${doneCount} / ${all.length} faits</span>
      </div>

      <div class="toolbar">
        <div class="filter-pills">
          <button class="pill ${allTdStatus === 'all' ? 'active' : ''}" data-td-status="all">Tous (${all.length})</button>
          <button class="pill ${allTdStatus === 'priority' ? 'active' : ''}" data-td-status="priority">⭐ Prioritaires (${prioCount})</button>
          <button class="pill ${allTdStatus === 'bonus' ? 'active' : ''}" data-td-status="bonus">📘 Entraînement (${bonusCount})</button>
          <button class="pill ${allTdStatus === 'out' ? 'active' : ''}" data-td-status="out">🚫 Hors prog. (${outCount})</button>
        </div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.55rem;">
          <div class="td-search-wrap">
            <span class="td-search-icon">🔍</span>
            <input type="search" id="all-td-search" class="td-search-input" placeholder="Chercher (ex : urne, Monty Hall, 17, Bayes...)" value="${allTdSearch.replace(/"/g, '&quot;')}" />
          </div>
          <button class="btn btn-sm" id="all-td-expand-btn">${allTdExpandAll ? '🙈 Tout replier' : '👁 Tout déplier (corrigés)'}</button>
        </div>
      </div>

      <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.4rem;" id="all-td-match-count"></div>
      <div id="all-td-results"></div>
    `;

    mainEl.querySelectorAll('[data-td-sheet]').forEach(btn => {
      btn.addEventListener('click', () => {
        allTdSheet = btn.dataset.tdSheet;
        renderAllTd();
        renderMath(mainEl);
      });
    });

    mainEl.querySelectorAll('[data-td-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        allTdStatus = btn.dataset.tdStatus;
        renderAllTd();
        renderMath(mainEl);
      });
    });

    document.getElementById('all-td-search')?.addEventListener('input', e => {
      allTdSearch = e.target.value;
      renderAllTdResults();
      const res = document.getElementById('all-td-results');
      if (res) renderMath(res);
    });

    document.getElementById('all-td-expand-btn')?.addEventListener('click', () => {
      allTdExpandAll = !allTdExpandAll;
      const btn = document.getElementById('all-td-expand-btn');
      if (btn) btn.textContent = allTdExpandAll ? '🙈 Tout replier' : '👁 Tout déplier (corrigés)';
      renderAllTdResults();
      const res = document.getElementById('all-td-results');
      if (res) renderMath(res);
    });

    renderAllTdResults();
  }

  /* =========================================================
     VIEW 5: TEST BLANC 1H30 (/20)
     ========================================================= */
  function formatTimer(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
  }

  function computeMockScore() {
    let total = 0;
    // Part 1: 5 course questions * 0.8 pt = 4 pts
    mockCourseIds.forEach(num => {
      const g = state.examGrades[`qc_${num}`];
      if (typeof g === 'number') total += g * 0.8;
    });
    // Parts 2-5
    window.MOCK_EXAM_DATA.parts.forEach(part => {
      if (part.isCourseQuestions) return;
      part.questions.forEach(q => {
        const g = state.examGrades[q.id];
        if (typeof g === 'number') total += g * q.points;
      });
    });
    return Math.round(total * 100) / 100;
  }

  function updateTimerDom() {
    const el = document.getElementById('exam-timer-display');
    if (el) {
      el.textContent = formatTimer(timerSeconds);
      el.classList.toggle('urgent', timerSeconds < 10 * 60);
    }
    const toggleBtn = document.getElementById('timer-toggle-btn');
    if (toggleBtn) toggleBtn.textContent = timerRunning ? '⏸ Pause' : '▶ Démarrer';
  }

  function startStopTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          updateTimerDom();
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          updateTimerDom();
        }
      }, 1000);
    }
    updateTimerDom();
  }

  function renderMockExam() {
    const exam = window.MOCK_EXAM_DATA;
    const totalScore = computeMockScore();
    const courseCards = mockCourseIds.map(n => window.FLASHCARDS_DATA.find(c => c.num === n)).filter(Boolean);

    // Build diagnostic advice for weak parts
    const weakAreas = new Set();
    mockCourseIds.forEach(n => {
      const g = state.examGrades[`qc_${n}`];
      if (g === 0 || g === 0.5) weakAreas.add('Les 15 questions de cours');
    });
    exam.parts.forEach(p => {
      if (p.isCourseQuestions) return;
      const got = p.questions.reduce((acc, q) => acc + ((state.examGrades[q.id] ?? -1) >= 0 ? state.examGrades[q.id] * q.points : 0), 0);
      const graded = p.questions.some(q => typeof state.examGrades[q.id] === 'number');
      if (graded && got < p.points * 0.6) weakAreas.add(p.title);
    });

    mainEl.innerHTML = `
      <header class="view-header">
        <div class="eyebrow">📝 Sujet inédit calibré sur le 7 janvier 2027</div>
        <h1>${exam.title}</h1>
        <p class="view-lead">5 parties équilibrées de 4 points chacune (durée : 1h30, sans calculatrice ni fiche). Vérifie tes réponses numériques en direct, puis auto-évalue-toi question par question sur /20.</p>
      </header>

      <div class="exam-sticky-bar">
        <div class="timer-group">
          <div class="timer-display ${timerSeconds < 600 ? 'urgent' : ''}" id="exam-timer-display">${formatTimer(timerSeconds)}</div>
          <button class="btn btn-sm btn-primary" id="timer-toggle-btn">${timerRunning ? '⏸ Pause' : '▶ Démarrer'}</button>
          <button class="btn btn-sm" id="timer-reset-btn">↺ 1h30</button>
        </div>
        <div style="display:flex; align-items:center; gap:0.55rem; flex-wrap:wrap;">
          <div class="score-pill" id="mock-score-pill">Note : ${totalScore.toFixed(1).replace(/\.0$/, '')} / 20</div>
          <button class="btn btn-sm" id="mock-toggle-sols">${mockRevealAll ? '🙈 Masquer corrigés' : '👁 Afficher tous les corrigés'}</button>
          <button class="btn btn-sm" onclick="window.print()">🖨 Imprimer</button>
        </div>
      </div>

      ${exam.parts.map(part => {
        if (part.isCourseQuestions) {
          return `
            <section class="exam-part">
              <div class="exam-part-header">
                <div>
                  <span class="badge badge-indigo">Questions de cours · ${part.points} pts (5 × 0,8 pt)</span>
                  <h2>${part.label} — ${part.title}</h2>
                </div>
                <button class="btn btn-sm" id="redraw-course-qs">🎲 Autre tirage (5/15)</button>
              </div>
              <p style="color:var(--text-secondary); margin-top:0;">${part.instructions}</p>
              ${courseCards.map((c, idx) => {
                const qid = `qc_${c.num}`;
                const g = state.examGrades[qid];
                const isOpen = mockRevealAll || exoOpen[qid]?.sol;
                return `
                  <div class="exam-question">
                    <div class="eq-top">
                      <span class="eq-label">Q1.${idx + 1} (0,8 pt) — Officielle #${c.num}</span>
                      <div class="eq-grade">
                        <button class="grade-btn ${g === 1 ? 'active-full' : ''}" data-grade="${qid}" data-val="1">✓ 0,8</button>
                        <button class="grade-btn ${g === 0.5 ? 'active-half' : ''}" data-grade="${qid}" data-val="0.5">~ 0,4</button>
                        <button class="grade-btn ${g === 0 ? 'active-zero' : ''}" data-grade="${qid}" data-val="0">✗ 0</button>
                      </div>
                    </div>
                    <p style="margin:0.35rem 0; color:var(--text);">${c.question}</p>
                    <button class="btn btn-sm" style="margin-top:0.45rem;" data-mock-sol="${qid}">${isOpen ? 'Masquer la réponse' : 'Voir la réponse'}</button>
                    <div class="collapse-panel solution ${isOpen ? 'open' : ''}">
                      <div class="panel-heading">Réponse attendue</div>
                      <p>${c.answer}</p>
                      <p style="font-size:0.86rem;"><strong>Rappel :</strong> ${c.trap}</p>
                    </div>
                  </div>
                `;
              }).join('')}
            </section>
          `;
        }

        return `
          <section class="exam-part">
            <div class="exam-part-header">
              <div>
                <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                  <span class="badge ${part.mode === 'Présentiel' ? 'badge-s' : 'badge-sky'}">${part.mode}</span>
                  <span class="badge badge-indigo">${part.points} pts</span>
                </div>
                <h2>${part.label} — ${part.title}</h2>
              </div>
            </div>
            <div class="exo-statement" style="margin-bottom:0.85rem;">${part.intro}</div>
            ${part.questions.map(q => {
              const g = state.examGrades[q.id];
              const isOpen = mockRevealAll || exoOpen[q.id]?.sol;
              return `
                <div class="exam-question">
                  <div class="eq-top">
                    <span class="eq-label">${q.label} (${String(q.points).replace('.', ',')} pt${q.points > 1 ? 's' : ''})</span>
                    <div class="eq-grade">
                      <button class="grade-btn ${g === 1 ? 'active-full' : ''}" data-grade="${q.id}" data-val="1">✓ ${String(q.points).replace('.', ',')}</button>
                      <button class="grade-btn ${g === 0.5 ? 'active-half' : ''}" data-grade="${q.id}" data-val="0.5">~ ${String(q.points / 2).replace('.', ',')}</button>
                      <button class="grade-btn ${g === 0 ? 'active-zero' : ''}" data-grade="${q.id}" data-val="0">✗ 0</button>
                    </div>
                  </div>
                  <div class="exo-statement">${q.prompt}</div>
                  ${q.check ? (() => {
                    const saved = mockChecks[q.id];
                    return `
                    <div class="quick-check">
                      <label for="chk-${q.id}">${q.check.label}</label>
                      <input type="text" id="chk-${q.id}" placeholder="${q.check.placeholder}" value="${saved ? saved.val.replace(/"/g, '&quot;') : ''}" />
                      <button class="btn btn-sm" data-verify="${q.id}">Vérifier</button>
                      <span class="check-feedback ${saved ? (saved.ok ? 'ok' : 'ko') : ''}" id="fb-${q.id}">${saved ? saved.msg : ''}</span>
                    </div>`;
                  })() : ''}
                  <button class="btn btn-sm" style="margin-top:0.55rem;" data-mock-sol="${q.id}">${isOpen ? 'Masquer le corrigé' : 'Voir le corrigé'}</button>
                  <div class="collapse-panel solution ${isOpen ? 'open' : ''}">
                    <div class="panel-heading">Corrigé rédigé</div>
                    ${q.solution}
                  </div>
                </div>
              `;
            }).join('')}
          </section>
        `;
      }).join('')}

      <div class="diagnostic-card">
        <h3>📊 Bilan de ton auto-évaluation : ${totalScore.toFixed(1).replace(/\.0$/, '')} / 20</h3>
        <p style="margin:0.35rem 0; color:var(--text-secondary);">
          ${totalScore === 0 && Object.keys(state.examGrades).length === 0
            ? 'Clique sur les boutons ✓ / ~ / ✗ en face de chaque question pour calculer ta note et générer un diagnostic personnalisé.'
            : totalScore >= 16
              ? 'Excellent niveau ! Tu es largement prêt(e) pour le 7 janvier.'
              : totalScore >= 12
                ? 'Très solide ! Consolide les points ci-dessous pour viser 15+.'
                : 'Continue ton sprint en priorité sur les parties ci-dessous : chaque point gagné ici est très rentable.'}
        </p>
        ${weakAreas.size ? `
          <p style="margin:0.55rem 0 0; font-size:0.9rem;">
            <strong>À revoir en priorité :</strong> ${[...weakAreas].join(' · ')}
          </p>
        ` : ''}
      </div>
    `;

    // Bindings
    document.getElementById('timer-toggle-btn').addEventListener('click', startStopTimer);
    document.getElementById('timer-reset-btn').addEventListener('click', () => {
      clearInterval(timerInterval);
      timerRunning = false;
      timerSeconds = 90 * 60;
      updateTimerDom();
    });

    document.getElementById('mock-toggle-sols').addEventListener('click', () => {
      mockRevealAll = !mockRevealAll;
      renderMockExam();
      renderMath(mainEl);
    });

    document.getElementById('redraw-course-qs').addEventListener('click', () => {
      mockCourseIds = window.FLASHCARDS_DATA
        .map(c => c.num)
        .sort(() => Math.random() - 0.5)
        .slice(0, 5)
        .sort((a, b) => a - b);
      renderMockExam();
      renderMath(mainEl);
    });

    mainEl.querySelectorAll('[data-mock-sol]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.mockSol;
        if (!exoOpen[id]) exoOpen[id] = { hint: false, sol: false };
        exoOpen[id].sol = !exoOpen[id].sol;
        renderMockExam();
        renderMath(mainEl);
      });
    });

    mainEl.querySelectorAll('[data-grade]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.grade;
        const val = Number(btn.dataset.val);
        if (state.examGrades[id] === val) {
          delete state.examGrades[id];
        } else {
          state.examGrades[id] = val;
        }
        saveState();
        updateSidebarProgress();
        renderMockExam();
        renderMath(mainEl);
      });
    });

    mainEl.querySelectorAll('[data-verify]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.verify;
        const input = document.getElementById(`chk-${qid}`);
        const fb = document.getElementById(`fb-${qid}`);
        const q = findExamQuestion(qid);
        if (!q || !q.check) return;
        const val = input.value;
        const raw = val.trim().replace(/\s+/g, '').replace(',', '.');
        const accepted = q.check.accepted.map(a => String(a).replace(/\s+/g, '').replace(',', '.'));
        let ok = accepted.includes(raw);
        if (!ok && q.check.numeric !== undefined) {
          let parsed = NaN;
          if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(raw)) {
            const [num, den] = raw.split('/').map(Number);
            if (den !== 0) parsed = num / den;
          } else {
            parsed = Number(raw);
          }
          if (!Number.isNaN(parsed) && Math.abs(parsed - q.check.numeric) <= (q.check.tol ?? 0.005)) {
            ok = true;
          }
        }
        const msg = ok ? `✓ Bravo ! (${q.check.display})` : `✗ Essaie encore (ou ouvre le corrigé)`;
        mockChecks[qid] = { val, ok, msg };
        fb.textContent = msg;
        fb.className = `check-feedback ${ok ? 'ok' : 'ko'}`;
      });
    });
  }

  function findExamQuestion(qid) {
    for (const part of window.MOCK_EXAM_DATA.parts) {
      if (part.questions) {
        const found = part.questions.find(q => q.id === qid);
        if (found) return found;
      }
    }
    return null;
  }

  /* ---------------- Global Event Listeners ---------------- */
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.view));
  });

  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('theme-toggle-mobile')?.addEventListener('click', toggleTheme);

  menuToggleBtn?.addEventListener('click', () => {
    const open = sidebarEl.classList.toggle('open');
    overlayEl.classList.toggle('open', open);
    menuToggleBtn.setAttribute('aria-expanded', String(open));
  });
  overlayEl?.addEventListener('click', closeDrawer);

  document.getElementById('reset-progress-btn')?.addEventListener('click', () => {
    if (confirm('Réinitialiser toute ta progression (fiches, flashcards, exercices, sprint et notes du test blanc) ?')) {
      const keepTheme = state.theme;
      state = { ...structuredClone(DEFAULT_STATE), theme: keepTheme };
      saveState();
      renderCurrentView();
    }
  });

  // Boot
  applyTheme();
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === state.activeView);
  });
  renderCurrentView();
})();
