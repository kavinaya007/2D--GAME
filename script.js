(() => {
  'use strict';

  const SEQUENCE_LENGTH = 8;
  const SWING_SPEED = 1.35;
  const SWING_RANGE = 0.77;
  const HIT_TOLERANCE = 0.115;
  const NOTES = [
    { name: 'A♭', frequency: 415.3 },
    { name: 'B♭', frequency: 466.2 },
    { name: 'C', frequency: 523.3 },
    { name: 'E♭', frequency: 622.3 },
    { name: 'F', frequency: 698.5 },
    { name: 'G', frequency: 784.0 },
    { name: 'B♭', frequency: 932.3 },
    { name: 'C', frequency: 1046.5 }
  ];

  const canvas = document.querySelector('#game-canvas');
  const context = canvas.getContext('2d');
  const startButton = document.querySelector('#start-button');
  const howButton = document.querySelector('#how-button');
  const soundToggle = document.querySelector('#sound-toggle');
  const soundLabel = document.querySelector('#sound-label');
  const howDialog = document.querySelector('#how-dialog');
  const dialogClose = document.querySelector('#dialog-close');
  const dialogStart = document.querySelector('#dialog-start');
  const scoreElement = document.querySelector('#score');
  const progressBar = document.querySelector('#progress-bar');
  const targetNote = document.querySelector('#target-note');
  const frequencyHz = document.querySelector('#frequency-hz');
  const missionText = document.querySelector('#mission-text');
  const noteDescription = document.querySelector('#note-description');
  const roundIndicator = document.querySelector('#round-indicator');
  const gameState = document.querySelector('#game-state');
  const liveDot = document.querySelector('#live-dot');
  const canvasHint = document.querySelector('#canvas-hint');

  const stars = Array.from({ length: 60 }, (_, index) => {
    const seed = (index * 9301 + 49297) % 233280;
    return {
      x: seed / 233280,
      y: ((seed * 7) % 233280) / 233280,
      size: .4 + ((seed * 13) % 100) / 100 * .9,
      phase: (seed % 31) / 10
    };
  });

  let width = 0;
  let height = 0;
  let dpr = 1;
  let running = false;
  let complete = false;
  let soundEnabled = true;
  let score = 0;
  let attemptCount = 0;
  let startedAt = 0;
  let lastStrikeAt = 0;
  let feedback = '';
  let feedbackUntil = 0;
  let audioContext = null;

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function currentAngle(time) {
    return SWING_RANGE * Math.sin(time * SWING_SPEED);
  }

  function targetAngle() {
    return score % 2 === 0 ? -.5 : .5;
  }

  function drawScene(timestamp) {
    const time = timestamp / 1000;
    context.clearRect(0, 0, width, height);
    drawStars(time);
    drawInstrument(running ? time - startedAt : time);
    requestAnimationFrame(drawScene);
  }

  function drawStars(time) {
    for (const star of stars) {
      const alpha = .12 + (Math.sin(time * .65 + star.phase) + 1) * .1;
      context.fillStyle = `rgba(218, 198, 155, ${alpha})`;
      context.beginPath();
      context.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawInstrument(time) {
    const cx = width / 2;
    const pivotY = Math.max(43, height * .16);
    const length = Math.min(height * .47, width * .29, 174);
    const angle = currentAngle(time);
    const target = targetAngle();
    const bobX = cx + Math.sin(angle) * length;
    const bobY = pivotY + Math.cos(angle) * length;
    const targetX = cx + Math.sin(target) * length;
    const targetY = pivotY + Math.cos(target) * length;

    drawDial(cx, pivotY, length, time, target, targetX, targetY);
    drawTarget(targetX, targetY, time);
    drawPendulum(cx, pivotY, bobX, bobY);
    drawInstrumentLabels(cx, pivotY, length);
  }

  function drawDial(cx, pivotY, length, time, target, targetX, targetY) {
    context.save();
    context.lineCap = 'round';

    context.beginPath();
    context.arc(cx, pivotY, length, Math.PI / 2 - .91, Math.PI / 2 + .91);
    context.strokeStyle = 'rgba(177, 144, 82, .17)';
    context.lineWidth = 1;
    context.stroke();

    context.beginPath();
    context.arc(cx, pivotY, length, Math.PI / 2 - .78, Math.PI / 2 + .78);
    context.strokeStyle = 'rgba(211, 183, 123, .26)';
    context.lineWidth = 1;
    context.stroke();

    for (let i = 0; i <= 24; i += 1) {
      const tickAngle = -.8 + (1.6 / 24) * i;
      const innerRadius = length - (i % 3 === 0 ? 10 : 5);
      const outerRadius = length - 1;
      const x1 = cx + Math.sin(tickAngle) * innerRadius;
      const y1 = pivotY + Math.cos(tickAngle) * innerRadius;
      const x2 = cx + Math.sin(tickAngle) * outerRadius;
      const y2 = pivotY + Math.cos(tickAngle) * outerRadius;
      context.beginPath();
      context.moveTo(x1, y1);
      context.lineTo(x2, y2);
      context.strokeStyle = i % 3 === 0 ? 'rgba(218, 190, 130, .58)' : 'rgba(218, 190, 130, .23)';
      context.lineWidth = i % 3 === 0 ? 1.2 : .8;
      context.stroke();
    }

    context.beginPath();
    context.ellipse(cx, pivotY + length + 28, Math.min(115, width * .22), 11, 0, 0, Math.PI * 2);
    context.strokeStyle = 'rgba(174, 138, 76, .2)';
    context.lineWidth = 1;
    context.stroke();

    context.beginPath();
    context.arc(cx, pivotY, 8, 0, Math.PI * 2);
    context.fillStyle = '#b69860';
    context.fill();
    context.beginPath();
    context.arc(cx, pivotY, 4, 0, Math.PI * 2);
    context.fillStyle = '#0c1820';
    context.fill();
    context.beginPath();
    context.arc(cx, pivotY, 1.5, 0, Math.PI * 2);
    context.fillStyle = '#eed79d';
    context.fill();

    if (feedback && performance.now() < feedbackUntil) {
      const hit = feedback === 'IN HARMONY';
      context.fillStyle = hit ? 'rgba(227, 205, 151, .82)' : 'rgba(192, 143, 111, .72)';
      context.font = '10px "DM Mono", monospace';
      context.textAlign = 'center';
      context.letterSpacing = '2px';
      context.fillText(feedback, cx, Math.min(height - 35, targetY + 45));
    }

    context.restore();
  }

  function drawTarget(x, y, time) {
    const pulse = 1 + Math.sin(time * 4) * .12;
    context.save();
    context.shadowColor = 'rgba(239, 199, 115, .9)';
    context.shadowBlur = 17;
    context.strokeStyle = 'rgba(242, 211, 146, .76)';
    context.lineWidth = 1.2;
    context.beginPath();
    context.arc(x, y, 10 * pulse, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.arc(x, y, 3, 0, Math.PI * 2);
    context.fillStyle = '#f2d392';
    context.fill();
    context.restore();
  }

  function drawPendulum(cx, pivotY, bobX, bobY) {
    const gradient = context.createLinearGradient(cx, pivotY, bobX, bobY);

    gradient.addColorStop(0, '#d6bd82');
    gradient.addColorStop(1, '#927346');
    context.save();
    context.shadowColor = 'rgba(232, 199, 127, .12)';
    context.shadowBlur = 5;
    context.beginPath();
    context.moveTo(cx, pivotY + 5);
    context.lineTo(bobX, bobY);
    context.strokeStyle = gradient;
    context.lineWidth = 2;
    context.stroke();

    context.beginPath();
    context.arc(bobX, bobY, 14, 0, Math.PI * 2);
    context.fillStyle = 'rgba(211, 176, 103, .14)';
    context.fill();
    context.beginPath();
    context.arc(bobX, bobY, 8, 0, Math.PI * 2);
    const bobGradient = context.createRadialGradient(bobX - 3, bobY - 4, 1, bobX, bobY, 9);
    bobGradient.addColorStop(0, '#f2d99c');
    bobGradient.addColorStop(.5, '#b48f53');
    bobGradient.addColorStop(1, '#674d2c');
    context.fillStyle = bobGradient;
    context.fill();
    context.strokeStyle = 'rgba(247, 225, 175, .76)';
    context.lineWidth = 1;
    context.stroke();

    context.beginPath();
    context.arc(bobX - 2.5, bobY - 3, 1.6, 0, Math.PI * 2);
    context.fillStyle = '#fff0c7';
    context.fill();

    context.beginPath();
    context.arc(cx, pivotY + 6, 2, 0, Math.PI * 2);
    context.fillStyle = '#f2d392';
    context.fill();
    context.restore();
  }

  function drawInstrumentLabels(cx, pivotY, length) {
    context.save();
    context.fillStyle = 'rgba(203, 181, 133, .49)';
    context.font = '9px "DM Mono", monospace';
    context.textAlign = 'center';
    context.letterSpacing = '2px';
    context.fillText('ORBITAL RESONANCE', cx, pivotY + length + 52);
    context.restore();
  }

  function updateScoreboard() {
    scoreElement.textContent = String(score).padStart(2, '0');
    progressBar.style.width = `${(score / SEQUENCE_LENGTH) * 100}%`;
    roundIndicator.textContent = `SEQUENCE ${String(Math.min(score + 1, SEQUENCE_LENGTH)).padStart(2, '0')} / ${SEQUENCE_LENGTH}`;
    const note = NOTES[Math.min(score, SEQUENCE_LENGTH - 1)];
    targetNote.textContent = note.name;
    frequencyHz.textContent = `${note.frequency.toFixed(1)} Hz`;
  }

  function beginAdventure() {
    if (running) return;
    if (complete) {
      score = 0;
      attemptCount = 0;
      complete = false;
      updateScoreboard();
    }

    running = true;
    startedAt = performance.now() / 1000;
    feedback = '';
    missionText.textContent = 'Strike as the pendulum crosses the glowing mark. Eight notes will restore the regulator.';
    noteDescription.textContent = 'Strike when the orb meets the golden mark.';
    gameState.textContent = 'REGULATOR IN MOTION';
    liveDot.classList.add('is-live');
    canvasHint.textContent = 'STRIKE WHEN THE PENDULUM MEETS THE GOLDEN MARK';
    canvasHint.classList.add('is-hidden');
    startButton.innerHTML = '<span class="button-symbol" aria-hidden="true">✦</span><span>Adventure in Progress</span>';
    startButton.disabled = true;
    startButton.setAttribute('aria-disabled', 'true');
  }

  function strike() {
    if (!running || complete) return;
    const now = performance.now();
    if (now - lastStrikeAt < 220) return;
    lastStrikeAt = now;
    attemptCount += 1;

    const time = now / 1000 - startedAt;
    const difference = Math.abs(currentAngle(time) - targetAngle());
    if (difference <= HIT_TOLERANCE) {
      score += 1;
      feedback = 'IN HARMONY';
      feedbackUntil = now + 850;
      playChime(NOTES[score - 1].frequency);
      updateScoreboard();
      noteDescription.textContent = 'A clear tone rings through the observatory.';
      if (score === SEQUENCE_LENGTH) {
        complete = true;
        running = false;
        liveDot.classList.remove('is-live');
        gameState.textContent = 'SEQUENCE COMPLETE';
        missionText.textContent = `Beautifully tuned. You restored all eight notes in ${attemptCount} strikes.`;
        canvasHint.textContent = 'THE CELESTIAL REGULATOR SINGS';
        canvasHint.classList.remove('is-hidden');
        startButton.innerHTML = '<span class="button-symbol" aria-hidden="true">↻</span><span>Play Again</span><span class="button-arrow" aria-hidden="true">↗</span>';
        startButton.disabled = false;
        startButton.removeAttribute('aria-disabled');
      } else {
        missionText.textContent = `Note ${score} of ${SEQUENCE_LENGTH} restored. The next chime is waiting in the opposite arc.`;
      }
    } else {
      feedback = 'OUT OF PHASE';
      feedbackUntil = now + 700;
      playChime(196, true);
      noteDescription.textContent = 'Not quite — follow the pendulum’s swing.';
    }
  }

  function playChime(frequency, mutedTone = false) {
    if (!soundEnabled) return;
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      soundEnabled = false;
      updateSoundButton();
      return;
    }
    if (!audioContext) audioContext = new AudioContextConstructor();
    if (audioContext.state === 'suspended') audioContext.resume();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = mutedTone ? 'triangle' : 'sine';
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(mutedTone ? .045 : .13, now + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, now + (mutedTone ? .18 : 1.05));
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + (mutedTone ? .19 : 1.08));
  }

  function updateSoundButton() {
    soundLabel.textContent = soundEnabled ? 'SOUND ON' : 'SOUND OFF';
    soundToggle.setAttribute('aria-pressed', String(soundEnabled));
    soundToggle.setAttribute('aria-label', soundEnabled ? 'Turn sound off' : 'Turn sound on');
    soundToggle.querySelector('.sound-icon').textContent = soundEnabled ? '♫' : '♪';
  }

  startButton.addEventListener('click', beginAdventure);
  canvas.addEventListener('click', strike);
  soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    updateSoundButton();
  });
  howButton.addEventListener('click', () => howDialog.showModal());
  dialogClose.addEventListener('click', () => howDialog.close());
  dialogStart.addEventListener('click', () => {
    howDialog.close();
    beginAdventure();
  });
  howDialog.addEventListener('click', (event) => {
    if (event.target === howDialog) howDialog.close();
  });
  window.addEventListener('keydown', (event) => {
    const focusedElement = event.target;
    const isInteractive = focusedElement instanceof HTMLElement
      && ['BUTTON', 'A', 'INPUT', 'TEXTAREA'].includes(focusedElement.tagName);
    if (event.code === 'Space' && !howDialog.open && !isInteractive) {
      event.preventDefault();
      strike();
    }
  });
  window.addEventListener('resize', resizeCanvas);

  updateScoreboard();
  updateSoundButton();
  resizeCanvas();
  requestAnimationFrame(drawScene);
})();
