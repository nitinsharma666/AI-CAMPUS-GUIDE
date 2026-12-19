/**
 * JKLU AI Campus Buddy - Grand Welcome Immersion Controller
 * 
 * Delivers a cinematic, light-themed welcome experience:
 * - High-resolution continuous campus aerial drone video backdrop with seamless loop
 * - Floating glass emblem pedestal with ambient radiant breathing aura
 * - Dynamic "jklu" harmonic typewriter animation with surge bloom & university credentials
 * - Continuous ambient particle simulation and interactive 3D mouse parallax
 * - STRICT USER-GATE: Plays continuously without auto-advancing; transitions ONLY on Enter key
 */

class OpeningAnimationManager {
  constructor() {
    this.screen = document.getElementById('opening-screen') || document.getElementById('welcome-screen');
    this.appContainer = document.getElementById('app-container');
    this.canvas = document.getElementById('opening-canvas') || document.getElementById('welcome-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;

    // Aerial drone video background
    this.video = document.getElementById('campus-drone-video');

    // Action & audio controls
    this.soundToggleBtn = document.getElementById('intro-sound-toggle');
    this.skipBtn = document.getElementById('intro-skip-btn');
    this.enterMainBtn = document.getElementById('enter-campus-main-btn');
    this.sidebarReplayBtn = document.getElementById('sidebar-replay-intro-btn');

    // Grand welcome stage elements
    this.contentStage = document.getElementById('opening-content-stage');
    this.typedTextEl = document.getElementById('jklu-typed-text');
    this.cursorEl = document.getElementById('jklu-cursor');
    this.subtextEl = document.getElementById('jklu-subtext');
    this.taglineEl = document.getElementById('jklu-tagline');
    this.dividerEl = document.getElementById('jklu-divider');
    this.logoBoxEl = document.getElementById('opening-logo-box');
    this.communityCard = document.getElementById('finale-community-card');
    this.enterHint = document.getElementById('intro-enter-hint');

    // Diamond student onboarding stage elements
    this.onboardingStage = document.getElementById('student-onboarding-stage');
    this.onboardingForm = document.getElementById('student-onboarding-form');
    this.nameInput = document.getElementById('student-name-input');
    this.rollInput = document.getElementById('student-roll-input');
    this.yearSelect = document.getElementById('student-year-select');
    this.sectionSelect = document.getElementById('student-section-select');
    this.headerBadge = document.getElementById('header-student-badge');

    // Ambient particle simulation state
    this.particles = [];
    this.bokehOrbs = [];
    this.canvasAnimId = null;

    // Playback state
    this.isTransitioning = false;
    this.hasCompleted = false;
    this.isOnboardingActive = false;
    this.typeTimeouts = [];
    this.continuousAnimTimer = null;
    this.transitionCleanupTimer = null;

    // Mouse parallax
    this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, targetX: 0, targetY: 0 };

    this.init();
  }

  init() {
    if (!this.screen) return;

    // Support explicit bypass via URL parameter (?skip_intro=1)
    const urlParams = new URLSearchParams(window.location.search);
    const shouldSkip = urlParams.get('skip_intro') === '1' || urlParams.get('no_intro') === '1';

    if (shouldSkip) {
      this.hasCompleted = true;
      this.screen.classList.add('opening-hidden', 'welcome-hidden');
      document.body.classList.remove('intro-active', 'welcome-active');
      if (this.appContainer) {
        this.appContainer.classList.add('ready');
      }
      setTimeout(() => {
        const input = document.getElementById('user-input-textarea');
        if (input) input.focus();
      }, 80);
      return;
    }

    this.preloadImages();
    this.setupCanvas();
    this.initParticles();
    this.bindEvents();
    this.updateHeaderBadge();
    this.startAmbientCanvas();
    this.startWelcomeSequence();
  }

  preloadImages() {
    const urls = [
      'assets/college-logo.svg',
      'assets/college-logo.png',
      'assets/jklu-main-banner.webp'
    ];
    urls.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }

  setupCanvas() {
    if (!this.canvas || !this.ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.canvas.style.width = `${window.innerWidth}px`;
    this.canvas.style.height = `${window.innerHeight}px`;
    this.ctx.scale(dpr, dpr);
  }

  initParticles() {
    this.particles = [];
    this.bokehOrbs = [];

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Warm floating sunlit embers & intellect particles (55 items)
    const particleCount = Math.min(55, Math.floor(width / 24));
    const palette = ['#0036a1', '#0066cc', '#ff6600', '#ffffff', '#ff9933'];

    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: -0.2 - Math.random() * 0.38,
        radius: Math.random() * 1.8 + 0.6,
        alpha: Math.random() * 0.45 + 0.25,
        baseAlpha: Math.random() * 0.45 + 0.25,
        pulseSpeed: 0.02 + Math.random() * 0.02,
        color: palette[i % palette.length],
        layer: Math.random() > 0.5 ? 1 : 2
      });
    }

    // Cinematic light bokeh orbs
    const bokehCount = 10;
    for (let i = 0; i < bokehCount; i++) {
      this.bokehOrbs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        radius: Math.random() * 32 + 16,
        alpha: Math.random() * 0.06 + 0.02,
        color: i % 2 === 0 ? 'rgba(0, 54, 161,' : 'rgba(255, 102, 0,'
      });
    }
  }

  bindEvents() {
    this._lastViewportWidth = window.innerWidth;
    window.addEventListener('resize', () => {
      this.setupCanvas();
      // Only re-seed particles when width changes meaningfully (avoid Android keyboard resize jank)
      if (Math.abs(window.innerWidth - this._lastViewportWidth) > 12) {
        this._lastViewportWidth = window.innerWidth;
        this.initParticles();
      }
    });

    // 3D Parallax on mouse movement
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      this.mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      this.updateParallax();
    });

    // Sound toggle button
    if (this.soundToggleBtn) {
      this.soundToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleSound();
      });
    }

    // Step Inside Buttons (Main CTA & Top Header)
    if (this.enterMainBtn) {
      this.enterMainBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.unlockAudio();
        if (window.soundEngine) {
          window.soundEngine.playEnterSound();
        }
        if (this.isOnboardingOpen()) {
          this.submitOnboardingForm();
        } else {
          this.showStudentOnboarding();
        }
      });
    }

    if (this.skipBtn) {
      this.skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.unlockAudio();
        if (window.soundEngine) {
          window.soundEngine.playEnterSound();
        }
        if (this.isOnboardingOpen()) {
          this.submitOnboardingForm();
        } else {
          this.showStudentOnboarding();
        }
      });
    }

    // Onboarding Form submission
    if (this.onboardingForm) {
      this.onboardingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (window.soundEngine) {
          window.soundEngine.playEnterSound();
        }
        this.submitOnboardingForm();
      });
    }

    // Reopen onboarding when user clicks student badge in chat header
    if (this.headerBadge) {
      this.headerBadge.addEventListener('click', (e) => {
        e.preventDefault();
        this.reopenStudentOnboarding();
      });
    }

    // Soft UI Tap sound on cursor/touch taps (no clicky sound, no typing sound)
    const tapInteractiveElements = [
      this.enterMainBtn,
      this.skipBtn,
      this.headerBadge,
      document.getElementById('diamond-submit-btn'),
      this.yearSelect,
      this.sectionSelect,
      this.nameInput,
      this.rollInput
    ];
    tapInteractiveElements.forEach(el => {
      if (!el) return;
      el.addEventListener('pointerdown', (e) => {
        if (window.soundEngine) {
          window.soundEngine.playTap();
        }
      });
    });

    // Sidebar replay button
    if (this.sidebarReplayBtn) {
      this.sidebarReplayBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.replay();
      });
    }

    // GLOBAL KEYBOARD NAVIGATION: Enter key is the master key to enter with ZERO DELAY
    window.addEventListener('keydown', (e) => {
      if (this.hasCompleted || this.isTransitioning) return;

      const targetTag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      const isFormControl = targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT' || (e.target && e.target.isContentEditable);

      if (e.key === 'Enter') {
        // Avoid hijacking Enter while user is choosing an option inside a native <select> dropdown
        if (targetTag === 'SELECT') return;
        // Zero-Latency Immediate Entering Sound
        if (window.soundEngine) {
          window.soundEngine.playEnterSound();
        }
        e.preventDefault();

        if (this.isOnboardingOpen()) {
          this.submitOnboardingForm();
        } else {
          this.unlockAudio();
          this.showStudentOnboarding();
        }
      } else if (e.key === 'Escape') {
        if (this.isOnboardingOpen()) {
          e.preventDefault();
          this.submitOnboardingForm();
        } else {
          e.preventDefault();
          this.unlockAudio();
          this.showStudentOnboarding();
        }
      } else if (e.key.toLowerCase() === 'm' && !isFormControl && !this.isOnboardingOpen()) {
        e.preventDefault();
        this.toggleSound();
      }
    });

    // Click anywhere on screen unlocks audio context
    this.screen.addEventListener('click', () => {
      this.unlockAudio();
    });
  }

  unlockAudio() {
    if (window.soundEngine && !window.soundEngine.ctx) {
      window.soundEngine.init();
    }
  }

  toggleSound() {
    if (!window.soundEngine) return;
    const isNowEnabled = window.soundEngine.toggle();

    if (this.soundToggleBtn) {
      const onIcon = this.soundToggleBtn.querySelector('.sound-on-icon');
      const offIcon = this.soundToggleBtn.querySelector('.sound-off-icon');
      const label = this.soundToggleBtn.querySelector('.cinematic-sound-label');

      if (isNowEnabled) {
        if (onIcon) onIcon.style.display = 'block';
        if (offIcon) offIcon.style.display = 'none';
        if (label) label.textContent = 'Audio On';
        this.soundToggleBtn.classList.remove('muted');
        window.soundEngine.playJKLUChord();
      } else {
        if (onIcon) onIcon.style.display = 'none';
        if (offIcon) offIcon.style.display = 'block';
        if (label) label.textContent = 'Muted';
        this.soundToggleBtn.classList.add('muted');
      }
    }
  }

  updateParallax() {
    if (this.isTransitioning) return;
    const tiltX = this.mouse.targetY * -4;
    const tiltY = this.mouse.targetX * 5;
    const transX = this.mouse.targetX * 9;
    const transY = this.mouse.targetY * 6;

    if (this.contentStage && this.contentStage.classList.contains('visible')) {
      this.contentStage.style.transform = `translate3d(${transX}px, ${transY}px, 0) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    }
  }

  startAmbientCanvas() {
    if (!this.ctx) return;

    const render = () => {
      if (this.hasCompleted && this.screen.classList.contains('opening-hidden')) {
        return;
      }

      const width = window.innerWidth;
      const height = window.innerHeight;
      this.ctx.clearRect(0, 0, width, height);

      // Bokeh orbs
      for (let i = 0; i < this.bokehOrbs.length; i++) {
        const b = this.bokehOrbs[i];
        b.x += b.vx;
        b.y += b.vy;

        if (b.x < -b.radius) b.x = width + b.radius;
        if (b.x > width + b.radius) b.x = -b.radius;
        if (b.y < -b.radius) b.y = height + b.radius;
        if (b.y > height + b.radius) b.y = -b.radius;

        const grad = this.ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        grad.addColorStop(0, `${b.color} ${b.alpha * 1.5})`);
        grad.addColorStop(1, `${b.color} 0)`);

        this.ctx.beginPath();
        this.ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = grad;
        this.ctx.fill();
      }

      // Floating dust motes & campus embers
      const now = performance.now();
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.x += p.vx + Math.sin(now * 0.001 + i) * 0.15;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        p.alpha = p.baseAlpha + Math.sin(now * p.pulseSpeed * 0.05) * 0.16;
        p.alpha = Math.max(0.12, Math.min(0.9, p.alpha));

        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = p.color;
        this.ctx.globalAlpha = p.alpha;
        this.ctx.shadowBlur = p.layer === 2 ? 8 : 3;
        this.ctx.shadowColor = p.color;
        this.ctx.fill();
      }

      this.ctx.globalAlpha = 1;
      this.ctx.shadowBlur = 0;

      this.canvasAnimId = requestAnimationFrame(render);
    };

    render();
  }

  startWelcomeSequence() {
    this.isTransitioning = false;
    this.hasCompleted = false;
    this.clearTimeouts();
    document.body.classList.add('intro-active');
    this.screen.classList.remove('transitioning', 'opening-hidden', 'welcome-hidden');

    // Start continuous drone video playback in loop
    if (this.video) {
      this.video.currentTime = 0;
      this.video.loop = true;
      const playPromise = this.video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }

    // Present the center stage with camera dolly in
    if (this.contentStage) {
      this.contentStage.classList.remove('visible');
      void this.contentStage.offsetWidth;
      this.contentStage.classList.add('visible');
    }

    // Launch welcome typewriter & surge animation
    this.playWelcomeAnimation();
  }

  // Grand Welcome Typewriter Animation for "jklu" with keystroke sounds and bloom surge
  playWelcomeAnimation() {
    this.clearTypeTimeouts();

    if (this.typedTextEl) {
      this.typedTextEl.textContent = '';
      this.typedTextEl.classList.remove('surge', 'char-pop');
    }
    if (this.subtextEl) this.subtextEl.classList.remove('visible');
    if (this.taglineEl) this.taglineEl.classList.remove('visible');
    if (this.dividerEl) this.dividerEl.classList.remove('visible');
    if (this.cursorEl) this.cursorEl.style.display = 'inline-block';

    const steps = [
      { text: 'j', delay: 350, idx: 0 },
      { text: 'jk', delay: 720, idx: 1 },
      { text: 'jkl', delay: 1080, idx: 2 },
      { text: 'jklu', delay: 1440, idx: 3 }
    ];

    steps.forEach(step => {
      const t = setTimeout(() => {
        if (this.isTransitioning) return;
        if (this.typedTextEl) {
          this.typedTextEl.textContent = step.text;
          this.typedTextEl.classList.remove('char-pop');
          void this.typedTextEl.offsetWidth;
          this.typedTextEl.classList.add('char-pop');
        }
        if (window.soundEngine) {
          window.soundEngine.playKeyStroke(step.idx);
        }
      }, step.delay);
      this.typeTimeouts.push(t);
    });

    // Surge bloom at 1850ms: Reveal university identity & credentials
    const bloomTimeout = setTimeout(() => {
      if (this.isTransitioning || this.isOnboardingActive || this.isOnboardingOpen()) return;
      if (this.typedTextEl) {
        this.typedTextEl.classList.remove('char-pop');
        this.typedTextEl.classList.add('surge');
      }
      if (this.dividerEl) this.dividerEl.classList.add('visible');
      if (this.subtextEl) this.subtextEl.classList.add('visible');
      if (this.taglineEl) this.taglineEl.classList.add('visible');

      if (window.soundEngine) {
        window.soundEngine.playJKLUChord();
      }

      // Schedule continuous looping pulse: do NOT auto-transition; wait for Enter key!
      this.scheduleContinuousAnimation();
    }, 1850);
    this.typeTimeouts.push(bloomTimeout);
  }

  // Continuous animation cycle: keeps the visual stage alive and vibrant without repeating background audio
  scheduleContinuousAnimation() {
    if (this.continuousAnimTimer) {
      clearTimeout(this.continuousAnimTimer);
      this.continuousAnimTimer = null;
    }

    this.continuousAnimTimer = setTimeout(() => {
      if (this.hasCompleted || this.isTransitioning || this.isOnboardingActive || this.isOnboardingOpen()) return;

      // Subtle luminous surge pulse on "jklu"
      if (this.typedTextEl) {
        this.typedTextEl.classList.remove('surge');
        void this.typedTextEl.offsetWidth;
        this.typedTextEl.classList.add('surge');
      }

      // Ensure drone video remains playing
      if (this.video && this.video.paused) {
        this.video.play().catch(() => {});
      }

      // Loop continuously for visual stage pulse only (audio is completely silent)
      this.scheduleContinuousAnimation();
    }, 8500);
  }

  clearTypeTimeouts() {
    this.typeTimeouts.forEach(t => clearTimeout(t));
    this.typeTimeouts = [];
  }

  clearTimeouts() {
    this.clearTypeTimeouts();
    if (this.continuousAnimTimer) {
      clearTimeout(this.continuousAnimTimer);
      this.continuousAnimTimer = null;
    }
    if (this.transitionCleanupTimer) {
      clearTimeout(this.transitionCleanupTimer);
      this.transitionCleanupTimer = null;
    }
  }

  // Seamless cinematic warp into the main chat page (ONLY triggered by user pressing Enter or clicking)
  transitionToMainPage() {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    this.hasCompleted = true;
    this.isOnboardingActive = false;
    this.clearTimeouts();

    if (this.onboardingStage) {
      this.onboardingStage.style.display = 'none';
    }

    // Remember user entry
    try {
      localStorage.setItem('jklu_has_seen_intro', 'true');
    } catch (e) {}

    // Pause video & stop background particle loop to keep Android UI/network fast during chat
    if (this.video) {
      try {
        this.video.pause();
      } catch (e) {}
    }
    if (this.canvasAnimId) {
      cancelAnimationFrame(this.canvasAnimId);
      this.canvasAnimId = null;
    }

    // 1. Opening screen blurs, expands slightly and dissolves
    this.screen.classList.add('transitioning');

    // 2. Main interface glides into focus
    if (this.appContainer) {
      this.appContainer.classList.add('ready');
    }

    // 3. Complete transition cleanup
    this.transitionCleanupTimer = setTimeout(() => {
      this.transitionCleanupTimer = null;
      this.screen.classList.add('opening-hidden', 'welcome-hidden');
      document.body.classList.remove('intro-active', 'welcome-active');

      // Autofocus composer input box only on desktop (avoid forcing virtual keyboard open on Android before user taps)
      const input = document.getElementById('user-input-textarea');
      if (input && window.innerWidth > 768) {
        input.focus();
      }
    }, 850);
  }

  // Compatibility helper
  transitionToChat(callback) {
    this.transitionToMainPage();
    if (callback) callback();
  }

  isOnboardingOpen() {
    return this.onboardingStage && this.onboardingStage.style.display !== 'none';
  }

  showStudentOnboarding() {
    if (!this.onboardingStage) {
      this.transitionToMainPage();
      return;
    }

    // Set onboarding active flag & instantly kill any lingering background audio or repeating timers
    this.isOnboardingActive = true;
    this.clearTimeouts();
    if (window.soundEngine) {
      window.soundEngine.stopAllAudio();
    }

    // Smoothly fade out initial content stage
    if (this.contentStage) {
      this.contentStage.style.transition = 'opacity 0.32s ease, transform 0.32s ease';
      this.contentStage.style.opacity = '0';
      this.contentStage.style.transform = 'scale(0.94)';
      setTimeout(() => {
        if (this.contentStage) this.contentStage.style.display = 'none';
      }, 320);
    }

    if (this.enterHint) {
      this.enterHint.style.display = 'none';
    }

    // Ensure continuous drone video plays in background
    if (this.video && this.video.paused) {
      this.video.play().catch(() => {});
    }

    // Populate existing profile or defaults
    const profile = this.getSavedStudentProfile();
    if (this.nameInput) this.nameInput.value = profile.name || 'Rohan';
    if (this.rollInput) this.rollInput.value = profile.rollNo || '2026BTECH042';
    if (this.yearSelect) this.yearSelect.value = profile.year || '1st Year (Fresher)';
    if (this.sectionSelect) this.sectionSelect.value = profile.section || 'Section C';

    // Reveal 3D crystal glass onboarding screen over 50-60% dimmed video
    this.onboardingStage.style.display = 'flex';

    // Play subtle soft tap sound on appearance
    if (window.soundEngine) {
      window.soundEngine.playTap();
    }

    setTimeout(() => {
      if (this.nameInput && window.innerWidth > 768) {
        this.nameInput.focus();
        this.nameInput.select();
      }
    }, 180);
  }

  submitOnboardingForm() {
    const nameVal = (this.nameInput?.value || '').trim() || 'Rohan';
    const rollVal = (this.rollInput?.value || '').trim() || '2026BTECH042';
    const yearVal = this.yearSelect?.value || '1st Year (Fresher)';
    const sectionVal = this.sectionSelect?.value || 'Section C';

    const profile = {
      name: nameVal,
      rollNo: rollVal,
      year: yearVal,
      section: sectionVal,
      savedAt: new Date().toISOString()
    };

    this.saveStudentProfile(profile);
    this.transitionToMainPage();
  }

  reopenStudentOnboarding() {
    if (!this.onboardingStage) return;

    this.isTransitioning = false;
    this.hasCompleted = false;

    // Bring back opening screen in dimmed mode
    this.screen.classList.remove('opening-hidden', 'welcome-hidden', 'transitioning');
    document.body.classList.add('intro-active');

    if (this.contentStage) {
      this.contentStage.style.display = 'none';
    }

    if (this.video && this.video.paused) {
      try {
        this.video.play().catch(() => {});
      } catch (e) {}
    }

    this.showStudentOnboarding();
  }

  getSavedStudentProfile() {
    try {
      const raw = localStorage.getItem('jklu_student_profile');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      name: 'Rohan',
      rollNo: '2026BTECH042',
      year: '1st Year (Fresher)',
      section: 'Section C'
    };
  }

  saveStudentProfile(profile) {
    try {
      localStorage.setItem('jklu_student_profile', JSON.stringify(profile));
    } catch (e) {}

    window.dispatchEvent(new CustomEvent('studentProfileUpdated', { detail: profile }));
    this.updateHeaderBadge(profile);
  }

  updateHeaderBadge(profile) {
    const p = profile || this.getSavedStudentProfile();
    const nameEl = document.getElementById('student-pill-name');
    const metaEl = document.getElementById('student-pill-meta');
    if (nameEl) nameEl.textContent = p.name || 'Student';
    if (metaEl) {
      const shortYear = (p.year || '1st Year').replace(' (Fresher)', '').replace('Year', 'Yr');
      metaEl.textContent = `${p.section || 'Sec C'} • ${shortYear}`;
    }
  }

  // Replay feature: lets any student or faculty relive the intro anytime
  replay() {
    this.isTransitioning = false;
    this.hasCompleted = false;
    this.isOnboardingActive = false;
    this.clearTimeouts();

    if (this.onboardingStage) {
      this.onboardingStage.style.display = 'none';
    }
    if (this.contentStage) {
      this.contentStage.style.display = '';
      this.contentStage.style.opacity = '';
      this.contentStage.style.transform = '';
      this.contentStage.style.transition = '';
    }
    if (this.enterHint) {
      this.enterHint.style.display = '';
    }

    this.screen.classList.remove('opening-hidden', 'welcome-hidden', 'transitioning');
    if (this.appContainer) {
      this.appContainer.classList.remove('ready');
    }
    document.body.classList.add('intro-active');

    // Reset typewriter text and elements
    if (this.typedTextEl) {
      this.typedTextEl.textContent = '';
      this.typedTextEl.classList.remove('surge', 'char-pop');
    }
    if (this.subtextEl) this.subtextEl.classList.remove('visible');
    if (this.taglineEl) this.taglineEl.classList.remove('visible');
    if (this.dividerEl) this.dividerEl.classList.remove('visible');

    if (this.canvasAnimId) {
      cancelAnimationFrame(this.canvasAnimId);
      this.canvasAnimId = null;
    }

    this.setupCanvas();
    this.initParticles();
    this.startAmbientCanvas();

    if (this.video) {
      try {
        this.video.currentTime = 0;
        this.video.play().catch(() => {});
      } catch (e) {}
    }

    this.startWelcomeSequence();
  }
}

// Global initialization & aliases for compatibility across components
window.openingManager = null;
window.welcomeManager = null;
window.introManager = null;

document.addEventListener('DOMContentLoaded', () => {
  const manager = new OpeningAnimationManager();
  window.openingManager = manager;
  window.welcomeManager = manager;
  window.introManager = manager;
});
