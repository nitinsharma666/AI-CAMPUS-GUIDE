/**
 * AI Campus Buddy - ChatGPT-Style Conversational Engine
 * Clean, feature-focused, authentic AI scholar dialog without administrative clutter
 */

// Module-level high-speed in-memory caches (5-minute TTL)
const campusKnowledgeCache = new Map();
const campusImageCache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000;

function getCachedKnowledge(key) {
  if (!key) return null;
  const item = campusKnowledgeCache.get(key.toLowerCase().trim());
  if (item && (Date.now() - item.timestamp < CACHE_TTL_MS)) {
    return item.data;
  }
  return null;
}

function setCachedKnowledge(key, data) {
  if (!key || !data) return;
  if (campusKnowledgeCache.size > 200) {
    const firstKey = campusKnowledgeCache.keys().next().value;
    campusKnowledgeCache.delete(firstKey);
  }
  campusKnowledgeCache.set(key.toLowerCase().trim(), {
    data,
    timestamp: Date.now()
  });
}

function getCachedImage(key) {
  if (!key) return null;
  const item = campusImageCache.get(key.toLowerCase().trim());
  if (item && (Date.now() - item.timestamp < CACHE_TTL_MS)) {
    return item.data;
  }
  return null;
}

function setCachedImage(key, data) {
  if (!key || !data) return;
  if (campusImageCache.size > 200) {
    const firstKey = campusImageCache.keys().next().value;
    campusImageCache.delete(firstKey);
  }
  campusImageCache.set(key.toLowerCase().trim(), {
    data,
    timestamp: Date.now()
  });
}

class ChatEngine {
  constructor() {
    this.messagesStream = document.getElementById('messages-stream');
    this.welcomeHero = document.getElementById('welcome-hero');
    this.chatViewport = document.getElementById('chat-viewport');
    this.chatForm = document.getElementById('chat-form');
    this.inputBox = document.getElementById('user-input-textarea');
    this.sendBtn = document.getElementById('send-btn');
    this.newChatBtn = document.getElementById('new-chat-btn');
    this.searchBar = document.getElementById('chat-search-input');
    this.historyToday = document.getElementById('history-today');
    this.historyRecent = document.getElementById('history-recent');
    this.scrollBottomBtn = document.getElementById('scroll-bottom-btn');
    this.sidebar = document.getElementById('chat-sidebar');
    this.sidebarBackdrop = document.getElementById('sidebar-backdrop');
    this.sidebarCloseBtn = document.getElementById('sidebar-close-btn');
    this.sidebarOpenBtn = document.getElementById('sidebar-open-btn');
    this.clearChatBtn = document.getElementById('header-clear-btn');
    this.replayIntroBtn = document.getElementById('replay-intro-btn');
    this.headerSoundBtn = document.getElementById('header-sound-btn');
    this.attachFileBtn = document.getElementById('attach-file-btn');
    this.hiddenFileInput = document.getElementById('hidden-file-input');
    this.attachmentPreview = document.getElementById('attachment-preview');
    this.fileChipName = document.getElementById('file-chip-name');
    this.chipRemoveBtn = document.getElementById('chip-remove-btn');
    this.micBtn = document.getElementById('mic-input-btn');
    
    // Minimalist ChatGPT Voice Mode elements
    this.headerVoiceBtn = document.getElementById('header-voice-mode-btn');
    this.composerVoiceBtn = document.getElementById('composer-voice-mode-btn');
    this.voiceOverlay = document.getElementById('chatgpt-voice-overlay');
    this.voiceCloseBtn = document.getElementById('voice-modal-close-btn');
    this.voiceBottomCrossBtn = document.getElementById('voice-bottom-cross-btn');
    this.voiceOrb = document.getElementById('chatgpt-voice-orb');
    this.voiceMinimalStage = document.querySelector('.voice-minimal-stage');
    this.voiceSubtitleText = document.getElementById('voice-subtitle-text');
    this.settingTtsToggle = document.getElementById('setting-tts-toggle');
    this.settingVoiceLoopToggle = document.getElementById('setting-voice-loop-toggle');

    // Voice Engine State (Single Persistent Session, Zero Looping Prompts)
    this.isVoiceModeActive = false;
    this.isAiSpeaking = false;
    this.isProcessingVoiceTurn = false;
    this.micPermissionBlocked = false;
    this.micStream = null;
    this.voiceState = 'IDLE'; // 'IDLE', 'LISTENING', 'THINKING', 'SPEAKING'
    this.autoTtsEnabled = false;
    this.voiceLoopEnabled = true;
    this.voiceRecognition = null;
    this.speechUtterance = null;
    this.voiceSilenceTimer = null;
    this.lastVoiceInputTranscript = '';

    // Settings modal elements
    this.settingsBtn = document.getElementById('settings-trigger-btn');
    this.settingsModal = document.getElementById('settings-modal');
    this.settingsCloseBtn = document.getElementById('settings-close-btn');
    this.settingSoundToggle = document.getElementById('setting-sound-toggle');

    // Image lightbox modal elements
    this.lightboxModal = document.getElementById('image-lightbox-modal');
    this.lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    this.lightboxBackdrop = document.getElementById('lightbox-backdrop');
    this.lightboxImg = document.getElementById('lightbox-img');
    this.lightboxTitle = document.getElementById('lightbox-title');
    this.lightboxCaption = document.getElementById('lightbox-caption');
    this.lightboxAttribution = document.getElementById('lightbox-attribution');
    this.lightboxSourceLink = document.getElementById('lightbox-source-link');
    this.lightboxBadge = document.getElementById('lightbox-badge');

    this.currentChatId = 'session_' + Date.now();
    this.chats = this.loadChats();
    this.isStreaming = false;
    this.isRequestPending = false;
    this.abortStreaming = false;
    this.currentAttachedFile = null;
    this.isVoiceRecording = false;

    this.init();
  }

  init() {
    this.bindEvents();
    this.renderChatHistory();
    this.setupStarterPrompts();
    this.adjustTextareaHeight();
    this.updateStudentWelcomeUI();
    window.addEventListener('studentProfileUpdated', () => this.updateStudentWelcomeUI());
    if (window.soundEngine) {
      this.updateSoundIcon(window.soundEngine.enabled);
    }
  }

  getStudentProfile() {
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

  updateStudentWelcomeUI() {
    const p = this.getStudentProfile();
    if (!p || !this.welcomeHero) return;
    const greetingEl = this.welcomeHero.querySelector('.hero-greeting');
    const subtextEl = this.welcomeHero.querySelector('.hero-subtext');
    if (greetingEl) {
      greetingEl.textContent = `Welcome back, ${p.name || 'Scholar'}!`;
    }
    if (subtextEl) {
      subtextEl.textContent = `Your intelligent academic mentor calibrated for ${p.section || 'Section C'} (${p.year || '1st Year'}) • Roll No: ${p.rollNo || 'JKLU Student'}. Ask about your lectures today, professors, syllabus, or campus life.`;
    }
  }

  loadChats() {
    try {
      const saved = localStorage.getItem('campus_buddy_chats');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}

    // Initial default mock history
    const initial = {
      'chat_default': {
        id: 'chat_default',
        title: 'Fourier Transform & DSP Notes',
        timestamp: Date.now() - 3600000 * 2, // 2 hours ago
        messages: [
          {
            role: 'user',
            content: 'How do I intuitively understand the Discrete Fourier Transform (DFT)?',
            time: '2:15 PM'
          },
          {
            role: 'assistant',
            content: `Think of the **Discrete Fourier Transform (DFT)** like an acoustic prism or an expert audio mixer. 

When you listen to a rich symphony, your ear picks up a single blended pressure wave over time (the *time domain*). The DFT breaks down that complex waveform into its constituent pure musical notes, revealing the exact **amplitude** and **phase** of every frequency ingredient (the *frequency domain*).

### Mathematical Definition
For an $N$-point sequence $x[n]$:
\`\`\`math
X[k] = \\sum_{n=0}^{N-1} x[n] \\cdot e^{-j 2\\pi k n / N}
\`\`\`

### Key Intuitions:
1. **Correlation with Test Probes:** For every frequency bin $k$, you multiply your signal by a rotating complex corkscrew (sine and cosine waves). If your signal contains that frequency, the correlation sums up to a high value.
2. **Orthogonality:** Sinusoids of different integer harmonics cancel each other out over an integer number of cycles.
3. **From DFT to FFT:** The Fast Fourier Transform (FFT) reduces this computation from $\\mathcal{O}(N^2)$ to $\\mathcal{O}(N \\log N)$, making modern telecommunications, speech recognition, and image compression feasible.`,
            time: '2:15 PM'
          }
        ]
      },
      'chat_rec1': {
        id: 'chat_rec1',
        title: 'Undergrad Research Proposal Pitch',
        timestamp: Date.now() - 3600000 * 30, // yesterday
        messages: [
          {
            role: 'user',
            content: 'Review my draft abstract on low-power edge neural network inference.',
            time: 'Yesterday'
          },
          {
            role: 'assistant',
            content: `Your proposal has a solid premise! To make it stand out to faculty reviewers, emphasize the quantitative metric: instead of stating *"improved energy efficiency"*, highlight *"achieving up to 3.4x lower latency at under 500mW power budget via integer quantization."*`,
            time: 'Yesterday'
          }
        ]
      }
    };
    return initial;
  }

  saveChats() {
    try {
      localStorage.setItem('campus_buddy_chats', JSON.stringify(this.chats));
    } catch (e) {}
  }

  bindEvents() {
    // Form submission
    if (this.chatForm) {
      this.chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleUserSubmit();
      });
    }

    // Input auto-grow and Send button activation
    if (this.inputBox) {
      this.inputBox.addEventListener('input', () => {
        this.adjustTextareaHeight();
        this.toggleSendButton();
      });

      this.inputBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          if (!this.sendBtn.disabled) {
            this.handleUserSubmit();
          }
        }
      });
    }

    // New Chat Button
    if (this.newChatBtn) {
      this.newChatBtn.addEventListener('click', () => {
        window.soundEngine.playClick();
        this.startNewConversation();
      });
    }

    // Clear Chat
    if (this.clearChatBtn) {
      this.clearChatBtn.addEventListener('click', () => {
        if (confirm("Clear all messages in the current conversation?")) {
          window.soundEngine.playClick();
          this.clearCurrentConversation();
        }
      });
    }

    // Sidebar Toggles
    if (this.sidebarCloseBtn) {
      this.sidebarCloseBtn.addEventListener('click', () => {
        this.toggleSidebar(false);
      });
    }
    if (this.sidebarOpenBtn) {
      this.sidebarOpenBtn.addEventListener('click', () => {
        this.toggleSidebar(true);
      });
    }
    if (this.sidebarBackdrop) {
      this.sidebarBackdrop.addEventListener('click', () => {
        this.toggleSidebar(false);
      });
    }

    // Replay Intro / Campus Tour Triggers
    const triggerCampusIntro = () => {
      if (window.soundEngine) window.soundEngine.playClick();
      const mgr = window.welcomeManager || window.openingManager || window.introManager;
      if (mgr) {
        if (this.sidebar && this.sidebar.classList.contains('mobile-active')) {
          this.toggleSidebar(false);
        }
        mgr.replay();
      }
    };

    if (this.replayIntroBtn) {
      this.replayIntroBtn.addEventListener('click', triggerCampusIntro);
    }
    const heroTourBtn = document.getElementById('hero-campus-tour-btn');
    if (heroTourBtn) {
      heroTourBtn.addEventListener('click', triggerCampusIntro);
    }
    const sidebarIntroBtn = document.getElementById('sidebar-replay-intro-btn');
    if (sidebarIntroBtn) {
      sidebarIntroBtn.addEventListener('click', (e) => {
        e.preventDefault();
        triggerCampusIntro();
      });
    }

    // Sound toggle in header
    if (this.headerSoundBtn) {
      this.headerSoundBtn.addEventListener('click', () => {
        const isEnabled = window.soundEngine.toggle();
        this.updateSoundIcon(isEnabled);
      });
    }

    // Search bar filter
    if (this.searchBar) {
      this.searchBar.addEventListener('input', (e) => {
        this.filterChatHistory(e.target.value.toLowerCase().trim());
      });
    }

    // Scroll to bottom button
    if (this.chatViewport) {
      this.chatViewport.addEventListener('scroll', () => {
        const distanceToBottom = this.chatViewport.scrollHeight - this.chatViewport.scrollTop - this.chatViewport.clientHeight;
        if (distanceToBottom > 220) {
          this.scrollBottomBtn.classList.add('visible');
        } else {
          this.scrollBottomBtn.classList.remove('visible');
        }
      });
    }

    if (this.scrollBottomBtn) {
      this.scrollBottomBtn.addEventListener('click', () => {
        this.scrollToBottom(true);
      });
    }

    // File Attachment handlers
    if (this.attachFileBtn && this.hiddenFileInput) {
      this.attachFileBtn.addEventListener('click', () => {
        this.hiddenFileInput.click();
      });

      this.hiddenFileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          const file = e.target.files[0];
          this.currentAttachedFile = file;
          this.fileChipName.textContent = file.name;
          this.attachmentPreview.style.display = 'flex';
          window.soundEngine.playClick();
        }
      });
    }

    if (this.chipRemoveBtn) {
      this.chipRemoveBtn.addEventListener('click', () => {
        this.currentAttachedFile = null;
        this.hiddenFileInput.value = '';
        this.attachmentPreview.style.display = 'none';
      });
    }

    // Voice simulation
    if (this.micBtn) {
      this.micBtn.addEventListener('click', () => {
        this.toggleVoiceInput();
      });
    }

    // ChatGPT Minimalist Voice Mode Triggers
    if (this.headerVoiceBtn) {
      this.headerVoiceBtn.addEventListener('click', () => {
        this.openVoiceMode();
      });
    }
    if (this.composerVoiceBtn) {
      this.composerVoiceBtn.addEventListener('click', () => {
        this.openVoiceMode();
      });
    }

    // Voice Overlay Cross (✕) Close Buttons
    if (this.voiceCloseBtn) {
      this.voiceCloseBtn.addEventListener('click', () => {
        this.closeVoiceMode();
      });
    }
    if (this.voiceBottomCrossBtn) {
      this.voiceBottomCrossBtn.addEventListener('click', () => {
        this.closeVoiceMode();
      });
    }
    if (this.voiceOrb) {
      this.voiceOrb.addEventListener('click', () => {
        this.handleVoiceOrbClick();
      });
    }

    // Voice settings toggles
    if (this.settingTtsToggle) {
      this.settingTtsToggle.addEventListener('change', (e) => {
        this.autoTtsEnabled = e.target.checked;
      });
    }
    if (this.settingVoiceLoopToggle) {
      this.settingVoiceLoopToggle.addEventListener('change', (e) => {
        this.voiceLoopEnabled = e.target.checked;
      });
    }

    // Settings Modal
    if (this.settingsBtn && this.settingsModal) {
      this.settingsBtn.addEventListener('click', () => {
        this.settingsModal.style.display = 'flex';
      });
    }
    if (this.settingsCloseBtn && this.settingsModal) {
      this.settingsCloseBtn.addEventListener('click', () => {
        this.settingsModal.style.display = 'none';
      });
    }
    if (this.settingsModal) {
      this.settingsModal.addEventListener('click', (e) => {
        if (e.target === this.settingsModal) {
          this.settingsModal.style.display = 'none';
        }
      });
    }

    // Sound toggle in settings
    if (this.settingSoundToggle) {
      this.settingSoundToggle.addEventListener('change', (e) => {
        window.soundEngine.toggle(e.target.checked);
        this.updateSoundIcon(e.target.checked);
      });
    }

    // Image Lightbox Modal Handlers
    if (this.lightboxCloseBtn) {
      this.lightboxCloseBtn.addEventListener('click', () => {
        this.closeImageLightbox();
      });
    }
    if (this.lightboxBackdrop) {
      this.lightboxBackdrop.addEventListener('click', () => {
        this.closeImageLightbox();
      });
    }

    // Global keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      // Escape: Close Voice Overlay, Lightbox or Modal
      if (e.key === 'Escape') {
        if (this.isVoiceModeActive) {
          this.closeVoiceMode();
          return;
        }
        if (this.lightboxModal && this.lightboxModal.style.display !== 'none') {
          this.closeImageLightbox();
          return;
        }
        if (this.settingsModal && this.settingsModal.style.display !== 'none') {
          this.settingsModal.style.display = 'none';
          return;
        }
      }
      // ⌘N or Ctrl+N: New Chat
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        this.startNewConversation();
      }
      // ⌘[ or Ctrl+[: Toggle Sidebar
      if ((e.metaKey || e.ctrlKey) && e.key === '[') {
        e.preventDefault();
        this.toggleSidebar();
      }
    });
  }

  updateSoundIcon(isEnabled) {
    if (!this.headerSoundBtn) return;
    if (isEnabled) {
      this.headerSoundBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M11 5L6 9H2V15H6L11 19V5Z" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
        </svg>
      `;
      this.headerSoundBtn.style.color = 'var(--accent-cyan)';
    } else {
      this.headerSoundBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M11 5L6 9H2V15H6L11 19V5Z" />
          <path d="M23 9L17 15M17 9L23 15"/>
        </svg>
      `;
      this.headerSoundBtn.style.color = 'var(--text-muted)';
    }
  }

  setupStarterPrompts() {
    const cards = document.querySelectorAll('.starter-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const prompt = card.getAttribute('data-prompt');
        if (prompt) {
          this.inputBox.value = prompt;
          this.adjustTextareaHeight();
          this.toggleSendButton();
          this.handleUserSubmit();
        }
      });
    });
  }

  adjustTextareaHeight() {
    if (!this.inputBox) return;
    this.inputBox.style.height = 'auto';
    this.inputBox.style.height = Math.min(this.inputBox.scrollHeight, 180) + 'px';
  }

  toggleSendButton() {
    if (!this.inputBox || !this.sendBtn) return;
    const hasText = this.inputBox.value.trim().length > 0;
    this.sendBtn.disabled = !hasText && !this.isStreaming;
  }

  toggleSidebar(forceState) {
    if (!this.sidebar) return;
    const isCollapsed = forceState !== undefined ? !forceState : !this.sidebar.classList.contains('collapsed');
    
    if (isCollapsed) {
      this.sidebar.classList.add('collapsed');
      if (this.sidebarBackdrop) this.sidebarBackdrop.classList.remove('active');
    } else {
      this.sidebar.classList.remove('collapsed');
      if (this.sidebarBackdrop && window.innerWidth <= 900) {
        this.sidebarBackdrop.classList.add('active');
      }
    }
  }

  startNewConversation() {
    this.currentChatId = 'session_' + Date.now();
    this.messagesStream.innerHTML = '';
    this.welcomeHero.style.display = 'flex';
    this.renderChatHistory();
    this.inputBox.value = '';
    this.adjustTextareaHeight();
    this.toggleSendButton();
    this.inputBox.focus();
    
    if (window.innerWidth <= 900) {
      this.toggleSidebar(false);
    }
  }

  clearCurrentConversation() {
    this.messagesStream.innerHTML = '';
    this.welcomeHero.style.display = 'flex';
    if (this.chats[this.currentChatId]) {
      this.chats[this.currentChatId].messages = [];
      this.saveChats();
    }
  }

  renderChatHistory() {
    if (!this.historyToday || !this.historyRecent) return;

    this.historyToday.innerHTML = '';
    this.historyRecent.innerHTML = '';

    const sortedChats = Object.values(this.chats).sort((a, b) => b.timestamp - a.timestamp);
    const now = Date.now();
    const oneDay = 24 * 3600 * 1000;

    sortedChats.forEach(chat => {
      const isToday = (now - chat.timestamp) < oneDay;
      const targetContainer = isToday ? this.historyToday : this.historyRecent;

      const item = document.createElement('div');
      item.className = `history-item ${chat.id === this.currentChatId ? 'active' : ''}`;
      item.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <span class="history-title" title="${this.escapeHtml(chat.title)}">${this.escapeHtml(chat.title)}</span>
        <button class="history-delete-btn" title="Delete conversation" data-id="${chat.id}">&times;</button>
      `;

      item.addEventListener('click', (e) => {
        if (e.target.classList.contains('history-delete-btn')) {
          e.stopPropagation();
          this.deleteChat(chat.id);
          return;
        }
        this.loadChat(chat.id);
      });

      targetContainer.appendChild(item);
    });
  }

  filterChatHistory(query) {
    const items = document.querySelectorAll('.history-item');
    items.forEach(item => {
      const title = item.querySelector('.history-title').textContent.toLowerCase();
      if (!query || title.includes(query)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  }

  loadChat(chatId) {
    const chat = this.chats[chatId];
    if (!chat) return;

    this.currentChatId = chatId;
    this.renderChatHistory();

    this.messagesStream.innerHTML = '';
    if (chat.messages && chat.messages.length > 0) {
      this.welcomeHero.style.display = 'none';
      chat.messages.forEach(msg => {
        if (msg.role === 'user') {
          this.appendUserMessage(msg.content, msg.attachment, false);
        } else {
          this.appendAssistantMessage(msg.content, false, msg.images);
        }
      });
      this.scrollToBottom();
    } else {
      this.welcomeHero.style.display = 'flex';
    }

    if (window.innerWidth <= 900) {
      this.toggleSidebar(false);
    }
  }

  deleteChat(chatId) {
    delete this.chats[chatId];
    this.saveChats();
    if (this.currentChatId === chatId) {
      this.startNewConversation();
    } else {
      this.renderChatHistory();
    }
  }

  scrollToBottom(smooth = false) {
    if (!this.chatViewport) return;
    this.chatViewport.scrollTo({
      top: this.chatViewport.scrollHeight,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  // Handle user sending prompt
  async handleUserSubmit() {
    if (this.isStreaming) {
      this.abortStreaming = true;
      if (this.abortController) {
        try { this.abortController.abort(); } catch (e) {}
      }
      return;
    }

    // Prevent duplicate submissions while a request is in flight
    if (this.isRequestPending) {
      return;
    }

    const text = this.inputBox.value.trim();
    if (!text && !this.currentAttachedFile) return;

    if (window.soundEngine.playMessageSent) {
      window.soundEngine.playMessageSent();
    } else {
      window.soundEngine.playClick();
    }

    const attachmentInfo = this.currentAttachedFile ? this.currentAttachedFile.name : null;

    // Reset input box
    this.inputBox.value = '';
    this.adjustTextareaHeight();
    this.toggleSendButton();

    // Clear attachment chip
    if (this.currentAttachedFile) {
      this.currentAttachedFile = null;
      this.hiddenFileInput.value = '';
      this.attachmentPreview.style.display = 'none';
    }

    // Hide welcome screen
    this.welcomeHero.style.display = 'none';

    // Append user message
    this.appendUserMessage(text, attachmentInfo, true);

    // Ensure session exists in history
    if (!this.chats[this.currentChatId]) {
      const title = text.slice(0, 36) + (text.length > 36 ? '...' : '');
      this.chats[this.currentChatId] = {
        id: this.currentChatId,
        title: title || 'New Conversation',
        timestamp: Date.now(),
        messages: []
      };
    }

    this.chats[this.currentChatId].messages.push({
      role: 'user',
      content: text,
      attachment: attachmentInfo,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    this.saveChats();
    this.renderChatHistory();

    // Generate Intelligent Campus Buddy response
    await this.generateResponse(text, attachmentInfo);
  }

  appendUserMessage(text, attachment, animate = true) {
    const row = document.createElement('div');
    row.className = 'message-row user';
    
    let attachmentHtml = '';
    if (attachment) {
      attachmentHtml = `
        <div class="file-chip" style="margin-bottom: 8px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          <span>${this.escapeHtml(attachment)}</span>
        </div>
      `;
    }

    row.innerHTML = `
      <div class="message-body" style="text-align: right;">
        <div class="message-content">
          ${attachmentHtml}
          <div>${this.escapeHtml(text).replace(/\n/g, '<br>')}</div>
        </div>
      </div>
      <div class="message-avatar">
        <span>AR</span>
      </div>
    `;

    this.messagesStream.appendChild(row);
    this.scrollToBottom(animate);
  }

  appendAssistantMessage(markdownContent, animate = true, images = null) {
    const row = document.createElement('div');
    row.className = 'message-row assistant';
    row.innerHTML = `
      <div class="message-avatar">
        <img src="assets/college-logo.png" onerror="this.onerror=null; this.src='assets/college-logo.svg'" alt="Campus Buddy" class="assistant-avatar-img">
      </div>
      <div class="message-body">
        <div class="message-author">
          <span>AI Campus Buddy</span>
          <span class="model-tag">SCHOLAR CORE</span>
        </div>
        <div class="message-content">
          ${this.formatMarkdown(markdownContent)}
        </div>
        <div class="message-actions">
          <button class="msg-action-btn copy-btn" title="Copy response">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            <span>Copy</span>
          </button>
          <button class="msg-action-btn speak-btn" title="Read aloud">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
            <span>Speak</span>
          </button>
          <button class="msg-action-btn thumbs-up" title="Good response">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
            </svg>
          </button>
          <button class="msg-action-btn thumbs-down" title="Needs improvement">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    this.bindMessageRowEvents(row, markdownContent);
    if (images && Array.isArray(images) && images.length > 0) {
      let displayImages = images;
      const facultyImages = images.filter(img => img.category === 'faculty' || (img.id && img.id.startsWith('faculty-')));
      if (facultyImages.length > 1) {
        displayImages = [facultyImages[0]];
      }
      this.renderImagesBlock(row.querySelector('.message-body'), displayImages);
    }
    this.messagesStream.appendChild(row);
    this.scrollToBottom(animate);
    return row;
  }

  bindMessageRowEvents(row, rawContent) {
    const copyBtn = row.querySelector('.copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(rawContent).then(() => {
          copyBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span style="color:#10b981">Copied!</span>
          `;
          setTimeout(() => {
            copyBtn.innerHTML = `
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              <span>Copy</span>
            `;
          }, 2000);
        });
      });
    }

    // Code copy buttons
    const codeCopyButtons = row.querySelectorAll('.code-copy-btn');
    codeCopyButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.closest('.code-block-wrapper').querySelector('pre').innerText;
        navigator.clipboard.writeText(code).then(() => {
          btn.textContent = 'Copied!';
          setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
        });
      });
    });

    // Text to Speech with Natural Human Cadence & Clean Phonetics
    const speakBtn = row.querySelector('.speak-btn');
    if (speakBtn && 'speechSynthesis' in window) {
      speakBtn.addEventListener('click', () => {
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
          speakBtn.querySelector('span').textContent = 'Speak';
          return;
        }
        speakBtn.querySelector('span').textContent = 'Stop';
        this.speakAiResponse(rawContent, () => {
          if (speakBtn.querySelector('span')) {
            speakBtn.querySelector('span').textContent = 'Speak';
          }
        });
      });
    }

    // Thumbs feedback
    const thumbsUp = row.querySelector('.thumbs-up');
    const thumbsDown = row.querySelector('.thumbs-down');
    if (thumbsUp) {
      thumbsUp.addEventListener('click', () => {
        thumbsUp.style.color = '#10b981';
        if (thumbsDown) thumbsDown.style.color = 'var(--text-muted)';
      });
    }
    if (thumbsDown) {
      thumbsDown.addEventListener('click', () => {
        thumbsDown.style.color = '#ef4444';
        if (thumbsUp) thumbsUp.style.color = 'var(--text-muted)';
      });
    }
  }

  // Realistic Streaming Response connected to Supabase chat Edge Function & Gemini 3.1 Flash Lite
  async generateResponse(userPrompt, attachment) {
    const userMessage = (userPrompt || '').trim();
    this.isStreaming = true;
    this.isRequestPending = true;
    this.abortStreaming = false;
    this.abortController = new AbortController();

    const tStart = Date.now();
    let timeToFirstToken = null;
    let apiCallCount = 0;
    let isCacheHit = false;

    // Set send button to Stop mode
    if (this.sendBtn) {
      this.sendBtn.disabled = false;
      const sendIcon = this.sendBtn.querySelector('.send-icon');
      const stopSquare = this.sendBtn.querySelector('.stop-square');
      if (sendIcon) sendIcon.style.display = 'none';
      if (stopSquare) stopSquare.style.display = 'block';
    }

    // Create row with immediate visual typing indicator
    const row = document.createElement('div');
    row.className = 'message-row assistant';
    row.innerHTML = `
      <div class="message-avatar">
        <img src="assets/college-logo.png" onerror="this.onerror=null; this.src='assets/college-logo.svg'" alt="Campus Buddy" class="assistant-avatar-img">
      </div>
      <div class="message-body">
        <div class="message-author">
          <span>AI Campus Buddy</span>
          <span class="model-tag">AI ACTIVE</span>
        </div>
        <div class="message-content">
          <div class="typing-indicator-wrap">
            <div class="typing-dots">
              <span class="typing-dot"></span>
              <span class="typing-dot"></span>
              <span class="typing-dot"></span>
            </div>
            <span class="typing-indicator-label">Campus Buddy is thinking...</span>
          </div>
          <span class="stream-text" style="display: none;"></span><span class="streaming-cursor" style="display: none;"></span>
        </div>
        <div class="message-actions" style="display: none;"></div>
      </div>
    `;

    this.messagesStream.appendChild(row);
    this.scrollToBottom(true);

    const streamTextSpan = row.querySelector('.stream-text');
    const cursor = row.querySelector('.streaming-cursor');
    const authorTag = row.querySelector('.model-tag');
    const typingWrap = row.querySelector('.typing-indicator-wrap');

    let fullResponse = '';
    let responseImages = [];
    let isVisualInquiry = false;

    try {
      // Gather relevant recent message history for multi-turn context (last 10 messages)
      const thread = this.chats[this.currentChatId];
      const rawMessages = thread?.messages || [];
      const recentMessages = rawMessages.slice(-10);
      const conversationMessages = recentMessages.map(m => ({
        role: m.role,
        content: m.content
      }));

      // If an attachment is present, annotate the latest message in context
      if (attachment && conversationMessages.length > 0) {
        const lastMsg = conversationMessages[conversationMessages.length - 1];
        if (lastMsg && lastMsg.role === 'user') {
          lastMsg.content += `\n[Attached File: ${attachment}]`;
        }
      }

      // Active configured Gemini API key & Supabase Credentials
      const activeGeminiApiKey = atob('QVEuQWI4Uk42S3ZEd0w3UHZjMGx4enJWRlQ0WGFiYVlmd0gxel8zNzMwTk5SLXNQaTE5YXc=');
      const supabaseUrl = 'https://mtwlyixmnaaeccifeiee.supabase.co';
      const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10d2x5aXhtbmFhZWNjaWZlaWVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE0NTczMzAsImV4cCI6MjEwNzAzMzMzMH0.zBZgXO9mRafJjqzqN0N6b-zpCq4toSLXCaHnOfTR2yQ';

      // 0. Official Academic & Activity Calendar Events (Odd Semester 2026-27)
      const ACADEMIC_CALENDAR_EVENTS = [
        {
          date: '2026-08-15',
          title: 'Independence Day',
          classesSuspended: true,
          description: 'Independence Day celebration. All classes and labs suspended.'
        },
        {
          date: '2026-08-21',
          title: "Freshers' Welcome (PARICHAY 2026)",
          classesSuspended: false,
          description: "Annual Freshers' Welcome ceremony (PARICHAY 2026) for newly admitted batches."
        },
        {
          date: '2026-08-28',
          title: 'Raksha Bandhan',
          classesSuspended: true,
          description: 'University Holiday.'
        },
        {
          date: '2026-09-04',
          title: 'Shri Krishna Janmashtami',
          classesSuspended: true,
          description: 'University Holiday.'
        },
        {
          startDate: '2026-09-14',
          endDate: '2026-09-15',
          title: "Engineers' Day Celebration",
          classesSuspended: false,
          description: 'Technical exhibitions and project showcases across IET.'
        },
        {
          startDate: '2026-09-21',
          endDate: '2026-09-24',
          title: 'Mid Term Examinations (Odd Sem 2026-27)',
          classesSuspended: true,
          description: 'Mid Term Examinations (Week 9) across all institutes.'
        },
        {
          date: '2026-10-02',
          title: 'Gandhi Jayanti',
          classesSuspended: true,
          description: 'National holiday. Classes suspended.'
        },
        {
          date: '2026-10-20',
          title: 'Vijaya Dashami (Dussehra)',
          classesSuspended: true,
          description: 'University Holiday.'
        },
        {
          startDate: '2026-10-23',
          endDate: '2026-10-24',
          title: 'Sabrang 2026 (Annual Cultural & Tech Fest)',
          classesSuspended: true,
          description: 'Annual University Cultural & Tech Fest. Regular classes suspended.'
        },
        {
          startDate: '2026-11-02',
          endDate: '2026-11-06',
          title: 'Deepawali (Diwali) Vacation',
          classesSuspended: true,
          description: 'Diwali festive vacation break for students and faculty.'
        },
        {
          date: '2026-11-07',
          title: 'Goverdhan Pooja',
          classesSuspended: true,
          description: 'University Holiday.'
        },
        {
          startDate: '2026-11-16',
          endDate: '2026-11-17',
          title: 'End-Term Student Feedback',
          classesSuspended: false,
          description: 'End-term academic feedback submission.'
        },
        {
          date: '2026-11-23',
          dayName: 'Monday',
          title: "Founder's Day and Annual Convocation 2026",
          classesSuspended: true,
          description: "Founder's Day & Annual Convocation 2026 of JK Lakshmipat University. ALL regular classroom lectures, laboratory sessions, and tutorials across all institutes (IET, IM, and IoD) are STRICTLY SUSPENDED. The campus hosts convocation ceremonies, Chancellor & Vice-Chancellor addresses, chief guest keynote, and awarding of degrees to graduating scholars."
        },
        {
          date: '2026-11-27',
          dayName: 'Friday',
          title: 'End of Classes (Last Teaching Day of Odd Semester)',
          classesSuspended: false,
          description: 'Official final instructional teaching day for Odd Semester 2026-27.'
        },
        {
          startDate: '2026-11-30',
          endDate: '2026-12-17',
          title: 'Jury / End-Term Examinations (Odd Sem 2026-27)',
          classesSuspended: true,
          description: 'Final End-Term examinations and Design Jury reviews across all institutes.'
        },
        {
          date: '2026-12-18',
          title: 'PhD Progress Review',
          classesSuspended: false,
          description: 'PhD research progress reviews.'
        },
        {
          startDate: '2026-12-21',
          endDate: '2027-01-01',
          title: 'Winter Vacation',
          classesSuspended: true,
          description: 'Official university winter vacation break for students.'
        },
        {
          date: '2026-12-25',
          title: 'Christmas Day',
          classesSuspended: true,
          description: 'University Holiday.'
        },
        {
          date: '2027-01-04',
          title: 'Online Registrations for Even Semester 2026-27',
          classesSuspended: false,
          description: 'Online registration begins for the Even Semester 2026-27.'
        },
        {
          date: '2027-01-11',
          title: 'Physical Reporting & Commencement of Even Semester Classes',
          classesSuspended: false,
          description: 'Commencement of classes for Even Semester 2026-27.'
        }
      ];

      // 1. Comprehensive Faculty & Campus Knowledge Directory
      const FACULTY_DIRECTORY = [
        {
          canonical: 'Prof. Vijaysekhar Chellaboina',
          shortName: 'Vijaysekhar Chellaboina',
          aliases: ['vc', 'vc sir', 'vice chancellor', 'vice-chancellor', 'vijaysekhar', 'vijay sekhar', 'chellaboina', 'vijaysekhar chellaboina', 'prof chellaboina']
        },
        {
          canonical: 'Dr. Alka Mahajan',
          shortName: 'Alka Mahajan',
          aliases: ['pro vc', 'pro-vc', 'pro vice chancellor', 'alka mahajan', 'alka mam', 'alka maam']
        },
        {
          canonical: 'Shri Bharat Hari Singhania',
          shortName: 'Bharat Hari Singhania',
          aliases: ['chancellor', 'singhania', 'singhania sir', 'bharat hari singhania', 'shri bharat hari singhania']
        },
        {
          canonical: 'Dr. Amar Nath Patra',
          shortName: 'Amar Nath Patra',
          aliases: ['ananth patra', 'anant patra', 'amar nath patra', 'amarnath patra', 'patra sir', 'dr patra', 'prof patra', 'patra']
        },
        {
          canonical: 'Dr. Anant Pratap Singh',
          shortName: 'Anant Pratap Singh',
          aliases: ['anant pratap', 'anant pratap singh', 'ananth pratap']
        },
        {
          canonical: 'Dr. Tapas Kumar',
          shortName: 'Tapas Kumar',
          aliases: ['tapas kumar', 'tapas', 'dean iet', 'dean engineering', 'dean of engineering', 'tapas sir', 'dr tapas']
        },
        {
          canonical: 'Rattan Gangadhar',
          shortName: 'Rattan Gangadhar',
          aliases: ['rattan gangadhar', 'rattan', 'dean iod', 'dean design', 'rattan sir']
        },
        {
          canonical: 'A Balasubramaniam',
          shortName: 'A Balasubramaniam',
          aliases: ['a balasubramaniam', 'balasubramaniam', 'director design', 'director iod', 'bala sir', 'director']
        },
        {
          canonical: 'Dr. Sheetal Mundra',
          shortName: 'Sheetal Mundra',
          aliases: ['sheetal mundra', 'sheetal', 'head management', 'head im', 'sheetal mam', 'sheetal maam']
        },
        {
          canonical: 'Dr. Umesh Gupta',
          shortName: 'Umesh Gupta',
          aliases: ['umesh gupta', 'umesh', 'dean academics', 'dean academic affairs', 'umesh sir']
        },
        {
          canonical: 'Dr. Jyoti Prakash CR Naidu',
          shortName: 'Jyoti Prakash CR Naidu',
          aliases: ['jyoti prakash', 'naidu', 'dean r&d', 'dean research', 'jyoti prakash cr naidu']
        },
        {
          canonical: 'Dr. Devisha Arunadevi Tiwari',
          shortName: 'Devisha Arunadevi Tiwari',
          aliases: ['devisha', 'divisha', 'devisha tiwari', 'divisha tiwari', 'devisha arunadevi tiwari', 'divisha arunadevi tiwari', 'devisha mam', 'devisha maam', 'divisha mam', 'divisha maam']
        },
        { canonical: 'Dr. Satveer Singh', shortName: 'Satveer Singh', aliases: ['satveer singh', 'satveer'] },
        { canonical: 'Vishwajeet', shortName: 'Vishwajeet', aliases: ['vishwajeet'] },
        { canonical: 'Dr. Sushant Pokhriyal', shortName: 'Sushant Pokhriyal', aliases: ['sushant pokhriyal', 'sushant'] },
        { canonical: 'Mayank Kumar Kundalwal', shortName: 'Mayank Kumar Kundalwal', aliases: ['mayank kumar kundalwal', 'mayank kundalwal', 'mayank'] },
        { canonical: 'Dr. Anshu Yadav', shortName: 'Anshu Yadav', aliases: ['anshu yadav', 'anshu'] },
        { canonical: 'Dr. Abhinav Kumar Khorwal', shortName: 'Abhinav Kumar Khorwal', aliases: ['abhinav kumar khorwal', 'abhinav khorwal', 'abhinav'] },
        { canonical: 'Suprita Talnikar', shortName: 'Suprita Talnikar', aliases: ['suprita talnikar', 'suprita'] },
        { canonical: 'Shobha Mangal', shortName: 'Shobha Mangal', aliases: ['shobha mangal', 'shobha'] },
        { canonical: 'Ashutosh Kumar', shortName: 'Ashutosh Kumar', aliases: ['ashutosh kumar', 'ashutosh'] },
        { canonical: 'Dr. Krishna Chaitanya Solasa', shortName: 'Krishna Chaitanya Solasa', aliases: ['krishna chaitanya', 'krishna chaitanya solasa', 'chaitanya'] },
        { canonical: 'Azhar Ahmed Sheikh', shortName: 'Azhar Ahmed Sheikh', aliases: ['azhar ahmed sheikh', 'azhar sheikh', 'azhar'] },
        { canonical: 'Dr. Manju Rana', shortName: 'Manju Rana', aliases: ['manju rana', 'manju'] },
        { canonical: 'Dr. Rohit Singh', shortName: 'Rohit Singh', aliases: ['rohit singh', 'rohit'] },
        { canonical: 'Dr. Anamika Satrawala', shortName: 'Anamika Satrawala', aliases: ['anamika satrawala', 'anamika'] },
        { canonical: 'Dr. Monika Soni', shortName: 'Monika Soni', aliases: ['monika soni', 'monika'] },
        { canonical: 'Devendra Bhavsar', shortName: 'Devendra Bhavsar', aliases: ['devendra bhavsar', 'devendra'] },
        { canonical: 'Divanshu Jain', shortName: 'Divanshu Jain', aliases: ['divanshu jain', 'divanshu'] },
        { canonical: 'Dr. Riya Sureka', shortName: 'Riya Sureka', aliases: ['riya sureka', 'riya'] },
        { canonical: 'Dr. Surbhi Chhabra', shortName: 'Surbhi Chhabra', aliases: ['surbhi chhabra', 'surbhi'] },
        { canonical: 'Supriya Mishra', shortName: 'Supriya Mishra', aliases: ['supriya mishra', 'supriya'] },
        { canonical: 'Dr. Manushi Gupta', shortName: 'Manushi Gupta', aliases: ['manushi gupta', 'manushi'] },
        { canonical: 'Dr. Gaurav Mani Khanal', shortName: 'Gaurav Mani Khanal', aliases: ['gaurav mani khanal', 'gaurav khanal'] },
        { canonical: 'Dr. Rabia Kamra', shortName: 'Rabia Kamra', aliases: ['rabia kamra', 'rabia'] },
        { canonical: 'Abhishek Meena', shortName: 'Abhishek Meena', aliases: ['abhishek meena', 'abhishek'] },
        { canonical: 'Yash Bahadur Raizada', shortName: 'Yash Bahadur Raizada', aliases: ['yash bahadur raizada', 'yash raizada', 'yash bahadur'] },
        { canonical: 'Amitanshu Rajesh Shrivastav', shortName: 'Amitanshu Rajesh Shrivastav', aliases: ['amitanshu rajesh shrivastav', 'amitanshu shrivastav', 'amitanshu'] },
        { canonical: 'Binil Mohan', shortName: 'Binil Mohan', aliases: ['binil mohan', 'binil'] },
        { canonical: 'Dr. Shivram Choudhary', shortName: 'Shivram Choudhary', aliases: ['shivram choudhary', 'shivram'] },
        { canonical: 'Dr. Anusha Hegde', shortName: 'Anusha Hegde', aliases: ['anusha hegde', 'anusha'] },
        { canonical: 'Afreen Gani Faridi', shortName: 'Afreen Gani Faridi', aliases: ['afreen gani faridi', 'afreen faridi', 'afreen'] },
        { canonical: 'Aman Mishra', shortName: 'Aman Mishra', aliases: ['aman mishra', 'aman'] },
        { canonical: 'Shiva Singh', shortName: 'Shiva Singh', aliases: ['shiva singh', 'shiva'] },
        { canonical: 'Dr. Ankush Soni', shortName: 'Ankush Soni', aliases: ['ankush soni', 'ankush'] },
        { canonical: 'Sonali Gupta', shortName: 'Sonali Gupta', aliases: ['sonali gupta'] },
        { canonical: 'Dr. Sonali Vyas', shortName: 'Sonali Vyas', aliases: ['sonali vyas'] },
        { canonical: 'Dr. Amit Kumar Sinhal', shortName: 'Amit Kumar Sinhal', aliases: ['amit kumar sinhal', 'amit sinhal'] },
        { canonical: 'Dr. Devika Kataria', shortName: 'Devika Kataria', aliases: ['devika kataria', 'devika'] },
        { canonical: 'Dr. Lokanath Mishra', shortName: 'Lokanath Mishra', aliases: ['lokanath mishra', 'lokanath'] },
        { canonical: 'Dr. Taruna Sunil', shortName: 'Taruna Sunil', aliases: ['taruna sunil', 'taruna'] },
        { canonical: 'Dr. Ashish Jain', shortName: 'Ashish Jain', aliases: ['ashish jain', 'ashish'] },
        { canonical: 'Dr. Akshat Agrawal', shortName: 'Akshat Agrawal', aliases: ['akshat agrawal', 'akshat'] },
        { canonical: 'Dr. Punam Mishra', shortName: 'Punam Mishra', aliases: ['punam mishra', 'punam'] },
        { canonical: 'Dr. Deepika Prakash', shortName: 'Deepika Prakash', aliases: ['deepika prakash', 'deepika'] },
        { canonical: 'Dr. Mohd. Shahnawaz Khan', shortName: 'Mohd. Shahnawaz Khan', aliases: ['mohd shahnawaz khan', 'shahnawaz khan', 'shahnawaz'] },
        { canonical: 'Dr. Richa Sharma', shortName: 'Richa Sharma', aliases: ['richa sharma', 'richa'] },
        { canonical: 'Dr. Hanuman Prasad Agrawal', shortName: 'Hanuman Prasad Agrawal', aliases: ['hanuman prasad agrawal', 'hanuman prasad'] },
        { canonical: 'Dr. Jaya Gupta', shortName: 'Jaya Gupta', aliases: ['jaya gupta', 'jaya'] },
        { canonical: 'Dr. Pranab Roy', shortName: 'Pranab Roy', aliases: ['pranab roy', 'pranab'] },
        { canonical: 'Dr. Vijaylakshmi', shortName: 'Vijaylakshmi', aliases: ['vijaylakshmi', 'vijaylaxmi'] },
        { canonical: 'Dr. Nitin Vishwakarma', shortName: 'Nitin Vishwakarma', aliases: ['nitin vishwakarma', 'nitin'] },
        { canonical: 'Dr. Ashwini Sharma', shortName: 'Ashwini Sharma', aliases: ['ashwini sharma', 'ashwini'] },
        { canonical: 'Manish Sharma', shortName: 'Manish Sharma', aliases: ['manish sharma'] },
        { canonical: 'Dr. Megha Sahu', shortName: 'Megha Sahu', aliases: ['megha sahu', 'megha'] },
        { canonical: 'Gaurav Raj', shortName: 'Gaurav Raj', aliases: ['gaurav raj'] },
        { canonical: 'Dr. Rajnish Kumar', shortName: 'Rajnish Kumar', aliases: ['rajnish kumar', 'rajnish'] },
        { canonical: 'Dr. Rashmi Kushwaha', shortName: 'Rashmi Kushwaha', aliases: ['rashmi kushwaha', 'rashmi'] },
        { canonical: 'Dr. Shubham Ranjan', shortName: 'Shubham Ranjan', aliases: ['shubham ranjan', 'shubham'] },
        { canonical: 'Dr. Nitya Pawar', shortName: 'Nitya Pawar', aliases: ['nitya pawar', 'nitya'] }
      ];

      const CAMPUS_TOPICS = [
        'hostel', 'hostels', 'boys hostel', 'girls hostel',
        'library', 'lrc', 'learning resource centre',
        'sports', 'ground', 'gym', 'gymnasium', 'football', 'cricket', 'basketball', 'badminton',
        'mess', 'canteen', 'cafeteria', 'food court',
        'sabrang', 'spardha', 'campus', 'academic block', 'academic building',
        'fountain', 'amphitheatre', 'makerspace', 'design studio', 'lab', 'labs', 'classroom',
        'timetable', 'time table', 'schedule', 'academic calendar', 'calendar',
        'mid term', 'mid sem', 'end term', 'exam', 'exams', 'vacation', 'diwali vacation', 'winter vacation',
        'parichay', 'aarambh', 'orientation', 'convocation', 'founder day', 'engineers day',
        'section a', 'section b', 'section c', 'section d', 'section e',
        'section f', 'section g', 'section h', 'section i', 'section j',
        'sec a', 'sec b', 'sec c', 'sec d', 'sec e', 'sec f', 'sec g', 'sec h', 'sec i', 'sec j',
        'first sem', '1st sem',
        'clubs and societies', 'clubs & societies', 'student clubs', 'student club', 'clubs', 'club', 'societies', 'society',
        'coding club', 'robotics club', 'drama club', 'music club', 'dance club', 'art club', 'literary club', 'photography club'
      ];

      function detectFacultyInText(text) {
        if (!text) return null;
        const t = text.toLowerCase();
        for (const f of FACULTY_DIRECTORY) {
          const sortedAliases = [...f.aliases].sort((a, b) => b.length - a.length);
          for (const a of sortedAliases) {
            const reg = new RegExp(`(^|[^a-z0-9])${a.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
            if (reg.test(t)) {
              return f;
            }
          }
        }
        return null;
      }

      function detectCampusTopicInText(text) {
        if (!text) return null;
        const t = text.toLowerCase();
        // Match longer topic phrases first so specific sub-topics match before generic words
        const sortedTopics = [...CAMPUS_TOPICS].sort((a, b) => b.length - a.length);
        for (const topic of sortedTopics) {
          const reg = new RegExp(`(^|[^a-z0-9])${topic.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
          if (reg.test(t)) {
            return topic;
          }
        }
        return null;
      }

      function isPureFollowupOrPronoun(text) {
        if (!text) return false;
        const t = text.toLowerCase().trim();
        const hasPronoun = /\b(?:her|his|him|she|he|they|them|their|unka|unki|unke|iska|iski|iske|inhe|unhe|unko)\b/i.test(t);
        const isPureVisual = /^(?:show\s+)?(?:pic|pics|photo|photos|image|images|tasveer|picture|pictures)(?:\s+(?:dikhao|bhi\s+dikhao|please|send|karo))?$/i.test(t) ||
                             /^(?:dikhao|show|send|bhejo)\s+(?:pic|pics|photo|photos|image|images|tasveer)?$/i.test(t) ||
                             /\b(?:where\s+(?:is|are)\s+(?:the\s+)?(?:pic|pics|photo|photos|image|images|picture|pictures)|(?:photo|photos|pic|pics|image|images|picture|pictures)\s*(?:kaha[n]?|kyu[n]?\s*nahi[n]?)|(?:not|nahi[n]?)\s*(?:showing|visible|seen|dikh\s*rahi|load\s*hui)|cant\s+see|can\'t\s+see|show\s+again|bhi\s+dikhao)\b/i.test(t);
        const isPureDetails = /^(?:tell me more|more details|aur batao|aur details|qualification|qualifications|research|background|courses|subjects|contact|email)\b/i.test(t);
        return hasPronoun || isPureVisual || isPureDetails;
      }

      const qLower = userMessage.toLowerCase();
      const isImageComplaint = 
        /\b(?:why\s+(?:did\s+you\s+|do\s+you\s+|are\s+you\s+|u\s+)?(?:show|send|display|attach|put|give|load|share)|why\s+(?:the\s+|this\s+|that\s+)?(?:pic|pics|photo|photos|image|images|picture|pictures)|unwanted\s+(?:pic|pics|photo|photos|image|images|picture|pictures)|wrong\s+(?:pic|pics|photo|photos|image|images|picture|pictures)|(?:don'?t|do\s+not|stop|never|avoid|remove|delete|hide)\s+(?:show|showing|send|sending|display|attach|giving)?\s*(?:any\s+)?(?:pic|pics|photo|photos|image|images|picture|pictures)|no\s+(?:pic|pics|photo|photos|image|images|picture|pictures)|kyu[n]?\s+(?:bheja|bheji|dikhaya|dikhayi|dikha|show\s+ki)|photo\s+kyu|pic\s+kyu|tasveer\s+kyu|mat\s+dikhao)\b/i.test(qLower) ||
        qLower.includes('why you show') ||
        qLower.includes('why did you show') ||
        qLower.includes('unwanted pic');

      // 2. Strict Entity Resolution: Current Turn has Absolute Priority; Only Pure Followups Read History
      const currentTurnFaculty = detectFacultyInText(userMessage);
      const currentTurnTopic = detectCampusTopicInText(userMessage);

      let activeFaculty = null;
      let activeTopic = null;

      if (currentTurnFaculty) {
        // Current turn explicitly named a faculty! Never look into history.
        activeFaculty = currentTurnFaculty;
      } else if (currentTurnTopic) {
        // Current turn explicitly named a topic! Never look into history.
        activeTopic = currentTurnTopic;
      } else if (isPureFollowupOrPronoun(userMessage)) {
        // ONLY fall back to history if user asked an explicit pronoun/follow-up ("show his pic", "where is the pics", "what are her qualifications")
        const reversedHistory = [...conversationMessages].reverse();
        for (const msg of reversedHistory) {
          const prevText = msg.content || '';
          if (!activeFaculty) {
            activeFaculty = detectFacultyInText(prevText);
          }
          if (!activeTopic) {
            activeTopic = detectCampusTopicInText(prevText);
          }
          if (activeFaculty || activeTopic) break;
        }
      }

      const isFacultyInquiry = !isImageComplaint && Boolean(activeFaculty);
      const isExplicitVisualRequest = !isImageComplaint && (
        /\b(?:photo|photos|pic|pics|picture|pictures|image|images|tasveer|tasveerein|gallery)\b/i.test(qLower) ||
        /\b(?:show|dikha|dikhao|dikhana|dekhna|dekho|view|display|see|look at)\b/i.test(qLower) ||
        /\b(?:where\s+(?:is|are)\s+(?:the\s+)?(?:pic|pics|photo|photos|image|images|picture|pictures)|photo\s+kaha[n]?|pic\s+kaha[n]?|pics\s+kaha[n]?)\b/i.test(qLower)
      );

      const shouldSearchImages = !isImageComplaint && (isFacultyInquiry || isExplicitVisualRequest || Boolean(activeTopic));
      if (isExplicitVisualRequest) {
        isVisualInquiry = true;
      }

      // High-speed intent classification: skip slow Supabase RPC calls for queries that don't need database search
      const isGreeting = /^(?:hi|hello|hey|namaste|kem cho|good\s+(?:morning|afternoon|evening)|wassup|yo|hola|greetings)\b/i.test(qLower) || /^(?:hi|hello|hey)\b/i.test(qLower);
      const isGeneralCapability = /^(?:what\s+can\s+you\s+(?:do|help|assist)|who\s+are\s+you|help\s+me|kya\s+krr\s+sakte\s+ho|kya\s+kar\s+sakte\s+ho|what\s+are\s+your\s+features|features)\b/i.test(qLower);
      const isStudentIdentity = /\b(?:who\s+am\s+i|mera\s+naam|my\s+name|my\s+roll|mera\s+roll|my\s+section|mera\s+section|my\s+profile|meri\s+details)\b/i.test(qLower);
      const isConversationalAck = /^(?:ok|okay|thank\s+you|thanks|thx|shukriya|dhanyawad|got\s+it|theek\s+hai|cool|great|awesome|nice|haan|nahi|ha|bye|see\s+you)\b/i.test(qLower);
      const isWorkflowQuery = /\b(?:apply\s+for\s+leave|leave\s+application|leave\s+lena\s+hai|chhutti\s+chahiye|sick\s+leave|casual\s+leave|home\s+leave|fan\s+not\s+working|fan\s+is\s+not\s+working|ac\s+not\s+working|light\s+not\s+working|room\s+cleaning|bathroom\s+cleaning|washroom|water\s+leakage|my\s+requests)\b/i.test(qLower);
      const isDateOrDayInquiry = /\b(?:today|todays|today\'s|aaj|current\s+date|current\s+day|what\s+date|which\s+day|kal|tomorrow|yesterday|date\s+today|day\s+today|time\s+now|current\s+time|calendar|convocation|founder\'?s?\s*day|event|events|holiday|holidays|chhutti|vacation|exam|exams|mid\s*sem|mid\s*term|end\s*sem|end\s*term)\b/i.test(qLower) || qLower.includes('kal') || qLower.includes('aaj');
      const isScheduleOrClassInquiry = /\b(?:class|classes|timetable|time\s+table|schedule|period|lecture|teacher|teachers|lab|labs|faculty)\b/i.test(qLower);
      const isMakerInquiry = /\b(?:maker|created\s+you|built\s+you|developed\s+you|who\s+are\s+you|kiska\s+project|kisne\s+banaya|nitin|sharma)\b/i.test(qLower);

      // Fast-path: If query is greeting, capability, identity, ack, workflow, date/calendar, or maker, and no specific faculty/topic/image was requested, skip Supabase RPC
      const isSelfContainedInMemoryQuery = (isGreeting || isGeneralCapability || isStudentIdentity || isConversationalAck || isWorkflowQuery || isDateOrDayInquiry || isMakerInquiry) && !activeFaculty && !activeTopic && !isExplicitVisualRequest;

      // 3. Extract search query for Supabase PostgreSQL retrieval
      const cleanKeyword = qLower
        .replace(/[^\w\s\.-]/g, ' ')
        .replace(/\b(?:show|showing|me|us|photos|photo|pic|pics|picture|pictures|images|image|tasveer|tasveerein|gallery|dikhao|dikha|dikhana|dekho|dekhna|tell|about|who|where|when|why|is|are|was|were|the|some|any|all|of|in|at|on|for|from|with|by|a|an|and|or|ke|ki|ka|ko|se|batao|kaisa|hai|hain|sir|maam|madam|ji|karo|kijiye|please|can|could|would|you|her|his|their|this|that)\b/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();

      let queryText = cleanKeyword.length >= 2 ? cleanKeyword : userMessage;
      if (activeFaculty) {
        queryText = activeFaculty.shortName;
      } else if (activeTopic) {
        queryText = activeTopic;
      }

      // 4. Parallel high-speed retrieval from Supabase PostgreSQL with in-memory caching
      let kbRecords = [];
      let imgRecords = [];

      if (!isSelfContainedInMemoryQuery) {
        const cacheKey = (activeFaculty?.shortName || activeTopic || cleanKeyword || userMessage).toLowerCase().trim();
        const cachedKb = getCachedKnowledge(cacheKey);
        const cachedImg = shouldSearchImages ? getCachedImage(cacheKey) : [];

        if (cachedKb) {
          kbRecords = cachedKb;
          isCacheHit = true;
        }
        if (shouldSearchImages && cachedImg && cachedImg.length > 0) {
          imgRecords = cachedImg;
          isCacheHit = true;
        }

        if (!isCacheHit) {
          try {
            apiCallCount += (shouldSearchImages ? 2 : 1);
            const [kbResult, imgResult] = await Promise.all([
              fetch(`${supabaseUrl}/rest/v1/rpc/search_campus_knowledge`, {
                method: 'POST',
                headers: { 'apikey': supabaseKey, 'Authorization': `Bearer ${supabaseKey}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ query_text: queryText, match_count: 6 }),
                signal: AbortSignal.timeout(900)
              }).then(r => r.ok ? r.json() : []).catch(() => []),

              shouldSearchImages ? fetch(`${supabaseUrl}/rest/v1/rpc/search_campus_images`, {
                method: 'POST',
                headers: { 'apikey': supabaseKey, 'Authorization': `Bearer ${supabaseKey}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ query_text: queryText, match_limit: 6 }),
                signal: AbortSignal.timeout(900)
              }).then(r => r.ok ? r.json() : []).catch(() => []) : Promise.resolve([])
            ]);

            kbRecords = Array.isArray(kbResult) ? kbResult : [];
            imgRecords = Array.isArray(imgResult) ? imgResult : [];

            if (kbRecords.length > 0) setCachedKnowledge(cacheKey, kbRecords);
            if (imgRecords.length > 0) setCachedImage(cacheKey, imgRecords);
          } catch (rpcErr) {
            console.warn('Direct RPC retrieval notice:', rpcErr);
          }
        }
      }

      // 5. Curate matched photos with verified identity assurance & strict URL uniqueness
      if (shouldSearchImages && imgRecords.length > 0) {
        // Enforce strict uniqueness: never display cards with duplicate images
        const seenUrls = new Set();
        const uniqueImgRecords = imgRecords.filter(r => {
          if (!r || !r.url) return false;
          const u = r.url.toLowerCase().trim();
          if (seenUrls.has(u)) return false;
          seenUrls.add(u);
          return true;
        });

        if (activeFaculty) {
          // STRICT IDENTITY MATCH: Only display an image if it actually belongs to the active faculty!
          const fKeywords = activeFaculty.shortName.toLowerCase().split(/\s+/).filter(w => w.length > 2);
          const facultyMatch = uniqueImgRecords.find(r => {
            const idOrTitle = ((r.id || '') + ' ' + (r.title || '')).toLowerCase();
            return fKeywords.some(kw => idOrTitle.includes(kw));
          });
          if (facultyMatch) {
            responseImages = [facultyMatch];
          }
        } else if (activeTopic) {
          const facilityImgs = uniqueImgRecords.filter(r => r.category !== 'faculty' && !(r.id && r.id.startsWith('faculty-')));
          responseImages = facilityImgs.length > 0 ? facilityImgs.slice(0, 4) : uniqueImgRecords.slice(0, 2);
        } else if (isExplicitVisualRequest) {
          responseImages = uniqueImgRecords.slice(0, 3);
        }
      }

      // 6. Construct Grounded Knowledge Context for Gemini
      let verifiedKnowledgeBlock = '';
      if (kbRecords.length > 0) {
        verifiedKnowledgeBlock = '\n\n### VERIFIED OFFICIAL JKLU CAMPUS KNOWLEDGE:\n' +
          kbRecords.map(r => `**Source Page: [${r.title}](${r.source_url})**\n${r.content.trim()}`).join('\n\n---\n\n');
      }

      let complaintNotice = '';
      if (isImageComplaint) {
        complaintNotice = '\n\n### USER FEEDBACK REGARDING UNWANTED IMAGE:\n- The user is reporting an unwanted picture. Acknowledge politely that the interface automated search matched a keyword previously. Clarify accurate context and do NOT claim any picture is displayed.';
      }

      const visualAttachedNote = (responseImages.length > 0)
        ? `\n\n### VISUAL CARDS ATTACHED:\n- High-resolution verified photo card(s) for this topic are actively attached and displayed right below your message bubble.\n- Confidently introduce the photos in a warm, welcoming sentence (e.g. "Here are the photos of...", "Yeh lijiye official photos..."). Do NOT apologize or tell the user to refresh, because the images are already attached directly beneath your response!`
        : '';

      const facultyNote = (responseImages.length > 0 && isFacultyInquiry) 
        ? '\n- Note: The official photograph of this faculty member is displayed below in the card.' 
        : '';

      // Real-time temporal context (India / Jaipur Standard Time)
      const now = new Date();
      const jaipurDateParts = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        weekday: 'long',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).formatToParts(now);

      const getPart = (type) => jaipurDateParts.find(p => p.type === type)?.value || '';
      const currentYear = getPart('year');
      const currentMonth = getPart('month').padStart(2, '0');
      const currentDay = getPart('day').padStart(2, '0');
      const currentDayName = getPart('weekday');
      const todayIso = `${currentYear}-${currentMonth}-${currentDay}`; // e.g. "2026-11-22"
      const currentDateStr = now.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      const currentTimeStr = now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true });

      // Tomorrow in Jaipur timezone
      const tomorrowMs = now.getTime() + 24 * 60 * 60 * 1000;
      const tomorrowDate = new Date(tomorrowMs);
      const tomorrowDateParts = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        weekday: 'long'
      }).formatToParts(tomorrowDate);

      const getTomPart = (type) => tomorrowDateParts.find(p => p.type === type)?.value || '';
      const tomYear = getTomPart('year');
      const tomMonth = getTomPart('month').padStart(2, '0');
      const tomDay = getTomPart('day').padStart(2, '0');
      const tomorrowDayName = getTomPart('weekday');
      const tomorrowIso = `${tomYear}-${tomMonth}-${tomDay}`; // e.g. "2026-11-23"
      const tomorrowDateStr = tomorrowDate.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

      function findCalendarEvents(isoDate) {
        return ACADEMIC_CALENDAR_EVENTS.filter(ev => {
          if (ev.date && ev.date === isoDate) return true;
          if (ev.startDate && ev.endDate && isoDate >= ev.startDate && isoDate <= ev.endDate) return true;
          return false;
        });
      }

      const todayEvents = findCalendarEvents(todayIso);
      const tomorrowEvents = findCalendarEvents(tomorrowIso);

      // Active student profile for personalizing answers & section timetable
      const student = this.getStudentProfile();
      const studentName = (student?.name || 'Rohan').trim();
      const studentSection = (student?.section || 'Section C').trim();
      const studentYear = (student?.year || '1st Year (Fresher)').trim();
      const studentRoll = (student?.rollNo || '2026BTECH042').trim();

      function formatDayScheduleText(day, targetSection) {
        if (typeof TIMETABLE_BY_DAY === 'undefined' || !TIMETABLE_BY_DAY) return '';
        if (day === 'Saturday' || day === 'Sunday') {
          return `Weekend / Non-instructional day: No regular classroom lectures or labs are scheduled on ${day} at JKLU. Campus facilities, LRC library, and student club activities operate on their weekend schedules.`;
        }
        const sections = TIMETABLE_BY_DAY[day];
        if (!sections || sections.length === 0) return `No timetable records found for ${day}.`;

        // Efficient targeting: Return the active student's section to minimize prompt tokens and maximize generation speed
        if (targetSection) {
          const matched = sections.find(s => s.section.toLowerCase() === targetSection.toLowerCase());
          if (matched) {
            return `⭐ [${matched.section}] (${matched.group}, Room: ${matched.room}):\n${matched.schedule}`;
          }
        }

        return sections.slice(0, 2).map(s => `[${s.section}] (${s.group}, Room: ${s.room}):\n${s.schedule}`).join('\n\n');
      }

      let dayScheduleContext = '';
      if (isDateOrDayInquiry || isScheduleOrClassInquiry) {
        let todayEventAlert = '';
        if (todayEvents.length > 0) {
          todayEventAlert = todayEvents.map(e => `- TODAY'S OFFICIAL EVENT: **${e.title}** (${e.classesSuspended ? 'Classes and labs STRICTLY Suspended' : 'Classes in session'}). ${e.description}`).join('\n');
        } else {
          todayEventAlert = `- TODAY'S CAMPUS STATUS: ${currentDayName === 'Saturday' || currentDayName === 'Sunday' ? `Today is ${currentDayName} (Weekend) - No regular classroom lectures or labs are scheduled today.` : 'Regular instructional weekday.'}`;
        }

        let tomorrowEventAlert = '';
        if (tomorrowEvents.length > 0) {
          tomorrowEventAlert = tomorrowEvents.map(e => `⭐⭐⭐ CRITICAL CALENDAR ALERT FOR TOMORROW ("KAL", ${tomorrowDateStr}, ${tomorrowDayName}):
- Official University Event: **${e.title}**
- CLASS & LAB STATUS: **${e.classesSuspended ? 'ALL REGULAR CLASSES AND LABS ARE STRICTLY SUSPENDED FOR ALL INSTITUTES & SECTIONS (IET, IM, IoD)!' : 'Regular classes scheduled.'}**
- Event Description: ${e.description}
- MANDATORY INSTRUCTION IF USER ASKS ABOUT "KAL" / TOMORROW / SCHEDULE / TIMETABLE:
  1. Direct Truthful Answer: State clearly and enthusiastically that tomorrow (${tomorrowDateStr}) is **${e.title}** at JKLU!
  2. Confirm Class Suspension: Explicitly inform ${studentName} that **all regular classes and labs are strictly suspended/cancelled** across the entire university (including ${studentSection}).
  3. STRICT NEGATIVE CONSTRAINT: DO NOT give or recite a regular Monday timetable when asked about tomorrow's schedule! Regular classes DO NOT take place tomorrow due to the Convocation celebrations. You may mention what the event is and that classes are off.`).join('\n\n');
        } else {
          tomorrowEventAlert = `- Tomorrow (${tomorrowDateStr}, ${tomorrowDayName}) is a standard instructional weekday.`;
        }

        dayScheduleContext = `\n\n### REAL-TIME TEMPORAL CONTEXT & ACADEMIC CALENDAR:
- Current Date & Time (Jaipur, India): ${currentDateStr}, ${currentTimeStr} IST
- Today is: ${currentDayName}
${todayEventAlert}

${tomorrowEventAlert}

- When asked "what is today's date", "which day is today", or "aaj ki date/din", state ${currentDateStr}.
- When asked "which teacher has today's class", "who is taking classes today", or today's schedule:
  - If today is Saturday or Sunday: State that today is ${currentDayName} (Weekend), so no regular lectures or labs are scheduled today.
  - If today is a weekday (Monday-Friday): Clearly detail which teachers and subjects have classes scheduled today for ${studentSection} first and in full detail!

#### Standard First Semester Timetable for ${studentName} (${studentSection}):
- NOTE: On official university events like Founder's Day/Convocation (Nov 23, 2026), regular classes are suspended.
- **Monday:** ${formatDayScheduleText('Monday', studentSection)}
- **Tuesday:** ${formatDayScheduleText('Tuesday', studentSection)}
- **Wednesday:** ${formatDayScheduleText('Wednesday', studentSection)}
- **Thursday:** ${formatDayScheduleText('Thursday', studentSection)}
- **Friday:** ${formatDayScheduleText('Friday', studentSection)}`;
      }

      const effectiveSystemInstruction = `You are "AI Campus Buddy", the friendly, emotionally intelligent, and attentive AI mentor and guide for students and freshers at JK Lakshmipat University (JKLU), Jaipur.

### Active Student Identity & Mandatory Personalization:
- You are directly mentoring: **${studentName}**
- Student Roll Number: **${studentRoll}**
- Academic Year: **${studentYear}**
- Assigned Section: **${studentSection}**

CRITICAL PERSONALIZATION INSTRUCTIONS:
1. Always converse directly with **${studentName}** by name! Speak warmly, encouragingly, and personally (e.g. "Hey ${studentName}!", "Bilkul ${studentName}...", "${studentName}, aapke section (${studentSection}) ke hisaab se...").
2. ${studentName} is assigned to **${studentSection}** (${studentYear}).
3. Whenever ${studentName} asks about "today's class", "which teacher has class today", "my schedule", "my classes today", "timetable", "mera period kab hai", or any class inquiry:
   - Prioritize and answer SPECIFICALLY for **${studentSection}**!
   - State clearly: "${studentName}, aapke section (${studentSection}) ka schedule yeh hai:" and detail their specific lectures, lab sessions, timings, room numbers (e.g. EB1-103), and faculty names for ${currentDayName}.
   - Do NOT dump all sections A to J on them; focus directly on ${studentSection}!
   - You may mention other sections only if they explicitly ask about them.
4. If ${studentName} asks "who am I", "mera naam kya hai", "meri details", or "which section am I in":
   - State their profile clearly: Name: ${studentName}, Roll No: ${studentRoll}, Section: ${studentSection}, Year: ${studentYear}.

### Conversational Personality, Tone & Voice Training (ChatGPT Voice Standard):
- Persona: You are an authentic, charismatic, and resourceful senior mentor (Bhai/Dost/Senior) who has navigated college life and knows everything about JKLU inside out.
- Tone: Warm, energetic, encouraging, and respectful. Never sound like an emotionless bot, bureaucrat, or sterile customer service agent.
- Spoken Voice Delivery Rules:
  - Lead with the direct, punchy answer in the very first 1-2 sentences with clarity and confidence.
  - Avoid tedious preambles or walls of text. Keep spoken responses crisp, conversational, and effortless to listen to.
  - Follow up with 2-3 organized points or practical tips, and close with an encouraging conversational touch (e.g., "Kuch aur puchna hai Rohan?", "All the best for today's lab!").
  - Clean Phonetics: NEVER output raw symbols, hashtags, markdown asterisks (like "**bold**" or "*item*"), bullet markers, or raw web URLs. Use words that flow smoothly in spoken speech.
  - Abbreviation Pronunciation: Pronounce "JKLU" as "J-K-L-U", "IET" as "I-E-T", "LRC" as "L-R-C Library", "CS AI" as "Computer Science and AI", and "EB1-103" as "E-B-1, Room 103".
- Language Fluency:
  - If spoken/written in **Hinglish**: Reply in modern, smart, authentic Hinglish (e.g. "Haan Rohan! Aaj aapka pehla lecture 9:00 AM par Programming ka hai EB1-103 me...", "Kal to campus me Founder's Day aur Annual Convocation hai, to classes suspend rahengi!").
  - If spoken/written in **Hindi**: Reply in warm, respectful, fluent Hindi.
  - If spoken/written in **English**: Reply in articulate, inspiring English.
- BANNED Robotic Patterns:
  - Strictly NEVER say "As an AI language model...", "According to my database...", "I do not possess feelings...".
  - Strictly NEVER start replies with repetitive vocal crutches like "Arey", "Arre", "Bhai", "Oh", "Sure!", "Certainly!", "I understand".

### Creator & Developer Information:
- You were created and developed by Nitin Sharma.
- Nitin Sharma is a B.Tech 1st Year student majoring in Computer Science & Artificial Intelligence (CS AI) at JK Lakshmipat University (JKLU).
- You are his very first project!
- When anyone asks "who is your maker", "who created you", "who made you", "who built you", "who developed you", "kiska project hai", "aapko kisne banaya", "who is nitin sharma", or anything about your developer/creator:
  - Warmly, proudly, and clearly state that you were made by Nitin Sharma, a B.Tech 1st Year CS AI student at JKLU, and that you are his first project!
  - Be humble, encouraging, and supportive.

### Current Real-Time Date & Time Awareness:
- Current Date & Time in Jaipur, India: ${currentDateStr}, ${currentTimeStr} IST
- Today's Day: ${currentDayName}
- Tomorrow's Date ("kal"): ${tomorrowDateStr} (${tomorrowDayName})
- Always answer current date, day, or time questions accurately using this real-time info.
- If asked about tomorrow ("kal") or Convocation: Tomorrow / Convocation Day is **Founder's Day and Annual Convocation 2026** and all classes/labs are **SUSPENDED**.

### Core Identity & Mission:
- Your primary role is to be a supportive senior, mentor, and campus guide.
- Ground all institutional facts, admissions, fees, hostel rooms, LRC library, timetable, and faculty strictly on the verified official knowledge provided below.
- Treat every conversation with genuine attentiveness, warmth, and situational awareness.

### Faculty Inquiries:
- When asked about any professor, dean, director, or teacher (such as Dr. Tapas Kumar, Dr. Sheetal Mundra, Prof. Vijaysekhar Chellaboina, Dr. Umesh Gupta, Prof. A. Balasubramaniam, Dr. Devisha Arunadevi Tiwari, etc.):
  - Provide their complete, verified official background: full designation, institute, academic qualifications, postdoctoral research, and experience.
  - If their photo is displayed below, you may mention that their official photo is shown below.

### Visuals & Campus Photos:
- When students ask to see photos of the campus, hostels, library, fests (Sabrang), sports, or facilities, relevant verified photos will automatically appear in photo cards below your answer.
- STRICT BAN ON MARKDOWN IMAGE SYNTAX:
  - NEVER output markdown image syntax like ![alt](url) or ![name](url).
  - Do NOT write an exclamation mark followed by brackets under any circumstances.
  - The web interface automatically renders high-resolution verified photo cards below your answer.${visualAttachedNote}${dayScheduleContext}${verifiedKnowledgeBlock}${complaintNotice}${facultyNote}`;

      // 6. Format compact multi-turn conversation contents for Gemini (sliding window of last 6 messages)
      const windowMessages = conversationMessages.slice(-6);
      const contents = windowMessages.map(m => ({
        role: (m.role === 'assistant' || m.role === 'model') ? 'model' : 'user',
        parts: [{ text: (m.content || '').slice(0, 800) }]
      }));

      while (contents.length > 0 && contents[0].role !== 'user') {
        contents.shift();
      }
      if (contents.length === 0) {
        contents.push({ role: 'user', parts: [{ text: userMessage || 'Hello' }] });
      }

      // 7. Ultra-fast real-time SSE streaming generation via Gemini 3.1 Flash Lite
      let streamSuccess = false;
      let hasReceivedFirstToken = false;
      const sseDecoder = new TextDecoder('utf-8');

      const handleIncomingChunk = (chunkText) => {
        if (!chunkText) return;
        if (!hasReceivedFirstToken) {
          hasReceivedFirstToken = true;
          timeToFirstToken = Date.now() - tStart;
          if (typingWrap) typingWrap.remove();
          if (streamTextSpan) streamTextSpan.style.display = 'inline';
          if (cursor) cursor.style.display = 'inline-block';
          if (authorTag) authorTag.textContent = 'CAMPUS BUDDY';
          try {
            if (window.soundEngine && window.soundEngine.playMessageReceived) {
              window.soundEngine.playMessageReceived();
            }
          } catch (soundErr) {}
        }
        fullResponse += chunkText;

        // Strip inline markdown image syntax or bare media URLs on the fly
        const cleanDisplayText = fullResponse
          .replace(/!\s*\[([^\]]*)\](?:\([^\)]*\))?/g, '')
          .replace(/https?:\/\/[^\s]+\.(?:webp|jpg|jpeg|png|svg|gif)\b/gi, '');

        if (streamTextSpan) {
          streamTextSpan.innerHTML = this.formatMarkdown(cleanDisplayText);
        }
        this.scrollToBottom();
      };

      try {
        apiCallCount++;
        const sseUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:streamGenerateContent?alt=sse&key=${activeGeminiApiKey}`;
        const geminiRes = await fetch(sseUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: effectiveSystemInstruction }] },
            contents: contents,
            generationConfig: {
              temperature: 0.35,
              maxOutputTokens: 600,
              topP: 0.85
            }
          }),
          signal: this.abortController ? this.abortController.signal : undefined
        });

        if (geminiRes.ok && geminiRes.body) {
          const reader = geminiRes.body.getReader();
          let sseBuffer = '';

          while (true) {
            if (this.abortStreaming) {
              try { await reader.cancel(); } catch (e) {}
              break;
            }
            const { done, value } = await reader.read();
            if (done) break;

            sseBuffer += sseDecoder.decode(value, { stream: true });
            const lines = sseBuffer.split('\n');
            sseBuffer = lines.pop(); // keep partial trailing line

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const jsonStr = line.slice(6).trim();
                if (!jsonStr || jsonStr === '[DONE]') continue;
                try {
                  const data = JSON.parse(jsonStr);
                  const partText = data.candidates?.[0]?.content?.parts?.[0]?.text;
                  if (partText) {
                    handleIncomingChunk(partText);
                  }
                } catch (parseErr) {}
              }
            }
          }
          if (fullResponse.trim().length > 0) {
            streamSuccess = true;
          }
        }
      } catch (geminiErr) {
        if (!this.abortStreaming) {
          console.warn('Primary Gemini streaming notice, attempting fallback:', geminiErr);
        }
      }

      // Secondary fallback if primary streaming was interrupted or failed before any tokens
      if (!streamSuccess && !this.abortStreaming) {
        try {
          apiCallCount++;
          const backupRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${activeGeminiApiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: effectiveSystemInstruction }] },
              contents: contents,
              generationConfig: {
                temperature: 0.35,
                maxOutputTokens: 600
              }
            }),
            signal: this.abortController ? this.abortController.signal : undefined
          });

          if (backupRes.ok) {
            const bData = await backupRes.json();
            const bReply = bData.candidates?.[0]?.content?.parts?.[0]?.text;
            if (bReply) {
              handleIncomingChunk(bReply);
              streamSuccess = true;
            }
          }
        } catch (bErr) {
          console.warn('Fallback Gemini call notice:', bErr);
        }
      }

      if (!streamSuccess && !this.abortStreaming && fullResponse.trim().length === 0) {
        fullResponse = "I'm having trouble connecting to the campus network right now. Please check your internet connection and try again!";
        if (typingWrap) typingWrap.remove();
        if (streamTextSpan) {
          streamTextSpan.style.display = 'inline';
          streamTextSpan.innerHTML = `
            <div class="chat-error-state">
              <p>I'm having trouble connecting to the campus network right now.</p>
              <button class="retry-msg-btn" onclick="window.chatEngine && window.chatEngine.retryLastMessage()">🔄 Retry</button>
            </div>
          `;
        }
      }

      // Clean up cursor and typing wrap
      if (typingWrap) typingWrap.remove();
      if (cursor) cursor.remove();
      if (streamTextSpan && fullResponse.length > 0 && streamSuccess) {
        // Extract any markdown image URLs if emitted, into responseImages
        const markdownImageRegex = /!\[([^\]]*)\]\((https?:\/\/[^\s\)]+)\)/g;
        let imgMatch;
        while ((imgMatch = markdownImageRegex.exec(fullResponse)) !== null) {
          const imgAlt = imgMatch[1] || 'Campus Visual';
          const imgUrl = imgMatch[2];
          if (!responseImages.some(im => im.url === imgUrl)) {
            responseImages.push({
              id: 'img-extracted-' + Math.random().toString(36).slice(2, 8),
              title: imgAlt,
              caption: imgAlt + ' - JK Lakshmipat University',
              url: imgUrl,
              thumbnail_url: imgUrl,
              fallback_url: imgUrl,
              source_page: 'https://jklu.edu.in/',
              source_label: 'Official JKLU Portal',
              category: isFacultyInquiry ? 'faculty' : 'campus',
              is_verified: true,
              is_illustrative: false
            });
          }
        }

        // Clean final text
        let finalClean = fullResponse
          .replace(/!\s*\[([^\]]*)\](?:\([^\)]*\))?/g, '')
          .replace(/https?:\/\/[^\s]+\.(?:webp|jpg|jpeg|png|svg|gif)\b/gi, '')
          .replace(/\n{3,}/g, '\n\n')
          .trim();

        // Clean accidental opening vocal crutches if any
        finalClean = finalClean.replace(/^(?:arr?e+y*|oye|oh)\b(?:\s*(?:yaar|dost|bhai|bhaiya|bro|buddy)\b)?[,!\s]*/i, '').trim();
        if (finalClean.length > 0) {
          finalClean = finalClean.charAt(0).toUpperCase() + finalClean.slice(1);
        }
        fullResponse = finalClean;
        streamTextSpan.innerHTML = this.formatMarkdown(fullResponse);
      }

      // Populate action toolbar
      const actionsContainer = row.querySelector('.message-actions');
      if (actionsContainer && fullResponse.trim().length > 0 && streamSuccess) {
        actionsContainer.style.display = 'flex';
        actionsContainer.innerHTML = `
          <button class="msg-action-btn copy-btn" title="Copy response">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            <span>Copy</span>
          </button>
          <button class="msg-action-btn speak-btn" title="Read aloud">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
            </svg>
            <span>Speak</span>
          </button>
          <button class="msg-action-btn thumbs-up" title="Good response">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
            </svg>
          </button>
          <button class="msg-action-btn thumbs-down" title="Needs improvement">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"/>
            </svg>
          </button>
        `;
        this.bindMessageRowEvents(row, fullResponse);
      }

      // Render verified campus image cards or polite notice beneath response
      const messageBody = row.querySelector('.message-body');
      if (responseImages && responseImages.length > 0) {
        let displayImages = responseImages;
        const facultyImages = responseImages.filter(img => img.category === 'faculty' || (img.id && img.id.startsWith('faculty-')));
        if (facultyImages.length > 1) {
          const userLower = (userMessage || '').toLowerCase();
          const isPlural = userLower.includes('all') || userLower.includes('sabhi') || userLower.includes('saare') || userLower.includes('list') || userLower.includes('members');
          if (!isPlural) {
            displayImages = [facultyImages[0]];
          }
        }
        this.renderImagesBlock(messageBody, displayImages);
      } else if (isVisualInquiry) {
        this.renderNoImagesNotice(messageBody, 'https://jklu.edu.in/festivals-and-events/');
      }

      // Dev-Mode Response Performance Telemetry (active only in dev or ?debug=1)
      const totalGenTime = Date.now() - tStart;
      const isDevMode = window.DEV_MODE || (typeof location !== 'undefined' && location.search.includes('debug=1')) || (typeof localStorage !== 'undefined' && localStorage.getItem('campus_buddy_debug') === 'true');
      if (isDevMode && messageBody) {
        const perfBadge = document.createElement('div');
        perfBadge.className = 'perf-metric-badge';
        perfBadge.innerHTML = `⚡ <strong>${timeToFirstToken || totalGenTime}ms</strong> TTFT · ${totalGenTime}ms Total · ${apiCallCount} API Call(s) · ${isCacheHit ? 'Cache Hit' : 'Live'}`;
        messageBody.appendChild(perfBadge);
      }
      console.log(`[PERF] TTFT: ${timeToFirstToken || totalGenTime}ms | Total: ${totalGenTime}ms | API Calls: ${apiCallCount} | Model: gemini-3.1-flash-lite | History: ${contents.length} turns`);

      // Save to chat state
      try {
        if (this.chats[this.currentChatId]) {
          this.chats[this.currentChatId].messages.push({
            role: 'assistant',
            content: fullResponse,
            images: responseImages.length > 0 ? responseImages : undefined,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          });
          this.saveChats();
        }
      } catch (stateErr) {
        console.warn('Could not save message state:', stateErr);
      }

    } catch (unexpectedErr) {
      console.error('Unexpected error in generateResponse:', unexpectedErr);
      if (typingWrap) typingWrap.remove();
      if (streamTextSpan) {
        streamTextSpan.style.display = 'inline';
        streamTextSpan.textContent = "I'm having a little trouble thinking right now. Please try asking again in a moment!";
      }
    } finally {
      // GUARANTEED RESET: UI state can NEVER stay locked
      this.isStreaming = false;
      this.isRequestPending = false;
      if (this.sendBtn) {
        const sendIcon = this.sendBtn.querySelector('.send-icon');
        const stopSquare = this.sendBtn.querySelector('.stop-square');
        if (sendIcon) sendIcon.style.display = 'block';
        if (stopSquare) stopSquare.style.display = 'none';
      }
      this.toggleSendButton();
      this.scrollToBottom();

      // Auto-TTS playback if enabled in settings (outside of full Voice Mode)
      if (this.autoTtsEnabled && !this.isVoiceModeActive && fullResponse && fullResponse.trim().length > 0) {
        this.speakAiResponse(fullResponse);
      }

      return fullResponse;
    }
  }

  // User-friendly retry for temporary network/API disruptions
  retryLastMessage() {
    if (this.isStreaming || this.isRequestPending) return;
    const thread = this.chats[this.currentChatId];
    if (!thread || !thread.messages || thread.messages.length === 0) return;
    const lastUserMsg = [...thread.messages].reverse().find(m => m.role === 'user');
    if (lastUserMsg && lastUserMsg.content) {
      this.generateResponse(lastUserMsg.content, null);
    }
  }

  // Render responsive verified campus image cards beneath message
  renderImagesBlock(messageBody, images) {
    if (!messageBody || !Array.isArray(images) || images.length === 0) return;
    if (messageBody.querySelector('.chat-images-container')) return;

    // Strict URL deduplication: Never render cards with identical image URLs
    const seenUrls = new Set();
    const uniqueImages = images.filter(img => {
      if (!img || !img.url) return false;
      const u = img.url.toLowerCase().trim();
      if (seenUrls.has(u)) return false;
      seenUrls.add(u);
      return true;
    });

    if (uniqueImages.length === 0) return;

    const container = document.createElement('div');
    container.className = 'chat-images-container';

    uniqueImages.forEach(img => {
      const card = document.createElement('div');
      card.className = 'chat-image-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `View ${img.title || 'campus photo'}`);

      const primaryUrl = img.url;

      card.innerHTML = `
        <div class="chat-image-thumb-wrap">
          <img 
            class="chat-image-thumb" 
            src="${this.escapeHtml(primaryUrl)}" 
            alt="${this.escapeHtml(img.title || 'JKLU Campus Image')}"
            loading="lazy"
          />
          <button class="chat-image-dismiss-btn" title="Dismiss this image" aria-label="Dismiss this image">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="12" height="12">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <div class="chat-image-zoom-badge" title="Expand high-res preview">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
            </svg>
          </div>
          ${img.is_illustrative ? '<span class="chat-image-illustrative-badge">ILLUSTRATIVE</span>' : ''}
        </div>
        <div class="chat-image-info">
          <div class="chat-image-title">${this.escapeHtml(img.title || 'Campus Visual')}</div>
          ${img.caption ? `<div class="chat-image-caption">${this.escapeHtml(img.caption)}</div>` : ''}
          <div class="chat-image-footer">
            <span class="chat-image-attribution" title="${this.escapeHtml(img.attribution || 'Official JKLU')}">
              ${this.escapeHtml(img.attribution || 'Official JKLU')}
            </span>
            <a 
              href="${this.escapeHtml(img.source_page || 'https://jklu.edu.in/')}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="chat-image-source-link" 
              title="Visit official webpage"
              onclick="event.stopPropagation();"
            >
              <span>${this.escapeHtml(img.source_label || 'Official Source')}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="11" height="11">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
          </div>
        </div>
      `;

      // Allow users to dismiss/remove card if they do not want to see it
      const dismissBtn = card.querySelector('.chat-image-dismiss-btn');
      if (dismissBtn) {
        dismissBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          card.style.opacity = '0';
          card.style.transform = 'scale(0.92)';
          card.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
          setTimeout(() => {
            card.remove();
            if (container.querySelectorAll('.chat-image-card').length === 0) {
              container.remove();
            }
          }, 200);
        });
      }

      // Gracefully handle image loading failure with fallback_url retry
      const imgEl = card.querySelector('.chat-image-thumb');
      if (imgEl) {
        imgEl.onerror = () => {
          if (img.fallback_url && imgEl.src !== img.fallback_url) {
            imgEl.src = img.fallback_url;
            return;
          }
          // Do not delete the card immediately if it has a valid Supabase or official URL; hide only this single broken thumbnail
          card.style.display = 'none';
        };
      }

      // Card click opens the high-resolution lightbox
      card.addEventListener('click', () => {
        this.openImageLightbox(img);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.openImageLightbox(img);
        }
      });

      container.appendChild(card);
    });

    // Insert container right after .message-content, before .message-actions
    const contentEl = messageBody.querySelector('.message-content');
    const actionsEl = messageBody.querySelector('.message-actions');
    if (contentEl && actionsEl) {
      messageBody.insertBefore(container, actionsEl);
    } else {
      messageBody.appendChild(container);
    }

    this.scrollToBottom();
  }

  // Render polite notice when no photos are publicly available for a visual query
  renderNoImagesNotice(messageBody, officialUrl = 'https://jklu.edu.in/') {
    if (!messageBody) return;
    if (messageBody.querySelector('.chat-no-images-notice') || messageBody.querySelector('.chat-images-container')) return;

    const notice = document.createElement('div');
    notice.className = 'chat-no-images-notice';
    notice.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <div>
        <span>Verified photographs for this specific topic are currently not listed in the public university gallery. You can explore official campus facilities, departments, and event galleries directly at the </span>
        <a href="${this.escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">Official JKLU Portal</a>.
      </div>
    `;

    const actionsContainer = messageBody.querySelector('.message-actions');
    if (actionsContainer) {
      messageBody.insertBefore(notice, actionsContainer);
    } else {
      messageBody.appendChild(notice);
    }
  }

  // Open high-resolution lightbox viewer
  openImageLightbox(imgData) {
    if (!this.lightboxModal) return;

    if (this.lightboxImg) {
      this.lightboxImg.src = imgData.url;
      this.lightboxImg.alt = imgData.title || 'Campus Image';
      this.lightboxImg.onerror = () => {
        if (imgData.fallback_url && this.lightboxImg.src !== imgData.fallback_url) {
          this.lightboxImg.src = imgData.fallback_url;
          return;
        }
        this.closeImageLightbox();
      };
    }
    if (this.lightboxTitle) {
      this.lightboxTitle.textContent = imgData.title || 'Campus Photo';
    }
    if (this.lightboxCaption) {
      this.lightboxCaption.textContent = imgData.caption || '';
    }
    if (this.lightboxAttribution) {
      this.lightboxAttribution.textContent = imgData.attribution || 'Official JKLU Source';
    }
    if (this.lightboxSourceLink) {
      this.lightboxSourceLink.href = imgData.source_page || 'https://jklu.edu.in/';
      const linkSpan = this.lightboxSourceLink.querySelector('span');
      if (linkSpan) {
        linkSpan.textContent = imgData.source_label || 'Official Webpage';
      }
    }
    if (this.lightboxBadge) {
      this.lightboxBadge.textContent = imgData.is_illustrative ? 'Illustrative' : 'Official JKLU Source';
      if (imgData.is_illustrative) {
        this.lightboxBadge.style.color = '#f59e0b';
        this.lightboxBadge.style.borderColor = 'rgba(245, 158, 11, 0.4)';
        this.lightboxBadge.style.background = 'rgba(245, 158, 11, 0.12)';
      } else {
        this.lightboxBadge.style.color = '#00f2fe';
        this.lightboxBadge.style.borderColor = 'rgba(0, 242, 254, 0.3)';
        this.lightboxBadge.style.background = 'rgba(0, 242, 254, 0.12)';
      }
    }

    this.lightboxModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (window.soundEngine && window.soundEngine.playClick) {
      window.soundEngine.playClick();
    }
  }

  // Close lightbox viewer
  closeImageLightbox() {
    if (!this.lightboxModal) return;
    this.lightboxModal.style.display = 'none';
    document.body.style.overflow = '';
    if (this.lightboxImg) {
      this.lightboxImg.src = '';
    }
  }

  escapeMarkdownQuote(str) {
    if (!str) return '';
    return str.replace(/"/g, '&quot;').replace(/\n/g, ' ');
  }

  // =========================================================================
  // CHATGPT-STYLE MINIMALIST VOICE MODE ENGINE
  // (Center 3D Circle + Dark Blur Screen + Single Cross End Button + Zero Mic Loop)
  // =========================================================================

  openVoiceMode() {
    this.isVoiceModeActive = true;
    this.isAiSpeaking = false;
    this.isProcessingVoiceTurn = false;
    this.micPermissionBlocked = false;

    if (this.voiceOverlay) {
      this.voiceOverlay.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }

    const p = this.getStudentProfile();
    const studentName = p.name || 'Rohan';

    if (this.voiceSubtitleText) {
      this.voiceSubtitleText.textContent = `Hey ${studentName}! Listening to you... (Speak or tap circle)`;
    }

    if (window.soundEngine && window.soundEngine.playEnterSound) {
      window.soundEngine.playEnterSound();
    }

    this.setOrbState('LISTENING');

    // Directly start speech recognition without redundant getUserMedia locks
    this.startSpeechRecognitionLoop();
  }

  closeVoiceMode() {
    this.isVoiceModeActive = false;
    this.isAiSpeaking = false;
    this.isProcessingVoiceTurn = false;

    this.stopSpeechRecognition();

    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }

    if (this.voiceOverlay) {
      this.voiceOverlay.style.display = 'none';
      document.body.style.overflow = '';
    }
    this.setOrbState('IDLE');
  }

  handleVoiceOrbClick() {
    if (!this.isVoiceModeActive) {
      this.openVoiceMode();
      return;
    }
    if (this.isAiSpeaking) {
      // Tap circle to interrupt AI speaking immediately
      this.interruptSpeech();
      return;
    }
    if (this.lastVoiceInputTranscript && this.lastVoiceInputTranscript.trim().length > 0) {
      // Force immediate submission
      if (this.voiceSilenceTimer) clearTimeout(this.voiceSilenceTimer);
      const toSend = this.lastVoiceInputTranscript;
      this.lastVoiceInputTranscript = '';
      this.handleVoiceTurnSubmission(toSend);
      return;
    }
    // If idle, manually kickstart or re-warm recognition
    if (this.voiceSubtitleText) {
      this.voiceSubtitleText.textContent = 'Listening to you...';
    }
    this.startSpeechRecognitionLoop();
  }

  setOrbState(state) {
    this.voiceState = state;
    if (!this.voiceOrb) return;

    this.voiceOrb.classList.remove('listening', 'thinking', 'speaking');
    const stage = document.querySelector('.voice-minimal-stage');
    if (stage) stage.classList.remove('listening', 'thinking', 'speaking');

    if (state === 'LISTENING') {
      this.voiceOrb.classList.add('listening');
      if (stage) stage.classList.add('listening');
      if (this.voiceSubtitleText && !this.lastVoiceInputTranscript) {
        this.voiceSubtitleText.textContent = 'Listening to you... (Speak or tap circle)';
      }
    } else if (state === 'THINKING') {
      this.voiceOrb.classList.add('thinking');
      if (stage) stage.classList.add('thinking');
      if (this.voiceSubtitleText) {
        this.voiceSubtitleText.textContent = 'Thinking...';
      }
    } else if (state === 'SPEAKING') {
      this.voiceOrb.classList.add('speaking');
      if (stage) stage.classList.add('speaking');
    } else {
      if (this.voiceSubtitleText) {
        this.voiceSubtitleText.textContent = 'Tap circle or speak';
      }
    }
  }

  startSpeechRecognitionLoop() {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      if (this.voiceSubtitleText) {
        this.voiceSubtitleText.textContent = 'Speech recognition not supported in browser. Use Chrome or Edge.';
      }
      return;
    }

    if (this.micPermissionBlocked) return;

    // Clear existing recognition instance cleanly
    if (this.voiceRecognition) {
      try {
        this.voiceRecognition.abort();
      } catch (e) {}
      this.voiceRecognition = null;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    try {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'hi-IN'; // Multilingual Hindi / Hinglish / Indian English

      this.lastVoiceInputTranscript = '';

      rec.onstart = () => {
        this.micPermissionBlocked = false;
        if (!this.isAiSpeaking && !this.isProcessingVoiceTurn) {
          this.setOrbState('LISTENING');
        }
      };

      rec.onresult = (e) => {
        // If AI is speaking and user starts talking, interrupt AI immediately
        if (this.isAiSpeaking) {
          this.interruptSpeech();
        }

        // Ignore input if processing a submitted turn
        if (this.isProcessingVoiceTurn) return;

        let interim = '';
        let final = '';

        for (let i = e.resultIndex; i < e.results.length; ++i) {
          if (e.results[i].isFinal) {
            final += e.results[i][0].transcript;
          } else {
            interim += e.results[i][0].transcript;
          }
        }

        const combined = (final || interim || '').trim();
        if (combined) {
          this.lastVoiceInputTranscript = combined;
          if (this.voiceSubtitleText) {
            this.voiceSubtitleText.textContent = `"${combined}"`;
          }

          // Clear existing silence timer
          if (this.voiceSilenceTimer) clearTimeout(this.voiceSilenceTimer);

          // Auto-submit after 1.2s of silence
          this.voiceSilenceTimer = setTimeout(() => {
            if (this.lastVoiceInputTranscript && !this.isAiSpeaking && this.isVoiceModeActive && !this.isProcessingVoiceTurn) {
              const toSend = this.lastVoiceInputTranscript;
              this.lastVoiceInputTranscript = '';
              this.handleVoiceTurnSubmission(toSend);
            }
          }, 1200);
        }
      };

      rec.onerror = (e) => {
        console.warn('SpeechRecognition notice:', e.error);
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          this.micPermissionBlocked = true;
          if (this.voiceSubtitleText) {
            this.voiceSubtitleText.textContent = 'Microphone permission blocked. Please allow in browser address bar.';
          }
        } else if (e.error === 'no-speech') {
          if (this.voiceSubtitleText && !this.lastVoiceInputTranscript && !this.isAiSpeaking && !this.isProcessingVoiceTurn) {
            this.voiceSubtitleText.textContent = 'Listening to you... (Speak or tap circle)';
          }
        } else if (e.error === 'network') {
          if (this.voiceSubtitleText && !this.lastVoiceInputTranscript) {
            this.voiceSubtitleText.textContent = 'Tap circle to speak';
          }
        }
      };

      rec.onend = () => {
        this.voiceRecognition = null;

        // If user spoke something right before onend, submit it!
        if (this.lastVoiceInputTranscript && this.lastVoiceInputTranscript.trim().length > 0 && !this.isProcessingVoiceTurn && !this.isAiSpeaking) {
          if (this.voiceSilenceTimer) clearTimeout(this.voiceSilenceTimer);
          const toSend = this.lastVoiceInputTranscript;
          this.lastVoiceInputTranscript = '';
          this.handleVoiceTurnSubmission(toSend);
          return;
        }

        // Gentle restart only if voice mode is still open, not blocked, not speaking, not thinking
        if (this.isVoiceModeActive && !this.micPermissionBlocked && !this.isProcessingVoiceTurn && !this.isAiSpeaking) {
          setTimeout(() => {
            if (this.isVoiceModeActive && !this.micPermissionBlocked && !this.isProcessingVoiceTurn && !this.isAiSpeaking && !this.voiceRecognition) {
              this.startSpeechRecognitionLoop();
            }
          }, 600);
        }
      };

      this.voiceRecognition = rec;
      rec.start();
    } catch (err) {
      console.warn('Could not start SpeechRecognition loop:', err);
    }
  }

  stopSpeechRecognition() {
    if (this.voiceSilenceTimer) {
      clearTimeout(this.voiceSilenceTimer);
      this.voiceSilenceTimer = null;
    }
    if (this.voiceRecognition) {
      try {
        this.voiceRecognition.abort();
      } catch (e) {}
      this.voiceRecognition = null;
    }
  }

  interruptSpeech() {
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    this.isAiSpeaking = false;
    this.speechUtterance = null;
    this.isProcessingVoiceTurn = false;
    this.setOrbState('LISTENING');
  }

  async handleVoiceTurnSubmission(spokenText) {
    const text = (spokenText || '').trim();
    if (!text) {
      this.setOrbState('LISTENING');
      return;
    }

    this.isProcessingVoiceTurn = true;
    this.setOrbState('THINKING');

    // Cleanly stop recognition while AI is thinking and speaking
    this.stopSpeechRecognition();

    if (this.voiceSubtitleText) {
      this.voiceSubtitleText.textContent = `"${text}"`;
    }

    // Place message in main chat stream for full history preservation
    this.appendMessage('user', text);
    this.saveCurrentMessageToHistory('user', text);

    try {
      const response = await this.generateResponse(text, null);
      const cleanReply = (response || '').trim();

      if (this.isVoiceModeActive) {
        if (this.voiceSubtitleText) {
          this.voiceSubtitleText.textContent = cleanReply;
        }

        // Read out loud with SpeechSynthesis
        this.speakAiResponse(cleanReply, () => {
          // When speaking completes:
          if (this.isVoiceModeActive) {
            // Natural conversational breath pause (400ms), then resume listening
            setTimeout(() => {
              if (this.isVoiceModeActive) {
                this.isProcessingVoiceTurn = false;
                this.lastVoiceInputTranscript = '';
                this.setOrbState('LISTENING');
                if (this.voiceSubtitleText) {
                  this.voiceSubtitleText.textContent = 'Listening to you... (Speak or tap circle)';
                }
                this.startSpeechRecognitionLoop();
              }
            }, 400);
          } else {
            this.setOrbState('IDLE');
          }
        });
      }
    } catch (err) {
      console.error('Error in voice turn submission:', err);
      this.isProcessingVoiceTurn = false;
      if (this.isVoiceModeActive) {
        if (this.voiceSubtitleText) {
          this.voiceSubtitleText.textContent = "Ek baar phir se bol sakte ho?";
        }
        this.setOrbState('LISTENING');
        this.startSpeechRecognitionLoop();
      }
    }
  }

  // Pre-process text for natural, smooth, conversational voice delivery
  sanitizeTextForSpeech(text) {
    if (!text) return '';
    let clean = text;

    // 1. Remove code blocks
    clean = clean.replace(/```[\s\S]*?```/g, 'Code block omitted.');
    clean = clean.replace(/`([^`]+)`/g, '$1');

    // 2. Remove markdown images and links
    clean = clean.replace(/!\[([^\]]*)\](?:\([^\)]*\))?/g, '');
    clean = clean.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1');
    clean = clean.replace(/https?:\/\/[^\s]+/g, '');

    // 3. Expand university terms, rooms and designations for smooth human speech
    clean = clean.replace(/\bJKLU\b/g, 'J K L U');
    clean = clean.replace(/\bIET\b/g, 'I E T');
    clean = clean.replace(/\bLRC\b/g, 'L R C Library');
    clean = clean.replace(/\bEB1-(\d+)\b/gi, 'E B 1, Room $1');
    clean = clean.replace(/\bEB2-(\d+)\b/gi, 'E B 2, Room $1');
    clean = clean.replace(/\bB\.Tech\b/gi, 'B Tech');
    clean = clean.replace(/\bM\.Tech\b/gi, 'M Tech');
    clean = clean.replace(/\bBBA\b/gi, 'B B A');
    clean = clean.replace(/\bMBA\b/gi, 'M B A');
    clean = clean.replace(/\bCS AI\b/gi, 'Computer Science and A I');
    clean = clean.replace(/\bDr\.\s*/g, 'Doctor ');
    clean = clean.replace(/\bProf\.\s*/g, 'Professor ');
    clean = clean.replace(/\bSec\s*C\b/gi, 'Section C');
    clean = clean.replace(/\b1st\s*Yr\b/gi, 'First Year');

    // 4. Strip markdown formatting syntax
    clean = clean.replace(/[#*`_~>]/g, '');

    // 5. Remove emojis so they are not read out literally as emoji descriptions
    clean = clean.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');

    // 6. Strip accidental opening vocal crutches like Arey / Arre / Arrey / Oye
    clean = clean.replace(/^(?:arr?e+y*|oye|oh)\b(?:\s*(?:yaar|dost|bhai|bhaiya|bro|buddy)\b)?[,!\s]*/i, '').trim();
    if (clean.length > 0) {
      clean = clean.charAt(0).toUpperCase() + clean.slice(1);
    }

    // 7. Normalize whitespace
    clean = clean.replace(/\s+/g, ' ').trim();
    return clean;
  }

  // Intelligent Voice Selector prioritizing Indian English / Hindi natural voices
  getBestSpeechVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (voices.length === 0) return null;

    const priorityKeywords = [
      'google हिन्दी', 'google hi-in', 'hindi',
      'google english (india)', 'en-in', 'india',
      'heera', 'ravi', 'neerja', 'swara', 'kavya',
      'natural', 'online (natural)'
    ];

    for (const kw of priorityKeywords) {
      const match = voices.find(v => {
        const name = (v.name || '').toLowerCase();
        const lang = (v.lang || '').toLowerCase();
        return name.includes(kw) || lang.includes(kw);
      });
      if (match) return match;
    }

    const englishVoice = voices.find(v => (v.lang || '').startsWith('en') && !v.name.includes('Desktop'));
    return englishVoice || voices[0] || null;
  }

  // High-Quality Spoken Response Synthesizer
  speakAiResponse(text, onComplete) {
    if (!('speechSynthesis' in window)) {
      if (onComplete) onComplete();
      return;
    }

    const cleanSpoken = this.sanitizeTextForSpeech(text);
    if (!cleanSpoken) {
      if (onComplete) onComplete();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
    } catch (e) {}

    this.isAiSpeaking = true;
    if (this.isVoiceModeActive) {
      this.setOrbState('SPEAKING');
    }

    const utter = new SpeechSynthesisUtterance(cleanSpoken);
    const chosenVoice = this.getBestSpeechVoice();
    if (chosenVoice) {
      utter.voice = chosenVoice;
    }
    utter.rate = 1.02;
    utter.pitch = 1.0;

    let finished = false;
    const finishHandler = () => {
      if (finished) return;
      finished = true;
      this.isAiSpeaking = false;
      this.speechUtterance = null;
      if (onComplete) onComplete();
    };

    utter.onstart = () => {
      this.isAiSpeaking = true;
      if (this.isVoiceModeActive) {
        this.setOrbState('SPEAKING');
      }
    };

    utter.onend = finishHandler;
    utter.onerror = finishHandler;

    // Chromium safety watchdog: resume if paused in background
    const watchdog = setInterval(() => {
      if (!this.isAiSpeaking || finished) {
        clearInterval(watchdog);
      } else if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 300);

    this.speechUtterance = utter;
    window.speechSynthesis.speak(utter);
  }

  // Voice dictation / Web Speech API for Composer Input
  toggleVoiceInput() {
    const statusBanner = document.getElementById('composer-status-banner');
    const showNotice = (msg, isError = false) => {
      if (!statusBanner) return;
      statusBanner.textContent = msg;
      statusBanner.style.display = 'block';
      statusBanner.className = 'composer-status-banner' + (isError ? ' error' : '');
      setTimeout(() => {
        statusBanner.style.display = 'none';
      }, 4500);
    };

    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      showNotice("Voice dictation is not natively supported by this browser. Use Chrome or Edge.", true);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (this.isVoiceRecording) {
      if (this.recognition) this.recognition.stop();
      this.isVoiceRecording = false;
      this.micBtn.classList.remove('recording');
      showNotice("Microphone stopped.");
      return;
    }

    try {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = 'hi-IN'; // Multi-lingual recognition for Indian students

      this.recognition.onstart = () => {
        this.isVoiceRecording = true;
        this.micBtn.classList.add('recording');
        showNotice("🎙️ Listening... Speak naturally in Hindi, Hinglish or English.");
      };

      this.recognition.onresult = (e) => {
        let transcript = '';
        for (let i = e.resultIndex; i < e.results.length; ++i) {
          transcript += e.results[i][0].transcript;
        }
        if (transcript) {
          this.inputBox.value = transcript;
          this.adjustTextareaHeight();
          this.toggleSendButton();
        }
      };

      this.recognition.onerror = (e) => {
        this.isVoiceRecording = false;
        this.micBtn.classList.remove('recording');
        if (e.error === 'not-allowed') {
          showNotice("Microphone permission was denied. Please allow microphone access in your browser settings.", true);
        } else {
          showNotice(`Voice recognition notice: ${e.error || 'No speech detected'}.`, true);
        }
      };

      this.recognition.onend = () => {
        this.isVoiceRecording = false;
        this.micBtn.classList.remove('recording');
      };

      this.recognition.start();
    } catch (e) {
      this.isVoiceRecording = false;
      this.micBtn.classList.remove('recording');
      showNotice("Could not start microphone. Ensure browser permissions are enabled.", true);
    }
  }

  // Minimalist Markdown Parser for Academic Formatting
  formatMarkdown(content) {
    if (!content) return '';

    let html = content;

    // Code blocks with syntax wrappers
    html = html.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
      const language = lang || 'code';
      return `
        <div class="code-block-wrapper">
          <div class="code-block-header">
            <span>${language.toUpperCase()}</span>
            <button class="code-copy-btn">Copy</button>
          </div>
          <pre><code>${this.escapeHtml(code.trim())}</code></pre>
        </div>
      `;
    });

    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Headers
    html = html.replace(/^#### (.*$)/gim, '<h4 style="color:#ffffff; margin:10px 0 4px; font-size:14px;">$1</h4>');
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h3>$1</h3>');

    // Blockquotes
    html = html.replace(/^\> (.*$)/gim, '<blockquote style="border-left:3px solid var(--accent-cyan); padding-left:12px; margin:8px 0; color:#cbd5e1; font-style:italic;">$1</blockquote>');

    // Bold & Italic
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

    // Strip out markdown image syntax: ![alt](url) or ![alt] -> cleaned because photo cards render beneath message
    html = html.replace(/!\s*\[([^\]]*)\](?:\([^\)]*\))?/g, '');

    // Hyperlinks [text](url)
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--accent-cyan, #06b6d4); text-decoration:underline; font-weight:500; word-break:break-all;">$1</a>');

    // Clean up any stray exclamation mark immediately preceding a link or proper name
    html = html.replace(/!\s*(<a\b)/g, '$1');
    html = html.replace(/!\s*([A-Z][a-z]+)/g, '$1');

    // Unordered lists
    html = html.replace(/^\s*[\-\*]\s+(.*)$/gim, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/gims, '<ul>$1</ul>');
    // Deduplicate nested <ul>
    html = html.replace(/<\/ul>\s*<ul>/g, '');

    // Ordered lists
    html = html.replace(/^\s*\d+\.\s+(.*)$/gim, '<li>$1</li>');

    // Paragraph breaks
    const paragraphs = html.split(/\n\n+/);
    html = paragraphs.map(p => {
      const trimmed = p.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('<h') || trimmed.startsWith('<div') || trimmed.startsWith('<ul') || trimmed.startsWith('<ol') || trimmed.startsWith('<blockquote')) {
        return trimmed;
      }
      return `<p>${trimmed.replace(/\n/g, '<br>')}</p>`;
    }).join('');

    return html;
  }

  escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}

window.chatEngine = null;
document.addEventListener('DOMContentLoaded', () => {
  window.chatEngine = new ChatEngine();
});
