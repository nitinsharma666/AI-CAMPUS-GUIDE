/**
 * Cinematic Opening Intro Controller & Quantum Particle Canvas
 * Manages the 3-5 second opening experience and continuous morph transition
 */

class CinematicIntroManager {
  constructor() {
    this.container = document.getElementById('cinematic-intro');
    this.appContainer = document.getElementById('app-container');
    this.canvas = document.getElementById('intro-canvas');
    this.progressBar = document.getElementById('intro-bar');
    this.progressFlare = document.getElementById('intro-flare');
    this.progressPercent = document.getElementById('intro-percent');
    this.progressStatus = document.getElementById('intro-status');
    this.skipBtn = document.getElementById('skip-intro-btn');
    this.soundToggleBtn = document.getElementById('intro-sound-toggle');

    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.particles = [];
    this.animationFrameId = null;
    this.progress = 0;
    this.isTransitioning = false;
    this.durationMs = 3800; // 3.8 seconds total cinematic experience
    this.startTime = null;

    this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    this.init();
  }

  init() {
    if (!this.container || !this.canvas) return;

    this.setupCanvas();
    this.initParticles();
    this.bindEvents();
    this.startSequence();
  }

  setupCanvas() {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.canvas.style.width = `${window.innerWidth}px`;
    this.canvas.style.height = `${window.innerHeight}px`;
    this.ctx.scale(dpr, dpr);
  }

  initParticles() {
    this.particles = [];
    const count = Math.min(80, Math.floor(window.innerWidth / 16));
    
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.7 + 0.3,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        color: i % 3 === 0 ? '#00f2fe' : (i % 3 === 1 ? '#8054ff' : '#ffffff')
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.setupCanvas();
      this.initParticles();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    if (this.skipBtn) {
      this.skipBtn.addEventListener('click', () => {
        if (window.soundEngine && window.soundEngine.playClick) window.soundEngine.playClick();
        this.triggerTransition();
      });
    }

    if (this.soundToggleBtn) {
      this.soundToggleBtn.addEventListener('click', () => {
        const isEnabled = (window.soundEngine && window.soundEngine.toggle) ? window.soundEngine.toggle() : false;
        const text = this.soundToggleBtn.querySelector('.sound-btn-text');
        const icon = this.soundToggleBtn.querySelector('.sound-icon');
        
        if (isEnabled) {
          text.textContent = 'Sound: On';
          icon.classList.remove('icon-muted');
          icon.innerHTML = `
            <path d="M11 5L6 9H2V15H6L11 19V5Z" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
          `;
          if (window.soundEngine && window.soundEngine.playIntroSwell) window.soundEngine.playIntroSwell();
        } else {
          text.textContent = 'Sound: Off';
          icon.classList.add('icon-muted');
          icon.innerHTML = `
            <path d="M11 5L6 9H2V15H6L11 19V5Z" />
            <path d="M23 9L17 15M17 9L23 15" class="sound-cross"/>
          `;
        }
      });
    }
  }

  startSequence() {
    this.startTime = performance.now();
    this.isTransitioning = false;
    this.container.classList.remove('transitioning', 'intro-hidden');
    document.body.classList.add('intro-active');
    
    // Play subtle swell if sound was previously enabled
    if (window.soundEngine && window.soundEngine.enabled) {
      window.soundEngine.playIntroSwell();
    }

    this.renderLoop();
  }

  renderLoop(now = performance.now()) {
    if (this.isTransitioning) return;

    // Calculate Progress over duration
    const elapsed = now - this.startTime;
    const rawProgress = Math.min(1, elapsed / this.durationMs);

    // Easing the progress curve for a cinematic ramp-up
    const easeProgress = Math.pow(rawProgress, 1.25);
    const percentage = Math.floor(easeProgress * 100);

    // Update UI elements
    if (this.progressBar) {
      this.progressBar.style.width = `${easeProgress * 100}%`;
    }
    if (this.progressFlare) {
      this.progressFlare.style.left = `${easeProgress * 100}%`;
      this.progressFlare.style.opacity = easeProgress > 0.05 ? '1' : '0';
    }
    if (this.progressPercent) {
      this.progressPercent.textContent = `${percentage}%`;
    }

    // Dynamic High-Tech Status Readout
    if (this.progressStatus) {
      if (percentage < 25) {
        this.progressStatus.textContent = 'SYNCHRONIZING NEURAL CORE...';
      } else if (percentage < 55) {
        this.progressStatus.textContent = 'CONNECTING CAMPUS ONTOLOGY...';
      } else if (percentage < 85) {
        this.progressStatus.textContent = 'CALIBRATING ACADEMIC REASONING...';
      } else if (percentage < 100) {
        this.progressStatus.textContent = 'NEURAL COMPANION READY...';
      } else {
        this.progressStatus.textContent = 'INITIALIZATION COMPLETE';
      }
    }

    // Draw Particle Web Canvas
    this.drawParticles();

    // Check completion condition
    if (rawProgress >= 1) {
      this.triggerTransition();
      return;
    }

    this.animationFrameId = requestAnimationFrame((timestamp) => this.renderLoop(timestamp));
  }

  drawParticles() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      p.x += p.vx;
      p.y += p.vy;

      // Wrap around bounds
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Pulse alpha
      p.alpha += Math.sin(performance.now() * p.pulseSpeed * 0.05) * 0.01;
      p.alpha = Math.max(0.2, Math.min(0.9, p.alpha));

      // Draw particle dot
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.alpha;
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = p.color;
      this.ctx.fill();

      // Connect nearby particles with luminous cyber lines
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = '#00f2fe';
          this.ctx.globalAlpha = (1 - dist / 110) * 0.22;
          this.ctx.lineWidth = 0.8;
          this.ctx.stroke();
        }
      }
    }

    this.ctx.globalAlpha = 1;
    this.ctx.shadowBlur = 0;
  }

  triggerTransition() {
    if (this.isTransitioning) return;
    this.isTransitioning = true;

    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }

    // Play cinematic sound transition
    if (window.soundEngine && window.soundEngine.playTransitionWarp) {
      window.soundEngine.playTransitionWarp();
    }

    // 1. Add transitioning class to intro (blurs, zooms slightly, fades out)
    this.container.classList.add('transitioning');

    // 2. Reveal the main chat app smoothly without any sudden jump or reload
    this.appContainer.classList.add('ready');

    // 3. After transition animation finishes, cleanup intro
    setTimeout(() => {
      this.container.classList.add('intro-hidden');
      document.body.classList.remove('intro-active');

      // Autofocus chat input for instant conversation ready
      const input = document.getElementById('user-input-textarea');
      if (input) {
        input.focus();
      }
    }, 850);
  }

  replay() {
    this.isTransitioning = false;
    this.container.classList.remove('intro-hidden');
    
    // Quick tick before removing transitioning for smooth re-entry
    requestAnimationFrame(() => {
      this.container.classList.remove('transitioning');
      this.appContainer.classList.remove('ready');
      document.body.classList.add('intro-active');
      this.initParticles();
      this.startSequence();
    });
  }
}

window.introManager = null;
document.addEventListener('DOMContentLoaded', () => {
  window.introManager = new CinematicIntroManager();
});
