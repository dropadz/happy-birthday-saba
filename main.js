/* ==========================================================================
   MAIN — wires config data into the DOM and handles all user interactions.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  runLoader();
  spawnFloaties();
  initMouseGlow();
  typeHeroName();
  renderImages();
  initCake();
  initEnvelope();
  renderTimeline();
  renderGallery();
  initLightbox();
  initMusicPlayer();
  renderReasons();
  initQuiz();
  renderFinale();
  initNavDots();
  initScrollReveal();
  initTilt('.reason-card');
  initTilt('.timeline-card');
});

/* ---------- Loading screen ---------- */
function runLoader() {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 22;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => loader.classList.add('hidden'), 350);
    }
    fill.style.width = progress + '%';
  }, 180);
}

/* ---------- Hero typing animation ---------- */
function typeHeroName() {
  const el = document.getElementById('typedName');
  const name = SITE.girlfriend.toUpperCase();
  let i = 0;
  function step() {
    if (i <= name.length) {
      el.textContent = name.slice(0, i);
      i++;
      setTimeout(step, 110);
    }
  }
  setTimeout(step, 900);
}

/* ---------- Resolve ASSET:key placeholders into real image URLs ---------- */
function renderImages() {
  document.querySelectorAll('img[data-src]').forEach((img) => {
    const key = img.getAttribute('data-src').replace('ASSET:', '');
    if (IMAGES[key]) loadImage(img, IMAGES[key]);
  });
}

/* ---------- Interactive birthday cake ---------- */
function initCake() {
  const cake = document.getElementById('cake');
  const hint = document.getElementById('cakeHint');
  let blown = false;
  cake.addEventListener('click', () => {
    blown = !blown;
    cake.classList.toggle('blown', blown);
    hint.textContent = blown ? `Your wish is on its way, ${SITE.girlfriend} 🎂` : 'Tap the cake & make a wish';
  });
}

/* ---------- Envelope + letter reveal ---------- */
function initEnvelope() {
  const envelope = document.getElementById('envelope');
  const letterPaper = document.getElementById('letterPaper');
  const letterText = document.getElementById('letterText');
  letterText.textContent = LOVE_LETTER;

  envelope.addEventListener('click', () => {
    const opening = !envelope.classList.contains('open');
    envelope.classList.toggle('open');
    if (opening) {
      setTimeout(() => letterPaper.classList.add('open'), 500);
    } else {
      letterPaper.classList.remove('open');
    }
  });
}

/* ---------- Timeline ---------- */
function renderTimeline() {
  const list = document.getElementById('timelineList');
  list.innerHTML = TIMELINE.map((item, i) => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-card glass-card reveal">
        <span class="eyebrow">${item.date}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
        <div class="timeline-photo"><img data-src-url="${IMAGES.timeline[i % IMAGES.timeline.length]}" alt="${item.title}"></div>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('img[data-src-url]').forEach((img) => {
    loadImage(img, img.getAttribute('data-src-url'));
  });
}

/* ---------- Gallery (masonry + lightbox trigger) ---------- */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = IMAGES.gallery.map((url) => `
    <div class="gallery-item reveal">
      <img data-src-url="${url}" alt="A memory of Saba and Soyeb">
    </div>
  `).join('');

  grid.querySelectorAll('img[data-src-url]').forEach((img) => {
    loadImage(img, img.getAttribute('data-src-url'));
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const close = document.getElementById('lightboxClose');

  document.getElementById('galleryGrid').addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item img');
    if (!item || !item.src) return;
    lightboxImg.src = item.src;
    lightbox.classList.add('active');
  });

  function hide() { lightbox.classList.remove('active'); }
  close.addEventListener('click', hide);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) hide(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
}

/* ---------- Music player ---------- */
function initMusicPlayer() {
  const audio = document.getElementById('audio');
  const playBtn = document.getElementById('playBtn');
  const playIcon = document.getElementById('playIcon');
  const vinyl = document.getElementById('vinyl');
  const note = document.getElementById('playerNote');
  const waveform = document.getElementById('waveform');
  document.getElementById('songTitleEl').textContent = SITE.songTitle;
  document.getElementById('songArtistEl').textContent = `For ${SITE.girlfriend}`;

  for (let i = 0; i < 28; i++) {
    const bar = document.createElement('span');
    waveform.appendChild(bar);
  }
  const bars = waveform.querySelectorAll('span');
  let waveInterval = null;

  audio.src = SITE.songFile;
  let playing = false;
   // Auto play after first user interaction
document.addEventListener(
  "click",
  () => {
    if (!playing) {
      audio.play().then(() => {
        playing = true;
        playIcon.src = "assets/icons/pause.svg";
        vinyl.classList.add("playing");
        note.textContent = "Now Playing";
      });
    }
  },
  { once: true }
);

  playBtn.addEventListener('click', () => {
    if (!playing) {
      audio.play().then(() => {
        playing = true;
        playIcon.src = 'assets/icons/pause.svg';
        vinyl.classList.add('playing');
        note.textContent = 'Now playing — replace song.mp3 with your own track';
        waveInterval = setInterval(() => {
          bars.forEach((b) => (b.style.height = (10 + Math.random() * 90) + '%'));
        }, 220);
      }).catch(() => {
        note.textContent = `Replace song.mp3 at the project root to play ${SITE.songTitle}`;
      });
    } else {
      audio.pause();
      playing = false;
      playIcon.src = 'assets/icons/play.svg';
      vinyl.classList.remove('playing');
      clearInterval(waveInterval);
      bars.forEach((b) => (b.style.height = '20%'));
      note.textContent = 'Paused';
    }
  });

  audio.addEventListener('ended', () => {
    playing = false;
    playIcon.src = 'assets/icons/play.svg';
    vinyl.classList.remove('playing');
    clearInterval(waveInterval);
    bars.forEach((b) => (b.style.height = '20%'));
  });
}

/* ---------- 20 Reasons ---------- */
function renderReasons() {
  const grid = document.getElementById('reasonsGrid');
  grid.innerHTML = REASONS.map((reason, i) => `
    <div class="reason-card glass-card reveal">
      <span class="reason-num">${String(i + 1).padStart(2, '0')}</span>
      <p>${reason}</p>
    </div>
  `).join('');
}

/* ---------- Finale ---------- */
function renderFinale() {
  document.getElementById('finaleTitle').textContent = FINAL_MESSAGE.title;
  document.getElementById('finaleBody').textContent = FINAL_MESSAGE.body;
  document.getElementById('finaleSign').textContent = FINAL_MESSAGE.signature;

  const canvasApi = initFinaleCanvas();
  const btn = document.getElementById('celebrateBtn');
  btn.addEventListener('click', () => canvasApi.fireworks());

  const finale = document.getElementById('finale');
  let fired = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !fired) {
        fired = true;
        setTimeout(() => canvasApi.fireworks(), 500);
      }
    });
  }, { threshold: 0.5 });
  io.observe(finale);
}

/* ---------- Side nav dots ---------- */
function initNavDots() {
  const sections = ['hero', 'letter', 'timeline', 'gallery', 'music', 'reasons', 'quiz', 'finale'];
  const nav = document.getElementById('navDots');
  nav.innerHTML = sections.map((id) => `<button data-target="${id}" aria-label="Go to ${id}"></button>`).join('');
  const dots = [...nav.children];

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      document.getElementById(dot.dataset.target).scrollIntoView({ behavior: 'smooth' });
    });
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const dot = nav.querySelector(`[data-target="${entry.target.id}"]`);
      if (entry.isIntersecting) {
        dots.forEach((d) => d.classList.remove('active'));
        dot.classList.add('active');
      }
    });
  }, { threshold: 0.5 });

  sections.forEach((id) => {
    const section = document.getElementById(id);
    if (section) io.observe(section);
  });
}
