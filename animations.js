/* ==========================================================================
   ANIMATIONS — ambient background motion + scroll reveal engine.
   Everything here is decorative and safe to skip on reduced-motion.
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Floating hearts & petals ---------- */
function spawnFloaties() {
  if (prefersReducedMotion) return;
  const layer = document.getElementById('floatLayer');
  const symbols = ['♥', '❀', '✿', '♡'];
  const count = window.innerWidth < 640 ? 10 : 18;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'floatie';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
    el.style.fontSize = (0.9 + Math.random() * 1.2) + 'rem';
    el.style.color = Math.random() > 0.5 ? 'var(--primary)' : 'var(--rose-gold)';
    el.style.animationDuration = (14 + Math.random() * 14) + 's';
    el.style.animationDelay = (Math.random() * -20) + 's';
    layer.appendChild(el);
  }
}

/* ---------- Mouse light effect ---------- */
function initMouseGlow() {
  if (prefersReducedMotion || window.matchMedia('(hover: none)').matches) return;
  const glow = document.getElementById('mouseGlow');
  window.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
  });
}

/* ---------- Scroll reveal ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  items.forEach((item) => io.observe(item));
}

/* ---------- Card tilt on hover (used for reason & timeline cards) ---------- */
function initTilt(selector) {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll(selector).forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ---------- Image loader with graceful fallback ---------- */
function loadImage(imgEl, url) {
  imgEl.src = url;
  imgEl.addEventListener('error', () => {
    const wrap = imgEl.parentElement;
    imgEl.remove();
    wrap.classList.add('img-fallback');
  }, { once: true });
}

/* ---------- Confetti / fireworks canvas engine for the finale ---------- */
function initFinaleCanvas() {
  const canvas = document.getElementById('finale-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let running = false;

  function resize() {
    canvas.width = canvas.offsetWidth * devicePixelRatio;
    canvas.height = canvas.offsetHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  const colors = ['#FF4FA0', '#FF7EB6', '#FFD6E8', '#E7B7A5', '#ffffff'];

  function burst(x, y, n = 60) {
    for (let i = 0; i < n; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 2 + Math.random() * 3,
        heart: Math.random() > 0.7,
      });
    }
  }

  function confettiRain(n = 90) {
    for (let i = 0; i < n; i++) {
      particles.push({
        x: Math.random() * canvas.offsetWidth,
        y: -20,
        vx: (Math.random() - 0.5) * 2,
        vy: 2 + Math.random() * 3,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 4 + Math.random() * 4,
        rain: true,
        rot: Math.random() * 360,
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (!p.rain) { p.vy += 0.04; p.life -= 0.012; } else { p.life -= 0.006; }
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      if (p.heart) {
        drawHeart(ctx, p.x, p.y, p.size * 2);
      } else {
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    });
    particles = particles.filter((p) => p.life > 0 && p.y < canvas.offsetHeight + 40);
    ctx.globalAlpha = 1;
    if (running) requestAnimationFrame(tick);
  }

  function drawHeart(c, x, y, size) {
    c.save();
    c.translate(x, y);
    c.beginPath();
    c.moveTo(0, size / 4);
    c.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, size / 4);
    c.bezierCurveTo(-size / 2, size / 2, 0, size / 2, 0, size);
    c.bezierCurveTo(0, size / 2, size / 2, size / 2, size / 2, size / 4);
    c.bezierCurveTo(size / 2, 0, 0, 0, 0, size / 4);
    c.fill();
    c.restore();
  }

  function start() {
    if (running) return;
    running = true;
    tick();
  }

  return {
    fireworks() {
      start();
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      let count = 0;
      const interval = setInterval(() => {
        burst(w * (0.2 + Math.random() * 0.6), h * (0.2 + Math.random() * 0.4));
        count++;
        if (count > 5) clearInterval(interval);
      }, 350);
      confettiRain(120);
    },
  };
}
