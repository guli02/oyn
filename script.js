/* =========================================================
   ТУНДУ — script.js
   Vanilla JS. Бардык маалыматтар оперативдүү эстутумда сакталат
   (backend жок болгондуктан localStorage колдонулган жок).
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- LOADER ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('is-hidden'), 350);
  });

  /* ---------- THEME TOGGLE (dark / light) ---------- */
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  body.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  updateThemeIcon();

  themeToggle.addEventListener('click', () => {
    const next = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', next);
    updateThemeIcon();
  });

  function updateThemeIcon(){
    const icon = themeToggle.querySelector('i');
    const isDark = body.getAttribute('data-theme') === 'dark';
    icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }

  /* ---------- MOBILE MENU ---------- */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
  const sections = document.querySelectorAll('main section[id], .hero[id]');
  const navAnchors = document.querySelectorAll('.nav__links a');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(s => navObserver.observe(s));

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.reveal, .lesson-card, .game-card, .blog-card, .video-card');
  revealEls.forEach(el => el.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* =========================================================
     САБАКТАР (lessons data + tabs)
     ========================================================= */
  const LESSONS = {
    a1: [
      { icon:'fa-font', title:'Алфавит', desc:'Кыргыз алфавитинин тамгалары жана айтылышы', time:'12 мүн' },
      { icon:'fa-handshake', title:'Саламдашуу', desc:'Учурашуу жана коштошуу сөздөрү', time:'10 мүн' },
      { icon:'fa-user', title:'Өзүн тааныштыруу', desc:'Атыңды, жашыңды айтуу', time:'14 мүн' },
      { icon:'fa-hashtag', title:'Сан атоочтор', desc:'1ден 100гө чейин сандар', time:'15 мүн' },
      { icon:'fa-people-roof', title:'Үй-бүлө', desc:'Үй-бүлө мүчөлөрүнүн аталышы', time:'11 мүн' },
      { icon:'fa-palette', title:'Түстөр', desc:'Негизги түстөрдүн аталышы', time:'9 мүн' },
    ],
    a2: [
      { icon:'fa-comments', title:'Күнүмдүк сүйлөшүү', desc:'Жөнөкөй диалогдор жана суроолор', time:'16 мүн' },
      { icon:'fa-cart-shopping', title:'Соода', desc:'Дүкөндөн зат сатып алуу лексикасы', time:'14 мүн' },
      { icon:'fa-briefcase', title:'Жумуш', desc:'Кесиптер жана жумуш орду', time:'13 мүн' },
      { icon:'fa-utensils', title:'Тамак-аш', desc:'Тамак заказ берүү, рецепттер', time:'15 мүн' },
    ],
    b1: [
      { icon:'fa-comment-dots', title:'Эркин сүйлөө', desc:'Татаал сүйлөмдөр жана ойду билдирүү', time:'20 мүн' },
      { icon:'fa-people-arrows', title:'Диалогдор', desc:'Узак жана табигый диалогдор', time:'18 мүн' },
      { icon:'fa-newspaper', title:'Макалалар', desc:'Публицистикалык тексттерди окуу', time:'22 мүн' },
    ],
  };

  const lessonGrid = document.getElementById('lessonGrid');
  const tabs = document.querySelectorAll('.tab');

  function renderLessons(level){
    lessonGrid.innerHTML = LESSONS[level].map(l => `
      <div class="lesson-card reveal in-view">
        <div class="lesson-card__icon"><i class="fa-solid ${l.icon}"></i></div>
        <h4>${l.title}</h4>
        <p>${l.desc}</p>
        <div class="lesson-card__meta">
          <span><i class="fa-regular fa-clock"></i>${l.time}</span>
          <span><i class="fa-solid fa-circle-play"></i>Баштоо</span>
        </div>
      </div>
    `).join('');
  }
  renderLessons('a1');

  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderLessons(tab.dataset.level);
  }));

  /* =========================================================
     ГРАММАТИКА — аккордеон
     ========================================================= */
  document.querySelectorAll('.accordion__head').forEach(head => {
    head.addEventListener('click', () => {
      const item = head.closest('.accordion__item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion__item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* =========================================================
     СӨЗДҮК — издөө + Speech Synthesis
     ========================================================= */
  const DICTIONARY = [
    { ky:'салам', en:'hello', ru:'привет', ipa:'[sɑˈlɑm]' },
    { ky:'рахмат', en:'thank you', ru:'спасибо', ipa:'[rɑxˈmɑt]' },
    { ky:'тоо', en:'mountain', ru:'гора', ipa:'[toː]' },
    { ky:'китеп', en:'book', ru:'книга', ipa:'[kiˈtep]' },
    { ky:'үй', en:'house', ru:'дом', ipa:'[yj]' },
    { ky:'суу', en:'water', ru:'вода', ipa:'[suː]' },
    { ky:'нан', en:'bread', ru:'хлеб', ipa:'[nɑn]' },
    { ky:'дос', en:'friend', ru:'друг', ipa:'[dos]' },
    { ky:'мектеп', en:'school', ru:'школа', ipa:'[mekˈtep]' },
    { ky:'ата', en:'father', ru:'отец', ipa:'[ɑˈtɑ]' },
    { ky:'эне', en:'mother', ru:'мать', ipa:'[eˈne]' },
    { ky:'кыргыз', en:'kyrgyz', ru:'кыргыз', ipa:'[qɯrˈʁɯz]' },
    { ky:'жакшы', en:'good', ru:'хорошо', ipa:'[dʒɑkˈʃɯ]' },
    { ky:'сүйлөшүү', en:'conversation', ru:'разговор', ipa:'[syjløˈʃyː]' },
  ];

  const dictInput = document.getElementById('dictInput');
  const dictResults = document.getElementById('dictResults');

  function speak(text){
    if (!('speechSynthesis' in window)) return;
    const utter = new SpeechSynthesisUtterance(text);
    // Кыргызча үн профили сейрек кездешет, орусча / түрк тилдер жакындашат
    utter.lang = 'ru-RU';
    utter.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
  }

  function renderDict(list){
    if (!list.length){
      dictResults.innerHTML = `<p class="dict__empty">Эч нерсе табылган жок. Башка сөз менен издеп көрүңүз.</p>`;
      return;
    }
    dictResults.innerHTML = list.map(d => `
      <div class="dict-item">
        <div>
          <div class="dict-item__word">${d.ky} <span class="dict-item__ipa">${d.ipa}</span></div>
          <div class="dict-item__trans">EN: ${d.en} · RU: ${d.ru}</div>
        </div>
        <button class="dict-item__play" data-word="${d.ky}" aria-label="Угуу"><i class="fa-solid fa-volume-high"></i></button>
      </div>
    `).join('');

    dictResults.querySelectorAll('.dict-item__play').forEach(btn => {
      btn.addEventListener('click', () => speak(btn.dataset.word));
    });
  }

  renderDict(DICTIONARY.slice(0, 6));

  dictInput.addEventListener('input', () => {
    const q = dictInput.value.trim().toLowerCase();
    if (!q){ renderDict(DICTIONARY.slice(0, 6)); return; }
    const filtered = DICTIONARY.filter(d =>
      d.ky.toLowerCase().includes(q) || d.en.toLowerCase().includes(q) || d.ru.toLowerCase().includes(q)
    );
    renderDict(filtered);
  });

  /* =========================================================
     ТЕСТ (интерактивдүү quiz)
     ========================================================= */
  const QUIZ = [
    { q: '«Салам» деген сөз англисче эмнени билдирет?', options:['Bye','Hello','Thanks','Yes'], correct:1 },
    { q: '«Тоо» — бул...', options:['River','Mountain','Sky','Tree'], correct:1 },
    { q: 'Бош орунду толтур: Мен ___ окуучумун. (мектеп сын.)', options:['мектептин','мектепке','мектепте','мектепти'], correct:0 },
    { q: '«Ал китепти окуп жатат» туурабы?', options:['Туура','Туура эмес'], correct:0 },
    { q: '«Рахмат» деген сөздүн мааниси кайсы?', options:['Кечиресиз','Рахмат = thank you','Саламатсызбы','Кош бол'], correct:1 },
  ];

  let quizIndex = 0;
  let quizScore = 0;
  let answered = false;

  const quizBody = document.getElementById('quizBody');
  const quizProgress = document.getElementById('quizProgress');
  const quizCounter = document.getElementById('quizCounter');
  const quizNext = document.getElementById('quizNext');

  function renderQuiz(){
    if (quizIndex >= QUIZ.length){
      quizBody.innerHTML = `
        <div class="quiz__score">
          <i class="fa-solid fa-trophy"></i>
          <h3>Жыйынтык: ${quizScore} / ${QUIZ.length}</h3>
          <p>Пайыз: ${Math.round(quizScore / QUIZ.length * 100)}%</p>
        </div>`;
      quizProgress.style.width = '100%';
      quizCounter.textContent = 'Бүттү';
      quizNext.innerHTML = 'Кайра баштоо <i class="fa-solid fa-rotate-right"></i>';
      quizNext.onclick = () => { quizIndex = 0; quizScore = 0; answered = false; renderQuiz(); };
      return;
    }

    const item = QUIZ[quizIndex];
    answered = false;
    quizBody.innerHTML = `
      <div class="quiz__question">${item.q}</div>
      <div class="quiz__options">
        ${item.options.map((opt, i) => `<button class="quiz__option" data-i="${i}">${opt}</button>`).join('')}
      </div>`;
    quizProgress.style.width = `${(quizIndex / QUIZ.length) * 100}%`;
    quizCounter.textContent = `${quizIndex + 1} / ${QUIZ.length}`;
    quizNext.innerHTML = 'Кийинки <i class="fa-solid fa-arrow-right"></i>';

    quizBody.querySelectorAll('.quiz__option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const i = Number(btn.dataset.i);
        const opts = quizBody.querySelectorAll('.quiz__option');
        opts[item.correct].classList.add('correct');
        if (i !== item.correct) btn.classList.add('wrong');
        else quizScore++;
        opts.forEach(o => o.style.pointerEvents = 'none');
      });
    });

    quizNext.onclick = () => { quizIndex++; renderQuiz(); };
  }
  renderQuiz();

  /* =========================================================
     ОЮНДАР — Flash Cards
     ========================================================= */
  const FLASHCARDS = [
    { front:'салам', back:'hello / привет' },
    { front:'рахмат', back:'thank you / спасибо' },
    { front:'тоо', back:'mountain / гора' },
    { front:'китеп', back:'book / книга' },
    { front:'үй', back:'house / дом' },
    { front:'суу', back:'water / вода' },
    { front:'дос', back:'friend / друг' },
    { front:'жакшы', back:'good / хорошо' },
  ];
  let fcIndex = 0;
  const flashcard = document.getElementById('flashcard');
  const fcFront = document.getElementById('fcFront');
  const fcBack = document.getElementById('fcBack');
  const fcCounter = document.getElementById('fcCounter');

  function renderFlashcard(){
    flashcard.classList.remove('flipped');
    fcFront.textContent = FLASHCARDS[fcIndex].front;
    fcBack.textContent = FLASHCARDS[fcIndex].back;
    fcCounter.textContent = `${fcIndex + 1} / ${FLASHCARDS.length}`;
  }
  renderFlashcard();

  flashcard.addEventListener('click', () => flashcard.classList.toggle('flipped'));
  document.getElementById('fcNext').addEventListener('click', () => {
    fcIndex = (fcIndex + 1) % FLASHCARDS.length;
    renderFlashcard();
  });
  document.getElementById('fcPrev').addEventListener('click', () => {
    fcIndex = (fcIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
    renderFlashcard();
  });

  document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', () => {
      if (card.dataset.game === 'flashcards'){
        document.getElementById('flashcardZone').scrollIntoView({ behavior:'smooth', block:'center' });
      }
    });
  });

  /* =========================================================
     БАЙЛАНЫШ ФОРМАСЫ (frontend-only demo)
     ========================================================= */
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Жиберилди!';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
      contactForm.reset();
    }, 2200);
  });

});
