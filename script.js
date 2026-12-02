(() => {
  "use strict";

  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");
  const elements = {
    startButtons: [
      document.querySelector("#start-button"),
      document.querySelector("#stage-start-button"),
      document.querySelector("#guide-start-button")
    ],
    overlay: document.querySelector("#stage-overlay"),
    hint: document.querySelector("#stage-hint"),
    status: document.querySelector("#status-text"),
    statusPanel: document.querySelector("#instrument-status"),
    swing: document.querySelector("#swing-readout"),
    streak: document.querySelector("#streak-readout"),
    sound: document.querySelector("#sound-toggle"),
    soundLabel: document.querySelector("#sound-label"),
    guide: document.querySelector("#guide-dialog"),
    closeGuide: document.querySelector("#dialog-close"),
    feedback: document.querySelector("#feedback"),
    noteSlots: [...document.querySelectorAll(".note-slot")],
    noteProgress: document.querySelector("#note-slots")
  };

  const TAU = Math.PI * 2;
  const MAX_SWING = 0.67;
  const CAPTURE_WINDOW = 0.12;
  const NOTES = [523.25, 659.25, 783.99];

  class SoundEngine {
    constructor() {
      this.enabled = false;
      this.audioContext = null;
    }

    toggle() {
      this.enabled = !this.enabled;
      elements.sound.setAttribute("aria-pressed", String(this.enabled));
      elements.sound.setAttribute("aria-label", this.enabled ? "Turn sound off" : "Turn sound on");
      elements.soundLabel.textContent = this.enabled ? "SOUND ON" : "SOUND OFF";

      if (this.enabled) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
          this.enabled = false;
          elements.sound.setAttribute("aria-pressed", "false");
          elements.sound.setAttribute("aria-label", "Sound is not supported");
          elements.soundLabel.textContent = "SOUND UNAVAILABLE";
          return;
        }
        this.audioContext = this.audioContext || new AudioContextClass();
        if (this.audioContext.state === "suspended") this.audioContext.resume();
      }
    }

    play(frequency, duration = 0.32) {
      if (!this.enabled || !this.audioContext) return;

      const oscillator = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      const now = this.audioContext.currentTime;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.connect(gain);
      gain.connect(this.audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + duration);
    }
  }

  class ObservatoryRenderer {
    constructor(canvasElement, drawingContext) {
      this.canvas = canvasElement;
      this.context = drawingContext;
      this.width = 0;
      this.height = 0;
      this.pixelRatio = 1;
      this.particles = [];
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.canvas);
      this.resize();
    }

    resize() {
      const bounds = this.canvas.getBoundingClientRect();
      this.width = bounds.width;
      this.height = bounds.height;
      this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.width * this.pixelRatio);
      this.canvas.height = Math.round(this.height * this.pixelRatio);
      this.context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
      this.particles = Array.from({ length: Math.max(34, Math.floor(this.width / 15)) }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 1.2 + 0.3,
        phase: Math.random() * TAU,
        speed: Math.random() * 0.6 + 0.2
      }));
    }

    draw(time, angle, running) {
      const { width, height, context: ctx } = this;
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "#0b1a25");
      gradient.addColorStop(1, "#07121b");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(width / 2, height * 0.52, 2, width / 2, height * 0.52, height * 0.72);
      glow.addColorStop(0, "rgba(57, 76, 80, 0.24)");
      glow.addColorStop(1, "rgba(9, 19, 28, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      this.drawParticles(time);
      this.drawGrid();
      this.drawChamber(width / 2, height * 0.52, Math.min(height * 0.41, width * 0.25));
      this.drawPendulum(time, angle, running);
    }

    drawParticles(time) {
      const ctx = this.context;
      for (const particle of this.particles) {
        const shimmer = 0.2 + (Math.sin(time * 0.0007 * particle.speed + particle.phase) + 1) * 0.24;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, TAU);
        ctx.fillStyle = `rgba(218, 196, 146, ${shimmer})`;
        ctx.fill();
      }
    }

    drawGrid() {
      const { width, height, context: ctx } = this;
      ctx.save();
      ctx.strokeStyle = "rgba(150, 162, 152, 0.045)";
      ctx.lineWidth = 1;
      const gridSize = 34;
      for (let x = (width % gridSize) / 2; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = (height % gridSize) / 2; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawChamber(centerX, centerY, radius) {
      const ctx = this.context;
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.strokeStyle = "rgba(201, 171, 113, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = "rgba(201, 171, 113, 0.09)";
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.83, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([2, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.94, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let index = 0; index < 60; index += 1) {
        const angle = (index / 60) * TAU - Math.PI / 2;
        const longTick = index % 5 === 0;
        const inner = radius - (longTick ? 9 : 4);
        ctx.strokeStyle = longTick ? "rgba(215, 187, 131, 0.37)" : "rgba(215, 187, 131, 0.18)";
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawPendulum(time, angle, running) {
      const { width, height, context: ctx } = this;
      const pivotX = width / 2;
      const pivotY = Math.max(36, height * 0.09);
      const length = Math.min(height * 0.67, width * 0.43);
      const bobX = pivotX + Math.sin(angle) * length;
      const bobY = pivotY + Math.cos(angle) * length;

      this.drawSupport(pivotX, pivotY);
      this.drawTarget(pivotX, pivotY + length, time, running);
      ctx.save();
      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = "rgba(204, 184, 136, 0.16)";
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY + 10);
      ctx.lineTo(pivotX, height * 0.52);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(0,0,0,.7)";
      ctx.shadowBlur = 9;
      ctx.strokeStyle = "#745e3e";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(pivotX + 1, pivotY + 6);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#cfb375";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY + 6);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();
      ctx.restore();

      this.drawBob(bobX, bobY, Math.max(17, Math.min(width * 0.027, 24)));
      this.drawArcs(pivotX, pivotY, length);
    }

    drawSupport(x, y) {
      const ctx = this.context;
      ctx.save();
      ctx.fillStyle = "#5f5139";
      ctx.strokeStyle = "#c8aa70";
      ctx.lineWidth = 1;
      ctx.fillRect(x - 59, y - 10, 118, 10);
      ctx.strokeRect(x - 59, y - 10, 118, 10);
      ctx.fillStyle = "#bba06a";
      ctx.beginPath();
      ctx.arc(x, y + 5, 6, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#28313a";
      ctx.beginPath();
      ctx.arc(x, y + 5, 2, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    drawTarget(x, y, time, running) {
      const ctx = this.context;
      const pulse = 0.5 + (Math.sin(time * 0.0026) + 1) * 0.14;
      ctx.save();
      ctx.strokeStyle = `rgba(232, 199, 123, ${pulse})`;
      ctx.shadowColor = "rgba(225, 190, 112, 0.68)";
      ctx.shadowBlur = 12 + Math.sin(time * 0.0026) * 4;
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, TAU);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, TAU);
      ctx.fillStyle = running ? "#f0d99f" : "#ddc27e";
      ctx.fill();
      ctx.restore();
    }

    drawBob(x, y, radius) {
      const ctx = this.context;
      const gradient = ctx.createRadialGradient(x - radius * 0.35, y - radius * 0.4, 2, x, y, radius);
      gradient.addColorStop(0, "#f5dfa4");
      gradient.addColorStop(0.42, "#c29c56");
      gradient.addColorStop(1, "#59442c");
      ctx.save();
      ctx.shadowColor = "rgba(227, 188, 107, .55)";
      ctx.shadowBlur = 20;
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255, 232, 178, .75)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.68, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = "rgba(255, 238, 193, .8)";
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    drawArcs(x, y, length) {
      const ctx = this.context;
      ctx.save();
      ctx.strokeStyle = "rgba(204, 174, 117, .11)";
      ctx.setLineDash([2, 7]);
      ctx.beginPath();
      ctx.arc(x, y, length, Math.PI / 2 - MAX_SWING, Math.PI / 2 + MAX_SWING);
      ctx.stroke();
      ctx.restore();
    }
  }

  class PendulumGame {
    constructor(renderer, sound) {
      this.renderer = renderer;
      this.sound = sound;
      this.running = false;
      this.elapsed = 0;
      this.angle = 0;
      this.notes = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.lastCapture = -Infinity;
      this.feedbackTimer = 0;
      this.lastFrame = 0;
      this.animate = this.animate.bind(this);
      this.animate(0);
    }

    start() {
      this.running = true;
      this.elapsed = 0;
      this.angle = MAX_SWING;
      this.notes = 0;
      this.streak = 0;
      this.lastCapture = -Infinity;
      this.updateScore();
      elements.overlay.classList.add("is-hidden");
      elements.hint.classList.add("is-visible");
      elements.statusPanel.classList.add("is-active");
      this.setStatus("ENGINE IN MOTION");
      this.showFeedback("THE ENGINE IS AWAKE");
    }

    capture() {
      if (!this.running || this.elapsed - this.lastCapture < 0.3) return;
      this.lastCapture = this.elapsed;

      if (Math.abs(this.angle) <= CAPTURE_WINDOW) {
        this.notes += 1;
        this.streak += 1;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        elements.noteSlots[this.notes - 1].classList.add("is-lit");
        elements.noteProgress.setAttribute("aria-label", `${this.notes} of 3 notes found`);
        this.sound.play(NOTES[this.notes - 1]);
        this.flashStage();
        this.updateScore();

        if (this.notes === NOTES.length) {
          this.running = false;
          this.setStatus("MELODY RESTORED");
          this.showFeedback("THE MELODY IS WHOLE");
          elements.hint.classList.remove("is-visible");
          elements.overlay.classList.remove("is-hidden");
          elements.overlay.querySelector(".overlay-kicker").textContent = "FIELD STUDY COMPLETE";
          elements.overlay.querySelector(".overlay-copy").textContent = "Three resonant notes. The observatory remembers.";
          elements.startButtons[0].querySelector("span").textContent = "Play Again";
          elements.startButtons[1].innerHTML = "REPLAY THE FIELD STUDY <span>↗</span>";
          return;
        }

        this.setStatus("RESONANCE CAPTURED");
        this.showFeedback(`NOTE ${String(this.notes).padStart(2, "0")} CAPTURED`);
      } else {
        this.streak = 0;
        this.sound.play(196, 0.2);
        this.updateScore();
        this.setStatus("LISTEN FOR THE NEXT PASS");
        this.showFeedback("MISSED THE RESONANCE", true);
      }
    }

    updateScore() {
      elements.streak.textContent = String(this.bestStreak).padStart(2, "0");
    }

    setStatus(message) {
      elements.status.textContent = message;
    }

    showFeedback(message, missed = false) {
      elements.feedback.textContent = message;
      elements.feedback.classList.toggle("is-miss", missed);
      elements.feedback.classList.add("is-visible");
      window.clearTimeout(this.feedbackTimer);
      this.feedbackTimer = window.setTimeout(() => elements.feedback.classList.remove("is-visible"), 1300);
    }

    flashStage() {
      const frame = canvas.parentElement;
      frame.classList.remove("is-captured");
      void frame.offsetWidth;
      frame.classList.add("is-captured");
    }

    animate(timestamp) {
      const delta = this.lastFrame ? Math.min((timestamp - this.lastFrame) / 1000, 0.05) : 0;
      this.lastFrame = timestamp;
      if (this.running) {
        this.elapsed += delta;
        this.angle = MAX_SWING * Math.cos(this.elapsed * 1.35);
        const halfSwing = Math.floor((this.elapsed * 1.35 + Math.PI / 2) / Math.PI);
        elements.swing.textContent = String(Math.max(0, halfSwing + 1)).padStart(2, "0");
      }
      this.renderer.draw(timestamp, this.angle, this.running);
      window.requestAnimationFrame(this.animate);
    }
  }

  const sound = new SoundEngine();
  const renderer = new ObservatoryRenderer(canvas, context);
  const game = new PendulumGame(renderer, sound);

  elements.startButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (elements.guide.open) elements.guide.close();
      elements.overlay.querySelector(".overlay-kicker").textContent = "THE ENGINE IS SLEEPING";
      elements.overlay.querySelector(".overlay-copy").textContent = "Begin the field study to awaken the spectroscope.";
      elements.startButtons[0].querySelector("span").textContent = "Start Adventure";
      elements.startButtons[1].innerHTML = "AWAKEN THE ENGINE <span>↗</span>";
      elements.noteSlots.forEach((slot) => slot.classList.remove("is-lit"));
      elements.noteProgress.setAttribute("aria-label", "Zero of three notes found");
      game.start();
    });
  });

  elements.sound.addEventListener("click", () => sound.toggle());
  document.querySelector("#how-button").addEventListener("click", () => elements.guide.showModal());
  document.querySelector("#help-link").addEventListener("click", () => elements.guide.showModal());
  elements.closeGuide.addEventListener("click", () => elements.guide.close());
  elements.guide.addEventListener("click", (event) => {
    if (event.target === elements.guide) elements.guide.close();
  });
  canvas.addEventListener("click", () => game.capture());
  window.addEventListener("keydown", (event) => {
    const targetTag = event.target instanceof HTMLElement ? event.target.tagName : "";
    const isControl = ["BUTTON", "A", "INPUT", "TEXTAREA", "SELECT"].includes(targetTag);
    if (event.code === "Space" && !elements.guide.open && !isControl) {
      event.preventDefault();
      game.capture();
    }
    if (event.code === "Escape" && elements.guide.open) elements.guide.close();
  });
})();