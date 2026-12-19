/* ============================================
   MYACLE PORTFOLIO — SHARED INTERACTIONS
   ============================================ */

(() => {
  'use strict';

  const html = document.documentElement;

  /* --- 1. THEME TOGGLE (persisted in localStorage) --- */
  const savedTheme = localStorage.getItem('myacle-theme');
  if (savedTheme === 'light') {
    html.classList.remove('dark');
  } else if (savedTheme === 'dark') {
    html.classList.add('dark');
  } else {
    // Default to sleek dark mode for best visual polish
    html.classList.add('dark');
  }

  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');

  function syncThemeIcons() {
    const isDark = html.classList.contains('dark');
    if (sunIcon && moonIcon) {
      sunIcon.classList.toggle('hidden', !isDark);
      moonIcon.classList.toggle('hidden', isDark);
    }
  }
  syncThemeIcons();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      html.classList.toggle('dark');
      const isDark = html.classList.contains('dark');
      localStorage.setItem('myacle-theme', isDark ? 'dark' : 'light');
      syncThemeIcons();
      showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled');
    });
  }

  /* --- 2. MOBILE MENU --- */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  /* --- 3. TOAST NOTIFICATION --- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2300);
  }

  /* --- 4. WITA DIGITAL CLOCK --- */
  const clockText = document.getElementById('clock-text');
  function updateWitaClock() {
    if (!clockText) return;
    const formatted = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Makassar',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(new Date()).replace(/\./g, ':');
    clockText.textContent = `${formatted} WITA`;
  }
  if (clockText) {
    updateWitaClock();
    setInterval(updateWitaClock, 1000);
  }

  /* --- 5. TYPING EFFECT --- */
  const typedEl = document.getElementById('typed-role');
  if (typedEl) {
    const roles = [
      'High School Student @ SMAN 2 Langowan',
      'Gamer Who Keeps Respawning',
      'Coding (Makes Me Explode DX)',
      'Part-Time Chef • Full-Time Sleeper'
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function typeTick() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(typeTick, 1700);
          return;
        }
        setTimeout(typeTick, 48);
      } else {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(typeTick, 320);
          return;
        }
        setTimeout(typeTick, 26);
      }
    }
    typeTick();
  }

  /* --- 6. SCROLL REVEAL & SKILL BARS --- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');

        // Animate any skill bars inside revealed card
        entry.target.querySelectorAll('.skill-fill[data-target]').forEach(bar => {
          bar.style.width = bar.dataset.target + '%';
        });
        entry.target.querySelectorAll('.skill-percent[data-target]').forEach(label => {
          animateCounter(label, Number(label.dataset.target), '%');
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.16 });

    revealEls.forEach(el => observer.observe(el));
  }

  function animateCounter(el, target, suffix = '') {
    const duration = 1050;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* --- 7. ACTIVE NAV SCROLL SPY --- */
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = [...navLinks]
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (sections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-38% 0px -55% 0px' });
    sections.forEach(sec => spy.observe(sec));
  }

  /* --- 8. CURSOR GLOW & CARD SPOTLIGHT --- */
  const cursorGlow = document.querySelector('.cursor-glow');
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('pointermove', e => {
      if (cursorGlow) {
        cursorGlow.style.opacity = '1';
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
      }
    });
    document.querySelectorAll('.glass-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
    });
  }

  /* --- 9. INTERACTIVE TERMINAL TABS & RESPAWN --- */
  const termTabs = document.querySelectorAll('.tab-btn[data-tab]');
  const termPanels = document.querySelectorAll('[data-panel]');
  termTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      termTabs.forEach(t => t.classList.toggle('active', t === btn));
      termPanels.forEach(p => p.classList.toggle('hidden', p.dataset.panel !== target));
    });
  });

  const respawnBtn = document.getElementById('respawn-btn');
  const respawnCountEl = document.getElementById('respawn-count');
  let respawns = 127;
  if (respawnBtn && respawnCountEl) {
    respawnBtn.addEventListener('click', () => {
      respawns++;
      respawnCountEl.textContent = respawns;
      const messages = [
        'Respawned! Trying again...',
        'Skill issue detected. Retrying...',
        'Still standing! +1 determination',
        'Coding compiled? Nope. Respawning!'
      ];
      showToast(messages[respawns % messages.length]);
    });
  }

  /* --- 10. COPY SOCIAL HANDLES --- */
  document.querySelectorAll('.copy-btn[data-copy]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const text = btn.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          showToast(`Copied: ${text}`);
        }).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    });
  });

  function fallbackCopy(text) {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
    showToast(`Copied: ${text}`);
  }

  /* --- 11. RAINBOW MATRIX RAIN EFFECT --- */
  const matrixCanvas = document.getElementById('matrix-canvas');
  const matrixToggle = document.getElementById('matrix-toggle');
  let matrixInterval = null;
  let matrixManual = false;

  if (matrixCanvas) {
    const ctx = matrixCanvas.getContext('2d');
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()<>{}[]/';
    const fontSize = 15;
    let columns = 0;
    let drops = [];

    function initMatrix() {
      matrixCanvas.width = window.innerWidth;
      matrixCanvas.height = window.innerHeight;
      columns = Math.floor(matrixCanvas.width / fontSize);
      drops = Array(columns).fill(1);
    }
    initMatrix();
    window.addEventListener('resize', initMatrix);

    function drawMatrix() {
      const isDark = html.classList.contains('dark');
      ctx.fillStyle = isDark ? 'rgba(6, 9, 19, 0.12)' : 'rgba(244, 247, 251, 0.14)';
      ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

      ctx.font = fontSize + 'px JetBrains Mono, monospace';
      for (let i = 0; i < drops.length; i++) {
        const char = letters.charAt(Math.floor(Math.random() * letters.length));
        const hue = (i * 11 + drops[i] * 7) % 360;
        ctx.fillStyle = `hsl(${hue}, 95%, ${isDark ? 65 : 46}%)`;
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    function setMatrixActive(active) {
      matrixCanvas.classList.toggle('active', active);
      if (matrixToggle) matrixToggle.classList.toggle('is-active', active);
      if (active) {
        if (!matrixInterval) matrixInterval = setInterval(drawMatrix, 52);
      } else {
        setTimeout(() => {
          if (!matrixCanvas.classList.contains('active') && matrixInterval) {
            clearInterval(matrixInterval);
            matrixInterval = null;
          }
        }, 900);
      }
    }

    if (matrixToggle) {
      matrixToggle.addEventListener('click', () => {
        matrixManual = !matrixManual;
        const playing = music && !music.paused;
        setMatrixActive(matrixManual || playing);
        showToast(matrixManual ? 'Matrix rain ON' : (playing ? 'Matrix synced to music' : 'Matrix rain OFF'));
      });
    }

    window.__setMatrixActive = setMatrixActive;
    window.__isMatrixManual = () => matrixManual;
  }

  /* --- 12. MUSIC PLAYER --- */
  const music = document.getElementById('bg-music');
  const playerCard = document.getElementById('player-card');
  const playBtn = document.getElementById('play-btn');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');
  const timeDisplay = document.getElementById('time-display');
  const muteBtn = document.getElementById('mute-btn');
  const loopBtn = document.getElementById('loop-btn');

  function formatTime(sec) {
    if (!isFinite(sec) || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function updatePlayUI(isPlaying) {
    if (playIcon && pauseIcon) {
      playIcon.classList.toggle('hidden', isPlaying);
      pauseIcon.classList.toggle('hidden', !isPlaying);
    }
    if (playerCard) playerCard.classList.toggle('playing', isPlaying);
    if (window.__setMatrixActive) {
      window.__setMatrixActive(isPlaying || (window.__isMatrixManual && window.__isMatrixManual()));
    }
  }

  if (music && playBtn) {
    playBtn.addEventListener('click', () => {
      if (music.paused) {
        music.play().then(() => {
          updatePlayUI(true);
        }).catch(() => {
          showToast('Audio unavailable right now');
        });
      } else {
        music.pause();
        updatePlayUI(false);
      }
    });

    music.addEventListener('timeupdate', () => {
      if (!music.duration) return;
      const pct = (music.currentTime / music.duration) * 100;
      if (progressBar) progressBar.value = pct;
      if (progressFill) progressFill.style.width = pct + '%';
      if (timeDisplay) {
        timeDisplay.textContent = `${formatTime(music.currentTime)} / ${formatTime(music.duration)}`;
      }
    });

    music.addEventListener('loadedmetadata', () => {
      if (timeDisplay) {
        timeDisplay.textContent = `0:00 / ${formatTime(music.duration)}`;
      }
    });

    music.addEventListener('ended', () => {
      if (!music.loop) updatePlayUI(false);
    });

    if (progressBar) {
      progressBar.addEventListener('input', () => {
        if (!music.duration) return;
        const pct = Number(progressBar.value);
        music.currentTime = (pct / 100) * music.duration;
        if (progressFill) progressFill.style.width = pct + '%';
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        music.muted = !music.muted;
        muteBtn.classList.toggle('active', music.muted);
        showToast(music.muted ? 'Audio muted' : 'Audio unmuted');
      });
    }

    if (loopBtn) {
      loopBtn.addEventListener('click', () => {
        music.loop = !music.loop;
        loopBtn.classList.toggle('active', music.loop);
        showToast(music.loop ? 'Loop enabled' : 'Loop disabled');
      });
    }
  }

  /* --- 13. GALLERY PARTICLE CONSTELLATION CANVAS --- */
  const galleryCanvas = document.getElementById('gallery-canvas');
  if (galleryCanvas) {
    const gctx = galleryCanvas.getContext('2d');
    let w = (galleryCanvas.width = window.innerWidth);
    let h = (galleryCanvas.height = window.innerHeight);

    const particles = Array.from({ length: 58 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 1,
      dx: (Math.random() - 0.5) * 0.55,
      dy: (Math.random() - 0.5) * 0.55
    }));

    function drawParticles() {
      gctx.clearRect(0, 0, w, h);
      const isDark = html.classList.contains('dark');
      const dotColor = isDark ? 'rgba(125, 211, 252, 0.58)' : 'rgba(14, 165, 233, 0.42)';
      const lineRGB = isDark ? '56, 189, 248' : '14, 165, 233';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;

        gctx.beginPath();
        gctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        gctx.fillStyle = dotColor;
        gctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 125) {
            gctx.beginPath();
            gctx.moveTo(p.x, p.y);
            gctx.lineTo(q.x, q.y);
            gctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 125) * 0.22})`;
            gctx.lineWidth = 1;
            gctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawParticles);
    }
    drawParticles();

    window.addEventListener('resize', () => {
      w = galleryCanvas.width = window.innerWidth;
      h = galleryCanvas.height = window.innerHeight;
    });
  }

  /* --- 14. LIGHTBOX VIEWER --- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxIndex = document.getElementById('lightbox-index');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const galleryItems = [...document.querySelectorAll('[data-lightbox]')];
  let currentIdx = 0;

  function openLightbox(idx) {
    if (!lightbox || !galleryItems.length) return;
    currentIdx = (idx + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIdx];
    const img = item.querySelector('img');
    if (lightboxImg && img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    }
    if (lightboxTitle) lightboxTitle.textContent = item.dataset.title || img?.alt || 'Gallery Photo';
    if (lightboxIndex) lightboxIndex.textContent = `${currentIdx + 1} / ${galleryItems.length}`;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => openLightbox(idx));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => openLightbox(currentIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => openLightbox(currentIdx + 1));
  if (lightbox) {
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', e => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
  });
})();
