(() => {
  "use strict";

  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");
  const startButton = document.querySelector("#start-button");
  const stageStartButton = document.querySelector("#stage-start-button");
  const guideStartButton = document.querySelector("#guide-start-button");
  const stageOverlay = document.querySelector("#stage-overlay");
  const stageHint = document.querySelector("#stage-hint");
  const stageFrame = document.querySelector(".stage-frame");
  const statusText = document.querySelector("#status-text");
  const statusIndicator = document.querySelector(".instrument-status");
  const swingReadout = document.querySelector("#swing-readout");
  const streakReadout = document.querySelector("#streak-readout");
  const soundToggle = document.querySelector("#sound-toggle");
  const soundLabel = document.querySelector("#sound-label");
  const guideDialog = document.querySelector("#guide-dialog");
  const toast = document.querySelector("#toast");
  const noteSlots = [...document.querySelectorAll(".note-slot")];
  const game = {
    width: 0,
    height: 0,
    pixelRatio: 1,
    time: 0,
    angle: 0,
    angularVelocity: 0,
    running: false,
    notes: 0,
    streak: 0,
    bestStreak: 0,
    captureArmed: true,
    soundEnabled: false,
    audioContext: null,
    particles: [],
    lastFrame: 0,
    lastCapture: 0,
    toastTimer: 0
  };

  const TAU = Math.PI * 2;
  const MAX_SWING = 0.67;
  const NOTES = [523.25, 659.25, 783.99];

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    game.width = bounds.width;
    game.height = bounds.height;
    game.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(game.width * game.pixelRatio);
    canvas.height = Math.round(game.height * game.pixelRatio);
    context.setTransform(game.pixelRatio, 0, 0, game.pixelRatio, 0, 0);
    game.particles = Array.from({ length: Math.max(34, Math.floor(game.width / 15)) }, () => ({
      x: Math.random() * game.width,
      y: Math.random() * game.height,
      radius: Math.random() * 1.2 + 0.3,
      phase: Math.random() * TAU,
      speed: Math.random() * 0.6 + 0.2
    }));
  }

  function drawBackground(now) {
    const { width, height } = game;
    const gradient = context.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, "#0b1a25");
    gradient.addColorStop(1, "#07121b");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    const glow = context.createRadialGradient(width / 2, height * 0.52, 2, width / 2, height * 0.52, height * 0.72);
    glow.addColorStop(0, "rgba(57, 76, 80, 0.24)");
    glow.addColorStop(1, "rgba(9, 19, 28, 0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);

    for (const particle of game.particles) {
      const shimmer = 0.2 + (Math.sin(now * 0.0007 * particle.speed + particle.phase) + 1) * 0.24;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, TAU);
      context.fillStyle = `rgba(218, 196, 146, ${shimmer})`;
      context.fill();
    }

    drawBlueprintGrid();
    drawChamber(width / 2, height * 0.52, Math.min(height * 0.41, width * 0.25));
  }

  function drawBlueprintGrid() {
    const { width, height } = game;
    context.save();
    context.strokeStyle = "rgba(150, 162, 152, 0.045)";
    context.lineWidth = 1;
    const gridSize = 34;
    for (let x = (width % gridSize) / 2; x < width; x += gridSize) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, height);
      context.stroke();
    }
    for (let y = (height % gridSize) / 2; y < height; y += gridSize) {
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(width, y);
      context.stroke();
    }
    context.restore();
  }

  function drawChamber(cx, cy, radius) {
    context.save();
    context.translate(cx, cy);
    context.strokeStyle = "rgba(201, 171, 113, 0.22)";
    context.lineWidth = 1;
    context.beginPath();
    context.arc(0, 0, radius, 0, TAU);
    context.stroke();
    context.strokeStyle = "rgba(201, 171, 113, 0.09)";
    context.beginPath();
    context.arc(0, 0, radius * 0.83, 0, TAU);
    context.stroke();
    context.setLineDash([2, 8]);
    context.beginPath();
    context.arc(0, 0, radius * 0.94, 0, TAU);
    context.stroke();
    context.setLineDash([]);

    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * TAU - Math.PI / 2;
      const longTick = i % 5 === 0;
      const inner = radius - (longTick ? 9 : 4);
      context.strokeStyle = longTick ? "rgba(215, 187, 131, 0.37)" : "rgba(215, 187, 131, 0.18)";
      context.beginPath();
      context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      context.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
      context.stroke();
    }

    context.restore();
  }

  function drawMachine() {
    const { width, height, angle } = game;
    const pivotX = width / 2;
    const pivotY = Math.max(36, height * 0.09);
    const length = Math.min(height * 0.67, width * 0.43);
    const bobX = pivotX + Math.sin(angle) * length;
    const bobY = pivotY + Math.cos(angle) * length;

    drawSupport(pivotX, pivotY);
    drawResonanceTarget(pivotX, pivotY + length);
    context.save();
    context.setLineDash([3, 5]);
    context.strokeStyle = "rgba(204, 184, 136, 0.16)";
    context.beginPath();
    context.moveTo(pivotX, pivotY + 10);
    context.lineTo(pivotX, height * 0.52);
    context.stroke();
    context.restore();

    context.save();
    context.lineCap = "round";
    context.shadowColor = "rgba(0,0,0,.7)";
    context.shadowBlur = 9;
    context.strokeStyle = "#745e3e";
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(pivotX + 1, pivotY + 6);
    context.lineTo(bobX, bobY);
    context.stroke();
    context.shadowBlur = 0;
    context.strokeStyle = "#cfb375";
    context.lineWidth = 1.3;
    context.beginPath();
    context.moveTo(pivotX, pivotY + 6);
    context.lineTo(bobX, bobY);
    context.stroke();
    context.restore();

    drawBob(bobX, bobY, Math.max(17, Math.min(width * 0.027, 24)));
    drawResonanceArcs(pivotX, pivotY, length);
  }

  function drawResonanceTarget(x, y) {
    const pulse = 0.5 + (Math.sin(game.time * 2.6) + 1) * 0.14;
    context.save();
    context.strokeStyle = `rgba(232, 199, 123, ${pulse})`;
    context.shadowColor = "rgba(225, 190, 112, 0.68)";
    context.shadowBlur = 12 + Math.sin(game.time * 2.6) * 4;
    context.beginPath();
    context.arc(x, y, 25, 0, TAU);
    context.stroke();
    context.shadowBlur = 0;
    context.beginPath();
    context.arc(x, y, 3, 0, TAU);
    context.fillStyle = "#ddc27e";
    context.fill();
    context.restore();
  }

  function drawSupport(cx, cy) {
    context.save();
    context.translate(cx, cy);
    const plate = context.createLinearGradient(-42, 0, 42, 0);
    plate.addColorStop(0, "#51452f");
    plate.addColorStop(0.5, "#b18f54");
    plate.addColorStop(1, "#51452f");
    context.fillStyle = plate;
    context.fillRect(-43, -8, 86, 13);
    context.fillStyle = "#d9c18c";
    context.fillRect(-37, -9, 74, 1);
    context.beginPath();
    context.arc(0, 0, 8, 0, TAU);
    context.fillStyle = "#c8a667";
    context.fill();
    context.beginPath();
    context.arc(0, 0, 3.2, 0, TAU);
    context.fillStyle = "#19252b";
    context.fill();
    for (const side of [-1, 1]) {
      context.beginPath();
      context.arc(side * 32, -1.5, 2, 0, TAU);
      context.fillStyle = "#dfc58d";
      context.fill();
    }
    context.restore();
  }

  function drawBob(x, y, radius) {
    const glow = context.createRadialGradient(x, y, radius * 0.1, x, y, radius * 2.5);
    glow.addColorStop(0, "rgba(223, 190, 118, 0.32)");
    glow.addColorStop(1, "rgba(223, 190, 118, 0)");
    context.fillStyle = glow;
    context.beginPath();
    context.arc(x, y, radius * 2.5, 0, TAU);
    context.fill();

    const metal = context.createRadialGradient(x - radius * 0.35, y - radius * 0.4, radius * 0.1, x, y, radius);
    metal.addColorStop(0, "#ead397");
    metal.addColorStop(0.35, "#b89559");
    metal.addColorStop(0.78, "#705532");
    metal.addColorStop(1, "#332b20");
    context.fillStyle = metal;
    context.strokeStyle = "#e2c481";
    context.lineWidth = 1;
    context.beginPath();
    context.arc(x, y, radius, 0, TAU);
    context.fill();
    context.stroke();
    context.beginPath();
    context.arc(x, y, radius * 0.62, 0, TAU);
    context.strokeStyle = "rgba(244, 222, 169, .72)";
    context.lineWidth = 1;
    context.stroke();
    context.beginPath();
    context.arc(x, y, radius * 0.22, 0, TAU);
    context.fillStyle = "#f4dda2";
    context.fill();
    context.beginPath();
    context.arc(x - radius * 0.34, y - radius * 0.4, radius * 0.12, 0, TAU);
    context.fillStyle = "rgba(255, 246, 213, .8)";
    context.fill();
  }

  function drawResonanceArcs(cx, cy, length) {
    const radius = length * 0.68;
    context.save();
    context.strokeStyle = "rgba(214, 190, 136, 0.2)";
    context.lineWidth = 1;
    context.beginPath();
    context.arc(cx, cy, radius, Math.PI / 2 - MAX_SWING, Math.PI / 2 + MAX_SWING);
    context.stroke();
    for (const side of [-1, 1]) {
      const angle = Math.PI / 2 + side * MAX_SWING;
      context.beginPath();
      context.arc(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, 3, 0, TAU);
      context.fillStyle = "rgba(220, 193, 139, .62)";
      context.fill();
    }
    context.restore();
  }

  function render(now) {
    const delta = game.lastFrame ? Math.min((now - game.lastFrame) / 1000, 0.05) : 0;
    game.lastFrame = now;
    if (game.running) {
      game.time += delta;
      game.angle = Math.sin(game.time * 1.55) * MAX_SWING;
      game.angularVelocity = Math.cos(game.time * 1.55) * MAX_SWING * 1.55;
      if (Math.abs(game.angle) > 0.26) game.captureArmed = true;
      swingReadout.textContent = `${Math.abs(game.angle) < 0.08 ? "CENTER" : game.angle < 0 ? "LEFT" : "RIGHT"} · ${Math.round(Math.abs(game.angle) / MAX_SWING * 100)}%`;
    } else {
      game.time += delta * 0.22;
      game.angle = Math.sin(game.time * 0.48) * 0.1;
      game.angularVelocity = 0;
    }

    drawBackground(now);
    drawMachine();
    requestAnimationFrame(render);
  }

  function startGame() {
    if (game.notes >= 3) resetGame();
    game.running = true;
    stageOverlay.classList.add("is-hidden");
    stageHint.classList.add("is-visible");
    statusText.textContent = "ENGINE IN MOTION";
    statusIndicator.classList.add("is-active");
    swingReadout.textContent = "LISTENING";
  }

  function resetGame() {
    game.notes = 0;
    game.streak = 0;
    noteSlots.forEach((slot) => slot.classList.remove("is-lit"));
    document.querySelector(".note-block").setAttribute("aria-label", "Zero of three notes found");
    streakReadout.textContent = "00";
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(game.toastTimer);
    game.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 1500);
  }

  function captureNote() {
    if (!game.running) return;
    const now = performance.now();
    if (now - game.lastCapture < 180) return;
    game.lastCapture = now;

    if (game.captureArmed && Math.abs(game.angle) < 0.16 && Math.abs(game.angularVelocity) > 0.55) {
      game.captureArmed = false;
      game.notes += 1;
      game.streak += 1;
      game.bestStreak = Math.max(game.bestStreak, game.streak);
      noteSlots[game.notes - 1].classList.add("is-lit");
      document.querySelector(".note-block").setAttribute("aria-label", `${game.notes} of three notes found`);
      streakReadout.textContent = String(game.bestStreak).padStart(2, "0");
      stageFrame.classList.remove("is-captured");
      void stageFrame.offsetWidth;
      stageFrame.classList.add("is-captured");
      playTone(NOTES[game.notes - 1]);
      showToast(["A clear note, found.", "The second voice answers.", "The melody is whole."][game.notes - 1]);

      if (game.notes === 3) {
        game.running = false;
        statusText.textContent = "FIELD STUDY COMPLETE";
        statusIndicator.classList.remove("is-active");
        stageHint.classList.remove("is-visible");
        stageOverlay.querySelector(".overlay-kicker").textContent = "THE MELODY IS RESTORED";
        stageOverlay.querySelector(".overlay-copy").textContent = "Three resonant notes, held in perfect time.";
        stageStartButton.innerHTML = "PLAY THE STUDY AGAIN <span>↗</span>";
        stageOverlay.classList.remove("is-hidden");
      }
    } else {
      game.streak = 0;
      showToast("Not quite in tune — follow the pendulum.");
      playTone(190, 0.08);
    }
  }

  function playTone(frequency, duration = 0.48) {
    if (!game.soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      showToast("Audio is not available in this browser.");
      return;
    }
    if (!game.audioContext) game.audioContext = new AudioContextClass();
    if (game.audioContext.state === "suspended") game.audioContext.resume();

    const oscillator = game.audioContext.createOscillator();
    const gain = game.audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, game.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, game.audioContext.currentTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, game.audioContext.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(game.audioContext.destination);
    oscillator.start();
    oscillator.stop(game.audioContext.currentTime + duration + 0.02);
  }

  function toggleSound() {
    game.soundEnabled = !game.soundEnabled;
    soundToggle.setAttribute("aria-pressed", String(game.soundEnabled));
    soundToggle.setAttribute("aria-label", game.soundEnabled ? "Turn sound off" : "Turn sound on");
    soundLabel.textContent = game.soundEnabled ? "SOUND ON" : "SOUND OFF";
    if (game.soundEnabled) playTone(659.25, 0.2);
  }

  function openGuide() {
    if (!guideDialog.open) guideDialog.showModal();
  }

  startButton.addEventListener("click", startGame);
  stageStartButton.addEventListener("click", startGame);
  guideStartButton.addEventListener("click", () => {
    guideDialog.close();
    startGame();
  });
  document.querySelector("#how-button").addEventListener("click", openGuide);
  document.querySelector("#help-link").addEventListener("click", openGuide);
  document.querySelector("#dialog-close").addEventListener("click", () => guideDialog.close());
  soundToggle.addEventListener("click", toggleSound);
  canvas.addEventListener("pointerdown", captureNote);
  window.addEventListener("keydown", (event) => {
    if (event.code === "Space" && !guideDialog.open && !event.repeat) {
      event.preventDefault();
      captureNote();
    }
    if (event.key === "Escape" && guideDialog.open) guideDialog.close();
  });
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("orientationchange", resizeCanvas);
  if ("ResizeObserver" in window) new ResizeObserver(resizeCanvas).observe(canvas);

  resizeCanvas();
  requestAnimationFrame(render);
})();