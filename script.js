(() => {
  "use strict";

  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");
  const elements = {
    screens: [...document.querySelectorAll(".screen")],
    overlay: document.querySelector("#stage-overlay"),
    stageStartButton: document.querySelector("#stage-start-button"),
    resultStats: document.querySelector("#run-results"),
    resultScore: document.querySelector("#result-score"),
    resultBestScore: document.querySelector("#result-best-score"),
    resultStars: document.querySelector("#result-stars"),
    resultTime: document.querySelector("#result-time"),
    resultNotes: document.querySelector("#result-notes"),
    resultStreak: document.querySelector("#result-streak"),
    resultElement: document.querySelector("#result-element"),
    resultResourceLabel: document.querySelector("#result-resource-label"),
    resultResource: document.querySelector("#result-resource"),
    resultMistakes: document.querySelector("#result-mistakes"),
    resultCollisions: document.querySelector("#result-collisions"),
    resultActions: document.querySelector("#result-actions"),
    continueButton: document.querySelector("#continue-button"),
    restartLevelButton: document.querySelector("#restart-level-button"),
    resultMenuButton: document.querySelector("#result-menu-button"),
    campaignScore: document.querySelector("#campaign-score"),
    chapterRewardProgress: document.querySelector("#chapter-reward-progress"),
    chapterRewards: document.querySelector("#chapter-rewards"),
    chapterRewardBanner: document.querySelector("#chapter-reward-banner"),
    chapterRewardTitle: document.querySelector("#chapter-reward-title"),
    chapterRewardPoints: document.querySelector("#chapter-reward-points"),
    pauseOverlay: document.querySelector("#pause-overlay"),
    hint: document.querySelector("#stage-hint"),
    status: document.querySelector("#status-text"),
    statusPanel: document.querySelector("#instrument-status"),
    swing: document.querySelector("#swing-readout"),
    selectedNode: document.querySelector("#selected-node-readout"),
    activeOpticalNode: document.querySelector("#active-optical-node-readout"),
    prismAngle: document.querySelector("#prism-angle-readout"),
    incomingAlignment: document.querySelector("#incoming-alignment-readout"),
    redirectedAlignment: document.querySelector("#redirected-alignment-readout"),
    rotation: document.querySelector("#rotation-readout"),
    velocity: document.querySelector("#velocity-readout"),
    length: document.querySelector("#length-readout"),
    thermalMonitor: document.querySelector("#thermal-monitor"),
    temperatureGauge: document.querySelector("#temperature-gauge"),
    temperatureValue: document.querySelector("#temperature-value"),
    temperatureRate: document.querySelector("#temperature-rate-value"),
    thermalPhase: document.querySelector("#thermal-phase"),
    thermalWarning: document.querySelector("#thermal-warning"),
    thermalWarningText: document.querySelector("#thermal-warning-text"),
    thermalProfile: document.querySelector("#thermal-profile"),
    healthMonitor: document.querySelector("#health-monitor"),
    healthTrack: document.querySelector("#health-track"),
    healthFill: document.querySelector("#health-fill"),
    healthValue: document.querySelector("#health-value"),
    healthGuidance: document.querySelector("#health-guidance"),
    obstacleMonitor: document.querySelector("#obstacle-monitor"),
    obstacleProfile: document.querySelector("#obstacle-profile"),
    obstacleWarningText: document.querySelector("#obstacle-warning-text"),
    obstacleEnergyTrack: document.querySelector("#obstacle-energy-track"),
    obstacleEnergyFill: document.querySelector("#obstacle-energy-fill"),
    obstacleEnergyValue: document.querySelector("#obstacle-energy-value"),
    obstacleGuidance: document.querySelector("#obstacle-guidance"),
    mechanicalStability: document.querySelector("#mechanical-stability"),
    stabilityFill: document.querySelector("#stability-fill"),
    streak: document.querySelector("#streak-readout"),
    sound: document.querySelector("#sound-toggle"),
    soundLabel: document.querySelector("#sound-label"),
    settingsSound: document.querySelector("#settings-sound-toggle"),
    soundVolume: document.querySelector("#sound-volume"),
    soundVolumeValue: document.querySelector("#sound-volume-value"),
    notifications: document.querySelector("#notification-toggle"),
    motion: document.querySelector("#motion-toggle"),
    hudLevel: document.querySelector("#hud-level"),
    hudChapter: document.querySelector("#hud-chapter"),
    hudTemperatureCard: document.querySelector("#hud-temperature-card"),
    hudTemperature: document.querySelector("#hud-temperature"),
    hudTemperaturePhase: document.querySelector("#hud-temperature-phase"),
    hudResourceCard: document.querySelector("#hud-resource-card"),
    hudResourceLabel: document.querySelector("#hud-resource-label"),
    hudResourceValue: document.querySelector("#hud-resource-value"),
    hudResourceMeter: document.querySelector("#hud-resource-meter"),
    hudResourceFill: document.querySelector("#hud-resource-fill"),
    hudResourceDetail: document.querySelector("#hud-resource-detail"),
    hudPuzzleValue: document.querySelector("#hud-puzzle-value"),
    hudPuzzleMeter: document.querySelector(".hud-puzzle-meter"),
    hudPuzzleFill: document.querySelector("#hud-puzzle-fill"),
    hudPuzzleDetail: document.querySelector("#hud-puzzle-detail"),
    hudElementSymbol: document.querySelector("#hud-element-symbol"),
    hudElementName: document.querySelector("#hud-element-name"),
    hudElementState: document.querySelector("#hud-element-state"),
    hudObjectiveCount: document.querySelector("#hud-objective-count"),
    hudObjectives: document.querySelector("#hud-objectives"),
    lightPower: document.querySelector("#light-intensity"),
    lightPowerValue: document.querySelector("#light-intensity-value"),
    feedback: document.querySelector("#feedback"),
    noteSlots: [...document.querySelectorAll(".note-slot")],
    noteProgress: document.querySelector("#note-slots"),
    currentLevel: document.querySelector("#current-level-name"),
    chapterTitle: document.querySelector("#chapter-title"),
    gameLevelTitle: document.querySelector("#game-level-title"),
    lessonBrief: document.querySelector("#lesson-brief"),
    lessonObjective: document.querySelector("#lesson-objective"),
    lessonTutorial: document.querySelector("#lesson-tutorial"),
    lessonTargetPattern: document.querySelector("#lesson-target-pattern"),
    lessonCompletionCondition: document.querySelector("#lesson-completion-condition"),
    lessonProgress: document.querySelector("#lesson-progress"),
    outputAlignmentLabel: document.querySelector("#output-alignment-label"),
    spaceActionLabel: document.querySelector("#space-action-label"),
    nodeDragTip: document.querySelector("#node-drag-tip"),
    requiredNoteCopy: document.querySelector("#required-note-copy"),
    streakMaximum: document.querySelector("#streak-maximum"),
    spectrumDifficulty: document.querySelector("#spectrum-difficulty"),
    spectrumProgress: document.querySelector("#spectrum-progress"),
    progressionStatus: document.querySelector("#progression-status"),
    sampleSpectrum: document.querySelector("#sample-spectrum"),
    sampleLineCount: document.querySelector("#sample-line-count"),
    sampleWavelengths: document.querySelector("#sample-wavelengths"),
    referenceLabel: document.querySelector("#reference-label"),
    referenceSpectrum: document.querySelector("#reference-spectrum"),
    referenceWavelengths: document.querySelector("#reference-wavelengths"),
    spectrumResult: document.querySelector("#spectrum-result"),
    wavelengthComparison: document.querySelector("#wavelength-comparison"),
    comparisonRows: document.querySelector("#comparison-rows"),
    elementOptions: document.querySelector("#element-options"),
    availableElementCount: document.querySelector("#available-element-count"),
    fictionalNote: document.querySelector("#fictional-note"),
    lockButton: document.querySelector("#element-lock-button"),
    lockGlyph: document.querySelector("#element-lock-glyph"),
    lockTitle: document.querySelector("#element-lock-title"),
    lockDescription: document.querySelector("#element-lock-description"),
    lockState: document.querySelector("#element-lock-state"),
    lockObjective: document.querySelector("#lock-objective"),
    lockDifficulty: document.querySelector("#lock-difficulty"),
    nextLevelButton: document.querySelector("#next-level-button")
  };

  const TAU = Math.PI * 2;
  const MAX_SWING = 0.67;
  const MAX_PENDULUM_ANGLE = 1.12;
  const REFERENCE_PENDULUM_LENGTH = 3.5;
  const SPECTROSCOPE_NODES = [-0.3, 0, 0.3];
  const NOTES = [523.25, 659.25, 783.99];
  const SPECTRUM = [
    { name: "RED", wavelength: 700, color: "#ff3b4f" },
    { name: "ORANGE", wavelength: 620, color: "#ff8738" },
    { name: "YELLOW", wavelength: 580, color: "#ffd34a" },
    { name: "GREEN", wavelength: 530, color: "#59e27d" },
    { name: "BLUE", wavelength: 470, color: "#4cb8ff" },
    { name: "INDIGO", wavelength: 445, color: "#6974ff" },
    { name: "VIOLET", wavelength: 400, color: "#c56bff" }
  ];
  const REFERENCE_WAVELENGTH = 550;
  const PRISM_DISPERSION_SCALE = 25;
  const PRISM_STEERING_LIMIT = 0.4;
  // Mount and frame coefficients are fractional expansion per °C; prismAngle is radians per °C.
  const CHAPTER_ONE = "CHAPTER 1 · THE CLOCKMAKER'S SECRET";
  const CHAPTER_TWO = "CHAPTER 2 · THE ELEMENTAL CODE";
  const CHAPTER_THREE = "CHAPTER 3 · THE UNSTABLE MECHANISM";
  const CHAPTER_FOUR = "CHAPTER 4 · THE SHIFTING CHAMBER";
  const CHAPTERS = [
    { id: "chapter-one", number: 1, title: "THE CLOCKMAKER'S SECRET", firstLevel: 1, lastLevel: 3, reward: "First Light Medallion", bonus: 300 },
    { id: "chapter-two", number: 2, title: "THE ELEMENTAL CODE", firstLevel: 4, lastLevel: 5, reward: "Thermal Compass", bonus: 500 },
    { id: "chapter-three", number: 3, title: "THE UNSTABLE MECHANISM", firstLevel: 6, lastLevel: 8, reward: "Pendulum Warden Crest", bonus: 750 },
    { id: "chapter-four", number: 4, title: "THE SHIFTING CHAMBER", firstLevel: 9, lastLevel: 10, reward: "Meridian Master's Seal", bonus: 1000 }
  ];
  const LEVELS = {
    apprentice: {
      index: 1, name: "THE FIRST SWING", captureWindow: 0.2, gravity: 9.81, pendulumLength: 3.5, damping: 0.018,
      opticalMode: "pendulum",
      failureRules: { resource: "health", condition: "health-zero", failureMessage: "MECHANISM HEALTH DEPLETED", maxHealth: 100, missDamage: 10, damageCooldown: 1.5 },
      lesson: {
        chapter: CHAPTER_ONE, title: "The First Swing", objective: "Catch your first resonant note.",
        tutorial: "Use A and D to guide the pendulum. Press SPACE as it passes the selected resonance mark. Prism and node alignment are not needed yet.",
        targetPattern: "One pendulum resonance · Hydrogen Balmer key · 5 absorption lines.",
        completionCondition: "Catch 1 resonant note and correctly match all five Hydrogen lines.",
        stageHint: "FIRST SWING · A/D STEER THE PENDULUM · SPACE CATCHES THE NOTE",
        completionMessage: "The pendulum answers your touch. The first Hydrogen key is yours.",
        requiredNotes: 1
      },
      thermal: { baseline: 38, referenceTemperature: 38, amplitude: 13, period: 22, warningLow: 32, warningHigh: 48, criticalLow: 25, criticalHigh: 55, expansion: { prismMount: 0.00045, relayMount: 0.0007, frameShear: 0.0001, prismAngle: 0.0015 } },
      lock: { id: "balmer-lock", target: "hydrogen", objective: "Identify the five-line Balmer-series absorption fingerprint.", difficulty: "Beginner · two references", candidates: ["sodium", "hydrogen"] }
    },
    brassLedger: {
      index: 2, name: "THE HIDDEN SPECTRUM", captureWindow: 0.18, gravity: 9.81, pendulumLength: 3.3, damping: 0.019,
      opticalMode: "prism",
      failureRules: { resource: "health", condition: "health-zero", failureMessage: "MECHANISM HEALTH DEPLETED", maxHealth: 100, missDamage: 12, damageCooldown: 1.5 },
      lesson: {
        chapter: CHAPTER_ONE, title: "The Hidden Spectrum", objective: "Reveal white light's hidden colours.",
        tutorial: "Move optical node A onto the pendulum beam. Press SPACE to reveal white light, then use Q and E to steer one dispersed colour into the selected lock. Node B is not used in this lesson.",
        targetPattern: "One dispersed band · Sodium's yellow D-line doublet · 588.995 and 589.592 nm.",
        completionCondition: "Route a colour through prism A, catch 1 resonant note, and match both Sodium lines.",
        stageHint: "HIDDEN SPECTRUM · ALIGN A · Q/E STEER A COLOUR · SPACE EMITS WHITE LIGHT",
        completionMessage: "White light reveals its hidden colours. The twin-lens instrument is ready.",
        requiredNotes: 1
      },
      thermal: { baseline: 42, referenceTemperature: 42, amplitude: 16, period: 19, warningLow: 32, warningHigh: 54, criticalLow: 27, criticalHigh: 61, expansion: { prismMount: 0.00055, relayMount: 0.0008, frameShear: 0.00012, prismAngle: 0.0018 } },
      lock: { id: "sodium-lock", target: "sodium", objective: "Resolve Sodium's closely spaced yellow D-line doublet.", difficulty: "Beginner · three references", candidates: ["helium", "sodium", "hydrogen"] }
    },
    heliumGallery: {
      index: 3, name: "TWIN SPECTROSCOPE", captureWindow: 0.16, gravity: 9.81, pendulumLength: 3.0, damping: 0.020,
      opticalMode: "twin",
      failureRules: { resource: "health", condition: "health-zero", failureMessage: "MECHANISM HEALTH DEPLETED", maxHealth: 100, missDamage: 12, damageCooldown: 1.4 },
      lesson: {
        chapter: CHAPTER_ONE, title: "Twin Spectroscope", objective: "Align both optical nodes and route a colour to the lock.",
        tutorial: "Drag nodes A and B, or select each node and use W/S and the arrow keys. Align the white beam with A, then turn the prism with Q/E to send a separated colour through B and into the lock.",
        targetPattern: "Two-node light path · Helium signature · 8 absorption lines from 388.865 to 667.815 nm.",
        completionCondition: "Align A and B, catch 1 resonant note, and match all eight Helium lines.",
        stageHint: "TWIN SPECTROSCOPE · ALIGN A THEN B · Q/E STEER THE PRISM · SPACE EMITS",
        completionMessage: "Both optical nodes sing in alignment. Chapter One is complete.",
        requiredNotes: 1
      },
      thermal: { baseline: 46, referenceTemperature: 46, amplitude: 20, period: 16, warningLow: 32, warningHigh: 60, criticalLow: 24, criticalHigh: 68, expansion: { prismMount: 0.00065, relayMount: 0.00095, frameShear: 0.00015, prismAngle: 0.0021 } },
      lock: { id: "helium-lock", target: "helium", objective: "Identify Helium's eight-line absorption fingerprint.", difficulty: "Beginner · three references", candidates: ["hydrogen", "helium", "sodium"] }
    },
    lithiumVault: {
      index: 4, name: "THE ELEMENTAL CODE", captureWindow: 0.16, gravity: 9.81, pendulumLength: 2.8, damping: 0.021,
      failureRules: { resource: "health", condition: "health-zero", failureMessage: "MECHANISM HEALTH DEPLETED", maxHealth: 100, missDamage: 13, damageCooldown: 1.4 },
      lesson: {
        chapter: CHAPTER_TWO, title: "The Elemental Code", objective: "Read a complete absorption fingerprint to open the Lithium lock.",
        tutorial: "Use the familiar A/B nodes and Q/E prism controls to route the beam to the lock. Activate it to reveal the unknown spectrum, then compare the number and positions of its dark lines with each reference; every line must match within ±0.75 nm. Select the resonance mark and press SPACE as the pendulum passes it to catch one note.",
        targetPattern: "Lithium · 4 absorption lines · 413.257, 460.289, 610.354 and 670.776 nm.",
        completionCondition: "Correctly identify all four Lithium lines and catch 1 resonant note.",
        stageHint: "ELEMENTAL CODE · COMPARE EVERY LINE · IDENTIFY LITHIUM · CATCH 1 NOTE",
        completionMessage: "The four-line Lithium code is solved. The temperature mystery is unlocked.",
        requiredNotes: 1
      },
      thermal: { baseline: 48, referenceTemperature: 48, amplitude: 12, period: 20, warningLow: 37, warningHigh: 59, criticalLow: 30, criticalHigh: 66, expansion: { prismMount: 0.00065, relayMount: 0.0009, frameShear: 0.00014, prismAngle: 0.0019 } },
      lock: { id: "lithium-lock", target: "lithium", objective: "Match Lithium's four programmed absorption lines.", difficulty: "Beginner · three references", candidates: ["lithium", "helium", "sodium"] }
    },
    aetheriumChamber: {
      index: 5, name: "TEMPERATURE MYSTERY", captureWindow: 0.14, gravity: 9.81, pendulumLength: 2.6, damping: 0.022,
      failureRules: { resource: "health", condition: "health-zero", failureMessage: "MECHANISM HEALTH DEPLETED", maxHealth: 100, missDamage: 13, damageCooldown: 1.3 },
      lesson: {
        chapter: CHAPTER_TWO, title: "Temperature Mystery", objective: "Watch the mechanism expand and contract, then identify its spectral key.",
        tutorial: "The thermal gauge cycles continuously. Watch its phase change from EXPANSION to CONTRACTION as warmer and cooler temperatures shift the prism and optical mounts. Recalibrate nodes A and B and the prism with dragging, W/S, arrow keys and Q/E. Observe both phases, then catch one note and match the absorption pattern.",
        targetPattern: "Aetherium · 3 archive lines · 418.320, 532.740 and 641.080 nm.",
        completionCondition: "Observe expansion and contraction, identify all three Aetherium lines, and catch 1 resonant note.",
        requiredThermalPhases: ["EXPANSION", "CONTRACTION"],
        stageHint: "TEMPERATURE MYSTERY · WATCH BOTH THERMAL PHASES · RECALIBRATE · MATCH AETHERIUM",
        completionMessage: "You compensated for both thermal phases and solved the Aetherium signature. The next archive level is unlocked.",
        requiredNotes: 1
      },
      thermal: { baseline: 44, referenceTemperature: 44, amplitude: 13, period: 18, warningLow: 34, warningHigh: 54, criticalLow: 27, criticalHigh: 61, expansion: { prismMount: 0.00072, relayMount: 0.001, frameShear: 0.00016, prismAngle: 0.002 } },
      lock: { id: "aetherium-lock", target: "aetherium", objective: "Match Aetherium's three archive absorption lines.", difficulty: "Beginner · three references", candidates: ["aetherium", "lithium", "helium"] }
    },
    noctiluciumVault: {
      index: 6, name: "THE UNSTABLE PENDULUM", captureWindow: 0.14, gravity: 9.81, pendulumLength: 2.5, damping: 0.022,
      opticalMode: "twin",
      failureRules: { resource: "health", condition: "health-zero", failureMessage: "MECHANISM HEALTH DEPLETED", maxHealth: 100, missDamage: 15, damageCooldown: 1.25 },
      pendulums: [{ lengthScale: 1, initialAngle: 0.67 }, { lengthScale: 0.64, initialAngle: -0.36 }],
      lesson: {
        chapter: CHAPTER_THREE, title: "The Unstable Pendulum", objective: "Catch one note from each of two pendulums swinging at different speeds.",
        tutorial: "Watch both pendulums: the shorter one swings faster. Align the familiar optical nodes and prism with the currently active pendulum, then press SPACE when its bob crosses the selected resonance mark. The active target switches after each successful capture; use A/D to steady the pendulum you are timing.",
        targetPattern: "Two pendulums · different lengths and swing periods · Noctilucium's 4-line lock.",
        completionCondition: "Catch 2 notes, one from each pendulum, and correctly match all four Noctilucium lines.",
        stageHint: "UNSTABLE PENDULUM · TRACK BOTH SPEEDS · ALIGN THE ACTIVE BEAM · CATCH 2 NOTES",
        completionMessage: "You kept time with both pendulums and decoded the Noctilucium lock. Double dispersion awaits.",
        requiredNotes: 2
      },
      thermal: { baseline: 52, referenceTemperature: 52, amplitude: 17, period: 15, warningLow: 37, warningHigh: 67, criticalLow: 28, criticalHigh: 78, expansion: { prismMount: 0.00082, relayMount: 0.0011, frameShear: 0.00018, prismAngle: 0.0022 } },
      lock: { id: "noctilucium-lock", target: "noctilucium", objective: "Identify the four-line Noctilucium signature.", difficulty: "Intermediate · four references", candidates: ["noctilucium", "ferrumite", "lithium", "helium"] }
    },
    grandSpectroscope: {
      index: 7, name: "DOUBLE DISPERSION", captureWindow: 0.12, gravity: 9.81, pendulumLength: 2.3, damping: 0.023,
      opticalMode: "doublePrism",
      failureRules: { resource: "health", condition: "health-zero", failureMessage: "MECHANISM HEALTH DEPLETED", maxHealth: 100, missDamage: 15, damageCooldown: 1.25 },
      lesson: {
        chapter: CHAPTER_THREE, title: "Double Dispersion", objective: "Route multiple separated light paths through two prisms.",
        tutorial: "Align prism A with the pendulum beam and prism B with the outgoing rays. Select or drag either prism; Q/E rotates the selected prism. The first prism fans white light into colours and the second disperses those paths again. Aim a resulting ray into the lock, then catch two resonant notes.",
        targetPattern: "Two prisms · multiple colour paths · Ferrumite's 4-line archive signature.",
        completionCondition: "Route at least one twice-dispersed ray into the lock, catch 2 notes, and match all four Ferrumite lines.",
        stageHint: "DOUBLE DISPERSION · ALIGN PRISM A → PRISM B · STEER BOTH · CATCH 2 NOTES",
        completionMessage: "Two prisms reveal the Ferrumite pattern in a fan of spectral paths. The cuckoo weight is stirring.",
        requiredNotes: 2
      },
      thermal: { baseline: 55, referenceTemperature: 55, amplitude: 20, period: 13, warningLow: 36, warningHigh: 73, criticalLow: 27, criticalHigh: 84, expansion: { prismMount: 0.00096, relayMount: 0.00132, frameShear: 0.00022, prismAngle: 0.0027 } },
      lock: { id: "ferrumite-lock", target: "ferrumite", objective: "Match Ferrumite's four archive absorption lines.", difficulty: "Intermediate · four references", candidates: ["ferrumite", "noctilucium", "lithium", "aetherium"] }
    },
    cuckooAwakens: {
      index: 8, name: "THE CUCKOO AWAKENS", captureWindow: 0.11, gravity: 9.81, pendulumLength: 2.15, damping: 0.024,
      opticalMode: "doublePrism",
      failureRules: { resource: "energy", condition: "energy-zero", failureMessage: "MECHANISM ENERGY DEPLETED" },
      cuckooWeights: [{ pivotX: 0.5, pivotY: 0.09, length: 0.41, amplitude: 0.78, speed: 1.65, phase: 0.4 }],
      lesson: {
        chapter: CHAPTER_THREE, title: "The Cuckoo Awakens", objective: "Keep the double-dispersed beam clear of the moving cuckoo weight and restore the final chime.",
        tutorial: "The cuckoo weight swings through the observatory and can block a resonant capture when it comes close to the pendulum bob. Watch the warning, avoid contact to preserve mechanism energy, and use the brief recovery shield after a hit to find a safe route. Align both prisms and catch three notes.",
        targetPattern: "Moving cuckoo weight · two-prism colour paths · Aetherium's 3-line archive signature.",
        completionCondition: "Avoid the moving weight, catch 3 resonant notes, and correctly match all three Aetherium lines.",
        stageHint: "CUCKOO AWAKENS · WATCH THE MOVING WEIGHT · CLEAR THE BEAM · CATCH 3 NOTES",
        completionMessage: "The cuckoo weight is safely in motion and the Aetherium lock is open. The chamber beyond is stirring.",
        requiredNotes: 3
      },
      obstacleRules: { damage: 18, recoverySeconds: 2, energyRecoveryPerSecond: 15, minimumCaptureEnergy: 20, warningDistance: 42 },
      thermal: { baseline: 57, referenceTemperature: 57, amplitude: 22, period: 12, warningLow: 34, warningHigh: 78, criticalLow: 25, criticalHigh: 88, expansion: { prismMount: 0.00108, relayMount: 0.00148, frameShear: 0.00025, prismAngle: 0.0031 } },
      lock: { id: "cuckoo-lock", target: "aetherium", objective: "Verify the three-line Aetherium signature to stabilize the awakened mechanism.", difficulty: "Intermediate · five references", candidates: ["aetherium", "ferrumite", "noctilucium", "lithium", "helium"] }
    },
    unsynchronizedChaos: {
      index: 9, name: "UNSYNCHRONIZED CHAOS", captureWindow: 0.1, gravity: 9.81, pendulumLength: 2.05, damping: 0.025,
      opticalMode: "doublePrism",
      failureRules: { resource: "energy", condition: "energy-zero", failureMessage: "MECHANISM ENERGY DEPLETED" },
      cuckooWeights: [
        { pivotX: 0.27, pivotY: 0.13, length: 0.38, amplitude: 0.82, speed: 1.15, phase: 0.2 },
        { pivotX: 0.73, pivotY: 0.16, length: 0.4, amplitude: 0.72, speed: 1.73, phase: 2.4 },
        { pivotX: 0.5, pivotY: 0.1, length: 0.4, amplitude: 0.62, speed: 0.83, phase: 4.1 }
      ],
      lesson: {
        chapter: CHAPTER_FOUR, title: "Unsynchronized Chaos", objective: "Read three independent cuckoo swings and catch three clear resonances.",
        tutorial: "Three cuckoo weights swing independently, each with its own speed and phase. Watch the proximity warning and protect mechanism energy by avoiding contact. A hit grants a brief recovery shield; use that time to clear the active pendulum's path. Recalibrate both prisms as the temperature cycles, then compare the unknown spectrum with the archive.",
        targetPattern: "Three unsynchronized moving weights · double dispersion · Vesperium's 4-line fingerprint.",
        completionCondition: "Avoid all three moving weights, catch 3 resonant notes, and match all four Vesperium lines.",
        stageHint: "UNSYNCHRONIZED CHAOS · TRACK THREE WEIGHTS · FIND A CLEAR WINDOW · CATCH 3 NOTES",
        completionMessage: "You found the rhythm between three independent weights and opened the Vesperium lock. The chamber is shifting.",
        requiredNotes: 3
      },
      obstacleRules: { damage: 22, recoverySeconds: 1.7, energyRecoveryPerSecond: 11, minimumCaptureEnergy: 20, warningDistance: 52 },
      thermal: { baseline: 61, referenceTemperature: 61, amplitude: 20, period: 11, warningLow: 38, warningHigh: 80, criticalLow: 28, criticalHigh: 91, expansion: { prismMount: 0.00116, relayMount: 0.00158, frameShear: 0.00028, prismAngle: 0.0034 } },
      lock: { id: "vesperium-lock", target: "vesperium", objective: "Identify Vesperium's four archive absorption lines.", difficulty: "Intermediate · five references", candidates: ["vesperium", "meridianite", "ferrumite", "noctilucium", "aetherium"] }
    },
    shiftingChamber: {
      index: 10, name: "THE SHIFTING CHAMBER", captureWindow: 0.09, gravity: 9.81, pendulumLength: 1.95, damping: 0.026,
      opticalMode: "doublePrism",
      failureRules: { resource: "energy", condition: "energy-zero", failureMessage: "MECHANISM ENERGY DEPLETED" },
      cuckooWeights: [
        { pivotX: 0.26, pivotY: 0.12, length: 0.42, amplitude: 0.88, speed: 1.29, phase: 1.1 },
        { pivotX: 0.74, pivotY: 0.11, length: 0.4, amplitude: 0.78, speed: 1.91, phase: 3.2 },
        { pivotX: 0.5, pivotY: 0.09, length: 0.43, amplitude: 0.68, speed: 0.96, phase: 5.3 }
      ],
      lesson: {
        chapter: CHAPTER_FOUR, title: "The Shifting Chamber", objective: "Recalibrate the double spectroscope through both thermal phases while avoiding three moving weights.",
        tutorial: "The chamber is never still: temperature shifts both prism mounts while three cuckoo weights swing at different rates. Follow the wider proximity warnings, preserve energy, and use the shorter recovery shield after impact. Compensate for thermal drift in both phases, stabilize the route through both prisms, and capture only when the active pendulum's path is clear.",
        targetPattern: "Three independently moving weights · thermal expansion and contraction · Meridianite's 5-line fingerprint.",
        completionCondition: "Observe expansion and contraction, avoid all three weights, catch 4 resonant notes, and match all five Meridianite lines.",
        requiredThermalPhases: ["EXPANSION", "CONTRACTION"],
        stageHint: "SHIFTING CHAMBER · TRACK HEAT AND THREE WEIGHTS · ALIGN BOTH PRISMS · CATCH 4 NOTES",
        completionMessage: "You mastered the moving chamber, compensated for both thermal phases, and decoded the final Meridianite fingerprint. The observatory is restored.",
        requiredNotes: 4
      },
      obstacleRules: { damage: 25, recoverySeconds: 1.4, energyRecoveryPerSecond: 8, minimumCaptureEnergy: 20, warningDistance: 62 },
      thermal: { baseline: 64, referenceTemperature: 64, amplitude: 24, period: 10, warningLow: 38, warningHigh: 86, criticalLow: 27, criticalHigh: 98, expansion: { prismMount: 0.00128, relayMount: 0.00174, frameShear: 0.00032, prismAngle: 0.0038 } },
      lock: { id: "shifting-lock", target: "meridianite", objective: "Match Meridianite's five programmed absorption lines.", difficulty: "Intermediate · six references", candidates: ["meridianite", "vesperium", "aetherium", "ferrumite", "noctilucium", "lithium"] }
    }
  };
  const LEVEL_COUNT = Object.keys(LEVELS).length;
  const ELEMENTS = {
    hydrogen: { name: "Hydrogen", symbol: "H", family: "Balmer series", wavelengths: [397.007, 410.174, 434.047, 486.135, 656.281] },
    sodium: { name: "Sodium", symbol: "Na", family: "D-line doublet", wavelengths: [588.995, 589.592] },
    helium: { name: "Helium", symbol: "He", family: "Neutral helium", wavelengths: [388.865, 402.619, 447.148, 471.314, 492.193, 501.568, 587.562, 667.815] },
    lithium: { name: "Lithium", symbol: "Li", family: "Neutral lithium", wavelengths: [413.257, 460.289, 610.354, 670.776] },
    aetherium: { name: "Aetherium", symbol: "Ae", family: "Fictional · archive series", wavelengths: [418.32, 532.74, 641.08], fictional: true },
    noctilucium: { name: "Noctilucium", symbol: "Nl", family: "Fictional · archive series", wavelengths: [396.8, 455.2, 602.8, 688.1], fictional: true },
    ferrumite: { name: "Ferrumite", symbol: "Fx", family: "Fictional · archive series", wavelengths: [425.4, 542.7, 618.6, 682.2], fictional: true },
    vesperium: { name: "Vesperium", symbol: "Vp", family: "Fictional · archive series", wavelengths: [389.42, 472.915, 556.38, 689.73], fictional: true },
    meridianite: { name: "Meridianite", symbol: "Md", family: "Fictional · archive series", wavelengths: [391.25, 438.67, 512.43, 579.86, 663.24], fictional: true }
  };
  const WAVELENGTH_MIN = 380;
  const WAVELENGTH_MAX = 700;
  const WAVELENGTH_TOLERANCE = 0.75;
  const PROGRESSION_STORAGE_KEY = "pendulum-chime-spectroscope-progress-v1";

  function calculatePerformanceStars(stats) {
    const maximumScore = stats.requiredNotes * 125 + 450;
    const performance = stats.score / maximumScore;
    return performance >= 0.85 ? 3 : performance >= 0.65 ? 2 : 1;
  }

  function getDispersionAngle(wavelength) {
    const wavelengthMicrons = wavelength / 1000;
    const referenceMicrons = REFERENCE_WAVELENGTH / 1000;
    const refractiveIndex = 1.46 + 0.004 / (wavelengthMicrons * wavelengthMicrons);
    const referenceIndex = 1.46 + 0.004 / (referenceMicrons * referenceMicrons);
    return (refractiveIndex - referenceIndex) * PRISM_DISPERSION_SCALE;
  }

  function angleDifference(from, to) {
    return Math.atan2(Math.sin(to - from), Math.cos(to - from));
  }

  function compareWavelengthLines(sampleLines, referenceLines) {
    const lineCount = Math.max(sampleLines.length, referenceLines.length);
    const comparisons = Array.from({ length: lineCount }, (_, index) => {
      const sample = sampleLines[index];
      const reference = referenceLines[index];
      const difference = sample === undefined || reference === undefined ? null : sample - reference;
      return {
        sample,
        reference,
        difference,
        aligned: difference !== null && Math.abs(difference) <= WAVELENGTH_TOLERANCE
      };
    });

    return {
      comparisons,
      isMatch: sampleLines.length === referenceLines.length && comparisons.every((line) => line.aligned)
    };
  }

  function rayCircleIntersection(origin, direction, center, radius, maxDistance) {
    const offsetX = center.x - origin.x;
    const offsetY = center.y - origin.y;
    const projectedDistance = offsetX * direction.x + offsetY * direction.y;
    const perpendicularSquared = offsetX * offsetX + offsetY * offsetY - projectedDistance * projectedDistance;
    const discriminant = radius * radius - perpendicularSquared;
    if (discriminant < 0) return null;

    const root = Math.sqrt(discriminant);
    const nearDistance = projectedDistance - root;
    const farDistance = projectedDistance + root;
    const distance = nearDistance >= 0 ? nearDistance : farDistance;
    if (distance < 0 || distance > maxDistance) return null;
    return {
      distance,
      point: {
        x: origin.x + direction.x * distance,
        y: origin.y + direction.y * distance
      }
    };
  }

  function rayToCanvasBoundary(origin, direction, width, height) {
    let distance = Infinity;
    if (direction.x > 0.000001) distance = Math.min(distance, (width - origin.x) / direction.x);
    else if (direction.x < -0.000001) distance = Math.min(distance, -origin.x / direction.x);
    if (direction.y > 0.000001) distance = Math.min(distance, (height - origin.y) / direction.y);
    else if (direction.y < -0.000001) distance = Math.min(distance, -origin.y / direction.y);
    if (!Number.isFinite(distance) || distance < 0) distance = 0;
    return {
      distance,
      point: {
        x: origin.x + direction.x * distance,
        y: origin.y + direction.y * distance
      }
    };
  }

  let selectedLevel = LEVELS.apprentice;
  let game;

  function updateSoundControls(enabled, unavailable = false) {
    elements.sound.setAttribute("aria-pressed", String(enabled));
    elements.sound.setAttribute("aria-label", unavailable ? "Sound is not supported" : enabled ? "Turn sound off" : "Turn sound on");
    elements.soundLabel.textContent = unavailable ? "SOUND UNAVAILABLE" : enabled ? "SOUND ON" : "SOUND OFF";
    elements.settingsSound.setAttribute("aria-pressed", String(enabled));
    elements.settingsSound.querySelector(".setting-toggle-label").textContent = enabled ? "ON" : "OFF";
  }

  function setTextIfChanged(element, value) {
    if (element.textContent !== value) element.textContent = value;
  }

  function navigateTo(screenId) {
    const nextScreen = document.getElementById(screenId);
    if (!nextScreen) return;
    const currentScreen = document.querySelector(".screen.is-active");
    if (currentScreen === nextScreen) return;

    if (currentScreen) {
      if (currentScreen.id === "game-screen") {
        game.running = false;
        game.paused = false;
        game.pressedKeys.clear();
        elements.pauseOverlay.classList.add("is-hidden");
        elements.pauseOverlay.setAttribute("aria-hidden", "true");
      }
      currentScreen.classList.remove("is-active");
      currentScreen.classList.add("is-exiting");
      currentScreen.setAttribute("aria-hidden", "true");
      currentScreen.inert = true;
      window.setTimeout(() => currentScreen.classList.remove("is-exiting"), 220);
    }

    nextScreen.classList.remove("is-exiting");
    nextScreen.classList.add("is-active");
    nextScreen.setAttribute("aria-hidden", "false");
    nextScreen.inert = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (screenId === "game-screen") canvas.focus({ preventScroll: true });
    if (screenId === "main-menu") document.querySelector("#main-menu #start-button").focus({ preventScroll: true });
  }

  elements.screens.forEach((screen) => {
    const active = screen.classList.contains("is-active");
    screen.setAttribute("aria-hidden", String(!active));
    screen.inert = !active;
  });

  class SoundEngine {
    constructor() {
      this.enabled = false;
      this.volume = 0.58;
      this.audioContext = null;
      this.masterGain = null;
      this.effectTimes = new Map();
    }

    setVolume(volume) {
      if (!Number.isFinite(volume) || volume < 0 || volume > 1) {
        throw new RangeError("Sound volume must be between 0 and 1.");
      }
      this.volume = volume;
      if (this.masterGain && this.audioContext) {
        this.masterGain.gain.setTargetAtTime(this.volume, this.audioContext.currentTime, 0.025);
      }
    }

    toggle() {
      this.enabled = !this.enabled;
      updateSoundControls(this.enabled);

      if (this.enabled) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
          this.enabled = false;
          updateSoundControls(false, true);
          return;
        }
        this.audioContext = this.audioContext || new AudioContextClass();
        if (!this.masterGain) {
          this.masterGain = this.audioContext.createGain();
          this.masterGain.gain.value = this.volume;
          this.masterGain.connect(this.audioContext.destination);
        }
        if (this.audioContext.state === "suspended") this.audioContext.resume();
      }
    }

    play(frequency, duration = 0.32) {
      this.playTone(frequency, duration, { volume: 0.15, attack: 0.012 });
    }

    playTone(frequency, duration, options = {}) {
      if (!this.enabled || !this.audioContext || !this.masterGain) return;
      const start = this.audioContext.currentTime + (options.delay || 0);
      const safeDuration = Math.max(0.025, duration);
      const peak = Math.max(0.0001, options.volume || 0.05);
      const oscillator = this.audioContext.createOscillator();
      const envelope = this.audioContext.createGain();
      oscillator.type = options.type || "sine";
      oscillator.frequency.setValueAtTime(frequency, start);
      if (options.endFrequency && options.endFrequency !== frequency) {
        oscillator.frequency.exponentialRampToValueAtTime(options.endFrequency, start + safeDuration);
      }

      const attack = Math.min(options.attack || 0.008, safeDuration * 0.4);
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(peak, start + attack);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + safeDuration);

      if (options.filter) {
        const filter = this.audioContext.createBiquadFilter();
        filter.type = options.filter;
        filter.frequency.setValueAtTime(options.filterFrequency || 1400, start);
        oscillator.connect(filter);
        filter.connect(envelope);
      } else {
        oscillator.connect(envelope);
      }
      envelope.connect(this.masterGain);
      oscillator.start(start);
      oscillator.stop(start + safeDuration + 0.01);
    }

    playNoise(duration, volume, cutoff) {
      if (!this.enabled || !this.audioContext || !this.masterGain) return;
      const start = this.audioContext.currentTime;
      const safeDuration = Math.max(0.025, duration);
      const buffer = this.audioContext.createBuffer(1, Math.ceil(this.audioContext.sampleRate * safeDuration), this.audioContext.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let index = 0; index < samples.length; index += 1) samples[index] = Math.random() * 2 - 1;

      const source = this.audioContext.createBufferSource();
      const filter = this.audioContext.createBiquadFilter();
      const envelope = this.audioContext.createGain();
      source.buffer = buffer;
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoff, start);
      envelope.gain.setValueAtTime(Math.max(volume, 0.0001), start);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + safeDuration);
      source.connect(filter);
      filter.connect(envelope);
      envelope.connect(this.masterGain);
      source.start(start);
      source.stop(start + safeDuration);
    }

    playEffect(effect, variation = 0) {
      if (!this.enabled || !this.audioContext) return;
      const cooldowns = {
        pendulum: 100,
        clock: 100,
        gear: 110,
        light: 140,
        prism: 180,
        correct: 180,
        incorrect: 140,
        unlock: 320,
        cuckoo: 180,
        collision: 420,
        victory: 900,
        defeat: 900
      };
      const key = effect === "gear" ? effect : `${effect}-${variation}`;
      const now = performance.now();
      if (now - (this.effectTimes.get(key) || -Infinity) < (cooldowns[effect] || 160)) return;
      this.effectTimes.set(key, now);

      switch (effect) {
        case "pendulum": {
          const pitch = variation % 2 ? 590 : 510;
          this.playTone(pitch, 0.055, { type: "triangle", volume: 0.035, endFrequency: pitch * 0.72 });
          break;
        }
        case "clock":
          this.playTone(1480, 0.035, { type: "triangle", volume: 0.022, endFrequency: 980 });
          this.playTone(92, 0.045, { volume: 0.018, delay: 0.008, endFrequency: 70 });
          break;
        case "gear":
          this.playTone(150 + variation * 9, 0.085, { type: "sawtooth", volume: 0.024, endFrequency: 108, filter: "lowpass", filterFrequency: 620 });
          this.playTone(620, 0.04, { type: "triangle", volume: 0.012, delay: 0.012, endFrequency: 420 });
          break;
        case "light":
          this.playTone(320, 0.28, { volume: 0.075, endFrequency: 1040, attack: 0.035 });
          this.playTone(640, 0.2, { type: "triangle", volume: 0.024, delay: 0.04, endFrequency: 1280 });
          break;
        case "prism":
          [520, 780, 1040].forEach((pitch, index) => {
            this.playTone(pitch, 0.16, { type: "triangle", volume: 0.032, delay: index * 0.045, endFrequency: pitch * 1.08 });
          });
          break;
        case "correct":
          [660, 880, 1108].forEach((pitch, index) => {
            this.playTone(pitch, 0.2, { volume: 0.042, delay: index * 0.055 });
          });
          break;
        case "incorrect":
          this.playTone(247, 0.18, { type: "sawtooth", volume: 0.038, endFrequency: 174, filter: "lowpass", filterFrequency: 720 });
          this.playTone(233, 0.12, { volume: 0.022, delay: 0.045, endFrequency: 196 });
          break;
        case "unlock":
          [523, 659, 784, 1047].forEach((pitch, index) => {
            this.playTone(pitch, 0.3, { volume: 0.052, delay: index * 0.085 });
          });
          this.playTone(1568, 0.42, { type: "triangle", volume: 0.025, delay: 0.27 });
          break;
        case "cuckoo":
          this.playTone(392 + (variation % 3) * 55, 0.12, { type: "triangle", volume: 0.027, endFrequency: 330 });
          this.playTone(196, 0.1, { volume: 0.02, delay: 0.03 });
          break;
        case "collision":
          this.playNoise(0.14, 0.07, 520);
          this.playTone(110, 0.2, { type: "sawtooth", volume: 0.065, endFrequency: 46, filter: "lowpass", filterFrequency: 360 });
          this.playTone(840, 0.045, { type: "square", volume: 0.025, endFrequency: 260 });
          break;
        case "victory":
          [523, 659, 784, 1047, 1319].forEach((pitch, index) => {
            this.playTone(pitch, 0.42, { volume: 0.055, delay: index * 0.11 });
          });
          break;
        case "defeat":
          [392, 311, 233, 155].forEach((pitch, index) => {
            this.playTone(pitch, 0.34, { type: "triangle", volume: 0.05, delay: index * 0.12, endFrequency: pitch * 0.88 });
          });
          break;
        default:
          this.effectTimes.delete(key);
      }
    }
  }

  class ElementalLock {
    constructor(configuration, reference) {
      this.id = configuration.id;
      this.objective = configuration.objective;
      this.difficulty = configuration.difficulty;
      this.target = reference;
      this.wavelengths = [...reference.wavelengths];
      this.state = "sealed";
    }

    activate() {
      if (this.state !== "sealed") return false;
      this.state = "active";
      return true;
    }

    check(candidate) {
      if (this.state !== "active") return { isMatch: false, comparisons: [] };
      const result = compareWavelengthLines(this.wavelengths, candidate.wavelengths);
      if (result.isMatch) this.state = "unlocked";
      return result;
    }
  }

  class AbsorptionSpectrumPuzzle {
    constructor(sound) {
      this.sound = sound;
      this.currentLevel = null;
      this.activeLock = null;
      this.candidates = [];
      this.unlockedLevel = 1;
      this.completedLevels = new Set();
      this.openLocks = new Set();
      this.levelStats = Object.create(null);
      this.loadProgress();
      this.renderWavelengthAxis();
      this.renderLevelAvailability();
    }

    loadProgress() {
      try {
        const savedProgress = window.localStorage.getItem(PROGRESSION_STORAGE_KEY);
        if (!savedProgress) return;

        const progress = JSON.parse(savedProgress);
        if (!progress || ![1, 2, 3].includes(progress.version) || !Array.isArray(progress.completedLevels)) {
          throw new Error("Saved progression has an unsupported format.");
        }

        const validLevels = progress.completedLevels.filter((index) =>
          Number.isInteger(index) && index >= 1 && index <= LEVEL_COUNT);
        const orderedLevels = [...new Set(validLevels)].sort((first, second) => first - second);
        const isSequential = orderedLevels.every((index, position) => index === position + 1);
        const hasInvalidValues = validLevels.length !== progress.completedLevels.length;
        const hasDuplicateValues = orderedLevels.length !== validLevels.length;
        if (hasInvalidValues || hasDuplicateValues || !isSequential) {
          throw new Error("Saved progression contains an invalid or incomplete level sequence.");
        }

        const completedLevels = new Set(orderedLevels);
        const levelStats = Object.create(null);
        if (progress.version >= 2) {
          if (!progress.levelStats || typeof progress.levelStats !== "object" || Array.isArray(progress.levelStats)) {
            throw new Error("Saved level statistics are invalid.");
          }
          Object.entries(progress.levelStats).forEach(([key, stats]) => {
            const levelIndex = Number(key);
            const missingStars = progress.version === 3 && (!Number.isInteger(stats && stats.stars) || stats.stars < 1 || stats.stars > 3);
            if (!Number.isInteger(levelIndex) || !completedLevels.has(levelIndex) || !this.isValidLevelStats(stats) || missingStars) {
              throw new Error("Saved level statistics contain an invalid record.");
            }
            levelStats[levelIndex] = {
              ...stats,
              stars: Number.isInteger(stats.stars) ? stats.stars : calculatePerformanceStars(stats)
            };
          });
        }

        this.completedLevels = completedLevels;
        this.openLocks = new Set(orderedLevels);
        this.levelStats = levelStats;
        this.updateUnlockedLevel();
        if (progress.version < 3) this.saveProgress();
      } catch (error) {
        console.error("Could not load saved level progression.", error);
        this.showProgressionStorageWarning();
      }
    }

    isValidLevelStats(stats) {
      return Boolean(stats)
        && Number.isInteger(stats.score) && stats.score >= 0
        && Number.isFinite(stats.elapsedSeconds) && stats.elapsedSeconds >= 0
        && Number.isInteger(stats.notes) && stats.notes >= 0
        && Number.isInteger(stats.requiredNotes) && stats.requiredNotes > 0
        && stats.notes <= stats.requiredNotes
        && Number.isInteger(stats.bestStreak) && stats.bestStreak >= 0 && stats.bestStreak <= stats.notes
        && Number.isInteger(stats.resourcePercent) && stats.resourcePercent >= 0 && stats.resourcePercent <= 100
        && ["HEALTH", "ENERGY"].includes(stats.resourceName)
        && Number.isInteger(stats.failedCaptures) && stats.failedCaptures >= 0
        && Number.isInteger(stats.wrongMatches) && stats.wrongMatches >= 0
        && Number.isInteger(stats.collisions) && stats.collisions >= 0
        && typeof stats.lockOpened === "boolean"
        && (stats.stars === undefined || (Number.isInteger(stats.stars) && stats.stars >= 1 && stats.stars <= 3));
    }

    saveProgress() {
      const progress = {
        version: 3,
        completedLevels: [...this.completedLevels].sort((first, second) => first - second),
        levelStats: this.levelStats
      };

      try {
        window.localStorage.setItem(PROGRESSION_STORAGE_KEY, JSON.stringify(progress));
        elements.progressionStatus.hidden = true;
      } catch (error) {
        console.error("Could not save level progression.", error);
        this.showProgressionStorageWarning();
      }
    }

    showProgressionStorageWarning() {
      elements.progressionStatus.textContent = "Progress storage is unavailable. Level wins will only be saved for this session.";
      elements.progressionStatus.hidden = false;
    }

    updateUnlockedLevel() {
      let nextLevel = 1;
      while (nextLevel < LEVEL_COUNT && this.completedLevels.has(nextLevel)) nextLevel += 1;
      this.unlockedLevel = nextLevel;
    }

    updateProgressDisplay() {
      elements.spectrumProgress.textContent = `${String(this.openLocks.size).padStart(2, "0")} / ${String(LEVEL_COUNT).padStart(2, "0")}`;
    }

    renderLevelAvailability() {
      document.querySelectorAll(".level-card").forEach((card) => {
        const level = LEVELS[card.dataset.level];
        if (!level) return;
        const completed = this.completedLevels.has(level.index);
        const locked = level.index > this.unlockedLevel;
        const stats = this.levelStats[level.index];
        const stars = stats ? stats.stars : completed ? 1 : 0;
        let rating = card.querySelector(".level-card-stars");
        if (!rating) {
          rating = document.createElement("span");
          rating.className = "level-card-stars";
          card.insertBefore(rating, card.querySelector(".level-card-cta"));
        }
        rating.textContent = `${"★".repeat(stars)}${"☆".repeat(3 - stars)}`;
        rating.setAttribute("aria-label", completed
          ? `${stars} of 3 performance stars` : "Not completed yet");
        card.disabled = locked;
        card.classList.toggle("is-locked", locked);
        card.classList.toggle("is-completed", completed);
        card.querySelector(".level-number span").textContent = completed ? "· COMPLETE" : locked ? "· SEALED" : "· READY";
        card.querySelector(".level-card-cta").firstChild.textContent = completed ? "REPLAY LEVEL " : locked ? "LOCKED " : "BEGIN TRIAL ";
        card.setAttribute("aria-label", `${level.name.replace("THE ", "")}, level ${level.index}${locked ? ", locked" : completed ? `, completed with ${stars} of 3 performance stars` : ", ready to play"}`);
      });
      this.renderCampaignProgress();
    }

    isChapterComplete(chapter) {
      for (let levelIndex = chapter.firstLevel; levelIndex <= chapter.lastLevel; levelIndex += 1) {
        if (!this.completedLevels.has(levelIndex)) return false;
      }
      return true;
    }

    getCompletedChapterRewards() {
      return CHAPTERS.filter((chapter) => this.isChapterComplete(chapter));
    }

    renderCampaignProgress() {
      const earnedRewards = this.getCompletedChapterRewards();
      const levelScore = Object.values(this.levelStats).reduce((total, stats) => total + stats.score, 0);
      const rewardScore = earnedRewards.reduce((total, chapter) => total + chapter.bonus, 0);
      elements.campaignScore.textContent = (levelScore + rewardScore).toLocaleString();
      elements.chapterRewardProgress.textContent = `${earnedRewards.length} / ${CHAPTERS.length}`;

      const fragment = document.createDocumentFragment();
      CHAPTERS.forEach((chapter) => {
        const earned = this.isChapterComplete(chapter);
        const card = document.createElement("article");
        card.className = `chapter-reward-card${earned ? " is-earned" : ""}`;
        card.setAttribute("aria-label", `Chapter ${chapter.number} ${earned ? "complete" : "incomplete"}: ${chapter.reward}`);

        const emblem = document.createElement("span");
        emblem.className = "chapter-reward-emblem";
        emblem.setAttribute("aria-hidden", "true");
        emblem.textContent = earned ? "✦" : "◇";

        const copy = document.createElement("span");
        copy.className = "chapter-reward-copy";
        const chapterLabel = document.createElement("small");
        chapterLabel.textContent = `CHAPTER ${chapter.number}`;
        const chapterTitle = document.createElement("strong");
        chapterTitle.textContent = chapter.title;
        const rewardLabel = document.createElement("span");
        rewardLabel.textContent = earned ? `${chapter.reward} · +${chapter.bonus}` : "REWARD SEALED";
        copy.append(chapterLabel, chapterTitle, rewardLabel);
        card.append(emblem, copy);
        fragment.append(card);
      });
      elements.chapterRewards.replaceChildren(fragment);
    }

    renderWavelengthAxis() {
      for (const axis of [document.querySelector("#sample-wavelength-axis"), document.querySelector("#reference-wavelength-axis")]) {
        const fragment = document.createDocumentFragment();
        for (let wavelength = WAVELENGTH_MIN; wavelength <= WAVELENGTH_MAX; wavelength += 40) {
          const tick = document.createElement("span");
          tick.className = "axis-tick";
          tick.style.left = `${((wavelength - WAVELENGTH_MIN) / (WAVELENGTH_MAX - WAVELENGTH_MIN)) * 100}%`;
          tick.textContent = String(wavelength);
          fragment.append(tick);
        }
        axis.replaceChildren(fragment);
      }
    }

    start(level) {
      this.currentLevel = level;
      this.activeLock = new ElementalLock(level.lock, ELEMENTS[level.lock.target]);
      this.candidates = level.lock.candidates.map((id) => ELEMENTS[id]);
      this.openLocks = new Set(this.completedLevels);
      elements.spectrumDifficulty.textContent = level.lock.difficulty;
      this.updateProgressDisplay();
      elements.availableElementCount.textContent = `${String(this.candidates.length).padStart(2, "0")} REFERENCES`;
      elements.fictionalNote.hidden = !this.activeLock.target.fictional;
      elements.lockObjective.textContent = level.lock.objective;
      elements.lockDifficulty.textContent = level.lock.difficulty;
      elements.nextLevelButton.hidden = true;
      this.renderOptions();
      this.renderSealedLock();
    }

    completeLesson(levelIndex, stats) {
      if (!this.isValidLevelStats(stats)) {
        throw new Error(`Cannot record level ${levelIndex} without valid completion statistics.`);
      }
      this.completedLevels.add(levelIndex);
      this.openLocks.add(levelIndex);
      const previousBest = this.levelStats[levelIndex];
      if (!previousBest || stats.score > previousBest.score
        || (stats.score === previousBest.score && stats.elapsedSeconds < previousBest.elapsedSeconds)) {
        this.levelStats[levelIndex] = stats;
      }
      this.updateUnlockedLevel();
      this.saveProgress();
      this.renderLevelAvailability();
      this.updateProgressDisplay();
    }

    renderOptions() {
      const fragment = document.createDocumentFragment();
      this.candidates.forEach((element, index) => {
        const button = document.createElement("button");
        button.className = "element-option";
        button.type = "button";
        button.disabled = true;
        button.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-label", `Compare ${element.name}, ${element.family}, ${element.wavelengths.length} reference lines`);
        button.innerHTML = `<span class="element-symbol">${element.symbol}</span><span class="element-option-copy"><strong>${element.name}</strong><small>${element.family}</small></span><span class="element-option-lines">${String(element.wavelengths.length).padStart(2, "0")} LINES</span>`;
        button.addEventListener("click", () => this.checkCandidate(element));
        fragment.append(button);
      });
      elements.elementOptions.replaceChildren(fragment);
    }

    renderSealedLock() {
      elements.lockButton.className = "element-lock";
      elements.lockButton.disabled = false;
      elements.lockButton.setAttribute("aria-pressed", "false");
      elements.lockButton.setAttribute("aria-label", `Activate level ${this.currentLevel.index} elemental lock`);
      elements.lockGlyph.textContent = "◈";
      elements.lockTitle.textContent = `ELEMENTAL LOCK ${String(this.currentLevel.index).padStart(2, "0")} · SEALED`;
      elements.lockDescription.textContent = "Activate the lock to reveal its absorption fingerprint.";
      elements.lockState.textContent = "DORMANT";
      elements.sampleLineCount.textContent = "SEALED · ACTIVATE LOCK";
      this.renderSpectrum(elements.sampleSpectrum, []);
      elements.sampleWavelengths.replaceChildren();
      elements.referenceLabel.textContent = "AWAITING ACTIVATION";
      this.renderSpectrum(elements.referenceSpectrum, []);
      elements.referenceWavelengths.replaceChildren();
      elements.wavelengthComparison.hidden = true;
      elements.spectrumResult.className = "comparison-result";
      elements.spectrumResult.innerHTML = '<span class="comparison-result-icon" aria-hidden="true">◈</span><span>Activate the elemental lock to inspect its programmed absorption lines.</span>';
    }

    activateLock() {
      if (!game.running || game.levelFailed || !this.activeLock || !this.activeLock.activate()) return;
      elements.lockButton.disabled = true;
      elements.lockButton.classList.add("is-active");
      elements.lockButton.setAttribute("aria-pressed", "true");
      elements.lockButton.setAttribute("aria-label", `Level ${this.currentLevel.index} lock active`);
      elements.lockTitle.textContent = `ELEMENTAL LOCK ${String(this.currentLevel.index).padStart(2, "0")} · ACTIVE`;
      elements.lockDescription.textContent = this.activeLock.objective;
      elements.lockState.textContent = "ACTIVE";
      elements.sampleLineCount.textContent = `${String(this.activeLock.wavelengths.length).padStart(2, "0")} ABSORPTION LINES`;
      this.renderSpectrum(elements.sampleSpectrum, this.activeLock.wavelengths);
      this.renderWavelengthList(elements.sampleWavelengths, this.activeLock.wavelengths);
      elements.referenceLabel.textContent = "SELECT A REFERENCE";
      this.renderSpectrum(elements.referenceSpectrum, []);
      elements.referenceWavelengths.replaceChildren();
      elements.wavelengthComparison.hidden = true;
      elements.spectrumResult.className = "comparison-result";
      elements.spectrumResult.innerHTML = '<span class="comparison-result-icon" aria-hidden="true">◎</span><span>Compare the measured line positions with the candidate elements.</span>';
      elements.elementOptions.querySelectorAll(".element-option").forEach((button) => { button.disabled = false; });
      game.spectralLinesAligned = 0;
      game.updateCampaignHud();
    }

    renderSpectrum(track, wavelengths, lineStates = []) {
      const fragment = document.createDocumentFragment();
      wavelengths.forEach((wavelength, index) => {
        const marker = document.createElement("span");
        marker.className = "spectrum-marker";
        if (lineStates[index] === true) marker.classList.add("is-aligned");
        if (lineStates[index] === false) marker.classList.add("is-misaligned");
        marker.style.left = `${((wavelength - WAVELENGTH_MIN) / (WAVELENGTH_MAX - WAVELENGTH_MIN)) * 100}%`;
        marker.title = `${wavelength.toFixed(3)} nm`;
        marker.setAttribute("aria-label", `Absorption line at ${wavelength.toFixed(3)} nanometres`);
        fragment.append(marker);
      });
      track.replaceChildren(fragment);
      track.setAttribute("aria-label", wavelengths.length
        ? `Absorption spectrum with dark lines at ${wavelengths.map((wavelength) => `${wavelength.toFixed(3)} nanometres`).join(", ")}`
        : "Select an element to display its reference spectrum");
    }

    renderWavelengthList(container, wavelengths) {
      const fragment = document.createDocumentFragment();
      wavelengths.forEach((wavelength, index) => {
        const line = document.createElement("span");
        line.className = "wavelength-chip";
        line.textContent = `L${index + 1} · ${wavelength.toFixed(3)} nm`;
        fragment.append(line);
      });
      container.replaceChildren(fragment);
    }

    checkCandidate(candidate) {
      if (!game.running || game.levelFailed || !this.activeLock || this.activeLock.state !== "active") return;
      const result = this.activeLock.check(candidate);
      game.spectralLinesAligned = result.comparisons.filter((line) => line.aligned).length;
      game.updateCampaignHud();

      elements.elementOptions.querySelectorAll(".element-option").forEach((button) => {
        const isSelected = button.getAttribute("aria-label").startsWith(`Compare ${candidate.name},`);
        button.setAttribute("aria-pressed", String(isSelected));
        button.classList.toggle("is-correct", isSelected && result.isMatch);
        button.classList.toggle("is-incorrect", isSelected && !result.isMatch);
      });
      elements.referenceLabel.textContent = `${candidate.symbol} · ${candidate.name.toUpperCase()}`;
      this.renderSpectrum(elements.referenceSpectrum, candidate.wavelengths);
      this.renderWavelengthList(elements.referenceWavelengths, candidate.wavelengths);
      this.renderComparisonTable(result.comparisons);
      elements.wavelengthComparison.hidden = false;

      if (result.isMatch) {
        elements.elementOptions.querySelectorAll(".element-option").forEach((button) => { button.disabled = true; });
        this.renderSpectrum(elements.sampleSpectrum, this.activeLock.wavelengths, result.comparisons.map(() => true));
        elements.spectrumResult.className = "comparison-result is-correct";
        elements.spectrumResult.innerHTML = `<span class="comparison-result-icon" aria-hidden="true">✓</span><span>MATCH CONFIRMED · ${candidate.name.toUpperCase()} — all ${this.activeLock.wavelengths.length} lines align within ±${WAVELENGTH_TOLERANCE.toFixed(2)} nm.</span>`;
        this.sound.playEffect("correct", this.currentLevel.index);
        game.flashStage("is-spectrum-match");
        game.renderer.emitBurst(game.renderer.width / 2, game.renderer.height * 0.52, "#91e6ad", 22);
        this.unlockActiveLock(candidate);
      } else {
        game.wrongSpectralMatches += 1;
        game.applyFailureDamage("INCORRECT SPECTRAL MATCH");
        this.sound.playEffect("incorrect", this.currentLevel.index);
        game.flashStage("is-spectrum-miss");
        game.renderer.emitBurst(game.renderer.width / 2, game.renderer.height * 0.52, "#f08c76", 9);
        this.renderSpectrum(elements.sampleSpectrum, this.activeLock.wavelengths, result.comparisons.map((line) => line.aligned));
        const alignedCount = result.comparisons.filter((line) => line.aligned).length;
        elements.spectrumResult.className = "comparison-result is-incorrect";
        elements.spectrumResult.innerHTML = `<span class="comparison-result-icon" aria-hidden="true">×</span><span>LOCK REJECTED · ${alignedCount} OF ${this.activeLock.wavelengths.length} LINES ALIGN. Inspect the offsets and try another element.</span>`;
      }
    }

    renderComparisonTable(comparisons) {
      const fragment = document.createDocumentFragment();
      comparisons.forEach((line, index) => {
        const row = document.createElement("tr");
        row.className = line.aligned ? "is-aligned" : "is-misaligned";
        const values = [
          `LINE ${String(index + 1).padStart(2, "0")}`,
          line.sample === undefined ? "—" : line.sample.toFixed(3),
          line.reference === undefined ? "—" : line.reference.toFixed(3),
          line.difference === null ? "—" : `${line.difference > 0 ? "+" : ""}${line.difference.toFixed(3)}`,
          line.aligned ? "ALIGNED" : line.difference === null ? "NO LINE" : "OFFSET"
        ];
        values.forEach((value, cellIndex) => {
          const cell = document.createElement(cellIndex === 0 ? "th" : "td");
          if (cellIndex === 0) cell.scope = "row";
          cell.textContent = value;
          row.append(cell);
        });
        fragment.append(row);
      });
      elements.comparisonRows.replaceChildren(fragment);
    }

    unlockActiveLock(candidate) {
      const levelIndex = this.currentLevel.index;
      this.openLocks.add(levelIndex);
      this.updateProgressDisplay();
      game.updateCampaignHud();
      elements.lockButton.classList.add("is-unlocked");
      elements.lockButton.setAttribute("aria-label", `Level ${levelIndex} lock opened: ${candidate.name}`);
      elements.lockGlyph.textContent = candidate.symbol;
      elements.lockTitle.textContent = `ELEMENTAL LOCK ${String(levelIndex).padStart(2, "0")} · OPEN`;
      elements.lockDescription.textContent = `${candidate.name} identified · ${this.activeLock.wavelengths.length} spectral lines verified.`;
      elements.lockState.textContent = "UNLOCKED";
      const opticalPath = game.traceOpticalPath();
      this.sound.playEffect("unlock", levelIndex);
      this.sound.play(NOTES[Math.min(levelIndex - 1, NOTES.length - 1)]);
      game.flashStage("is-unlocked");
      game.renderer.emitBurst(opticalPath.target.x, opticalPath.target.y, "#a9f0b3", 28);
      this.renderLevelAvailability();

      game.checkLessonCompletion();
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
      this.effects = [];
      this.bobTrail = [];
      this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      this.bobTrail = [];
      this.particles = Array.from({ length: Math.max(34, Math.floor(this.width / 15)) }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 1.2 + 0.3,
        phase: Math.random() * TAU,
        speed: Math.random() * 0.6 + 0.2
      }));
    }

    draw(time, angle, running, selectedNodeIndex, lightIntensity, pendulumLength, opticalNodes, selectedOpticalNodeIndex, opticalPath, additionalPendulums, activePendulumIndex, cuckooWeights, cuckooWeightAngles, warningCuckooIndices, collisionCuckooIndices, recoveringFromCollision) {
      const { width, height, context: ctx } = this;
      const animationTime = this.reduceMotion ? 0 : time;
      this.drawRoom(animationTime);
      this.drawParticles(animationTime);
      this.drawChamber(width / 2, height * 0.52, Math.min(height * 0.41, width * 0.25));
      const lockIlluminated = lightIntensity > 0 && opticalPath.outputAligned;
      this.drawPendulum(animationTime, angle, running, activePendulumIndex === 0 ? selectedNodeIndex : -1, lockIlluminated, pendulumLength);
      this.drawAdditionalPendulums(animationTime, additionalPendulums, activePendulumIndex, selectedNodeIndex, lockIlluminated);
      if (recoveringFromCollision) {
        const activeAngle = activePendulumIndex === 0 ? angle : additionalPendulums[activePendulumIndex - 1].angle;
        const activeLength = activePendulumIndex === 0 ? pendulumLength : additionalPendulums[activePendulumIndex - 1].length;
        const pivotX = activePendulumIndex === 0 ? width / 2 : width * 0.24;
        const pivotY = activePendulumIndex === 0 ? Math.max(36, height * 0.09) : Math.max(36, height * 0.13);
        const bobLength = Math.min(height * 0.67, width * 0.43) * activeLength / REFERENCE_PENDULUM_LENGTH;
        const bobRadius = activePendulumIndex === 0
          ? Math.max(16, Math.min(width * 0.027, 23))
          : Math.max(13, Math.min(width * 0.022, 19));
        this.drawRecoveryShield(animationTime, pivotX + Math.sin(activeAngle) * bobLength, pivotY + Math.cos(activeAngle) * bobLength, bobRadius);
      }
      cuckooWeights.forEach((weight, index) => {
        this.drawCuckooWeight(
          weight,
          cuckooWeightAngles[index] || 0,
          warningCuckooIndices.includes(index),
          collisionCuckooIndices.includes(index),
          animationTime,
          index,
          cuckooWeights.length
        );
      });
      this.drawSpectroscope(animationTime, lightIntensity, opticalNodes, selectedOpticalNodeIndex, opticalPath);
      this.drawBurstEffects(time);
    }

    drawRoom(time) {
      const { width, height, context: ctx } = this;
      const floorY = height * 0.84;
      const wall = ctx.createLinearGradient(0, 0, 0, floorY);
      wall.addColorStop(0, "#14222a");
      wall.addColorStop(0.55, "#18242a");
      wall.addColorStop(1, "#241f1a");
      ctx.fillStyle = wall;
      ctx.fillRect(0, 0, width, height);

      const light = ctx.createRadialGradient(width * 0.5, height * 0.46, 4, width * 0.5, height * 0.46, height * 0.78);
      light.addColorStop(0, "rgba(176, 127, 61, 0.12)");
      light.addColorStop(0.55, "rgba(42, 63, 67, 0.12)");
      light.addColorStop(1, "rgba(5, 11, 16, 0.3)");
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, width, height);

      const boardHeight = Math.max(34, height * 0.12);
      for (let y = boardHeight; y < floorY; y += boardHeight) {
        ctx.fillStyle = "rgba(5, 10, 13, 0.17)";
        ctx.fillRect(0, y, width, 2);
        for (let x = (Math.floor(y / boardHeight) % 2) * 55; x < width; x += 190) {
          ctx.fillStyle = "rgba(5, 10, 13, 0.2)";
          ctx.fillRect(x, y, 2, boardHeight);
        }
      }

      ctx.save();
      ctx.strokeStyle = "rgba(177, 127, 65, 0.13)";
      ctx.lineWidth = 1;
      for (let x = 20; x < width; x += 38) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, floorY);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = "#392b20";
      ctx.fillRect(0, floorY, width, height - floorY);
      const floor = ctx.createLinearGradient(0, floorY, 0, height);
      floor.addColorStop(0, "rgba(184, 132, 69, 0.2)");
      floor.addColorStop(1, "rgba(7, 12, 16, 0.65)");
      ctx.fillStyle = floor;
      ctx.fillRect(0, floorY, width, height - floorY);
      ctx.strokeStyle = "rgba(197, 149, 83, 0.16)";
      ctx.lineWidth = 1;
      for (let x = -width; x < width * 2; x += 85) {
        ctx.beginPath();
        ctx.moveTo(width / 2 + (x - width / 2) * 0.28, floorY);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let row = 1; row <= 3; row += 1) {
        const y = floorY + ((height - floorY) * row) / 4;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      this.drawWindow(width * 0.105, height * 0.28, Math.min(width * 0.13, height * 0.33), height * 0.31, time);
      this.drawWindow(width * 0.765, height * 0.27, Math.min(width * 0.13, height * 0.33), height * 0.31, time);
      this.drawClock(width * 0.34, height * 0.27, Math.min(37, height * 0.085), time, 0.4);
      this.drawClock(width * 0.68, height * 0.29, Math.min(31, height * 0.072), time, -0.25);
      this.drawGear(width * 0.28, height * 0.65, Math.min(28, height * 0.065), 12, time * 0.00045);
      this.drawGear(width * 0.73, height * 0.68, Math.min(35, height * 0.08), 14, -time * 0.00035);
      this.drawLantern(width * 0.055, height * 0.19, time);
      this.drawLantern(width * 0.945, height * 0.2, time + 1.7);
      this.drawChain(width * 0.48, 0, height * 0.13);
      this.drawChain(width * 0.54, 0, height * 0.1);
      this.drawPipes(time);
      this.drawWorkbench(floorY);

      const vignette = ctx.createRadialGradient(width / 2, height / 2, height * 0.2, width / 2, height / 2, width * 0.72);
      vignette.addColorStop(0, "rgba(2, 8, 13, 0)");
      vignette.addColorStop(1, "rgba(2, 8, 13, 0.52)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    }

    drawWindow(x, y, width, height, time) {
      const ctx = this.context;
      ctx.save();
      ctx.shadowColor = "rgba(109, 177, 195, 0.35)";
      ctx.shadowBlur = 22;
      const sky = ctx.createLinearGradient(x, y, x + width, y + height);
      sky.addColorStop(0, "#273f4a");
      sky.addColorStop(0.55, "#172f3d");
      sky.addColorStop(1, "#101c29");
      ctx.fillStyle = sky;
      ctx.fillRect(x, y, width, height);
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(214, 205, 166, 0.74)";
      ctx.beginPath();
      ctx.arc(x + width * 0.69, y + height * 0.25, Math.max(5, width * 0.09), 0, TAU);
      ctx.fill();
      ctx.fillStyle = "rgba(157, 191, 184, 0.22)";
      ctx.beginPath();
      ctx.moveTo(x, y + height * 0.77);
      ctx.lineTo(x + width * 0.3, y + height * 0.51);
      ctx.lineTo(x + width * 0.53, y + height * 0.78);
      ctx.lineTo(x + width * 0.78, y + height * 0.58);
      ctx.lineTo(x + width, y + height * 0.76);
      ctx.lineTo(x + width, y + height);
      ctx.lineTo(x, y + height);
      ctx.fill();
      for (let i = 0; i < 5; i += 1) {
        const starX = x + ((i * 37 + 17) % 83) / 100 * width;
        const starY = y + ((i * 23 + 13) % 61) / 100 * height;
        ctx.globalAlpha = 0.35 + (Math.sin(time * 0.001 + i) + 1) * 0.2;
        ctx.fillStyle = "#eddda9";
        ctx.fillRect(starX, starY, 1.5, 1.5);
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#735737";
      ctx.lineWidth = 5;
      ctx.strokeRect(x, y, width, height);
      ctx.strokeStyle = "rgba(205, 166, 99, 0.72)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 4, y + 4, width - 8, height - 8);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + width / 2, y + 2);
      ctx.lineTo(x + width / 2, y + height - 2);
      ctx.moveTo(x + 2, y + height * 0.56);
      ctx.lineTo(x + width - 2, y + height * 0.56);
      ctx.stroke();
      ctx.restore();
    }

    drawClock(x, y, radius, time, phase) {
      const ctx = this.context;
      ctx.save();
      ctx.strokeStyle = "rgba(180, 131, 65, 0.5)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, y - radius - 5);
      ctx.stroke();
      const face = ctx.createRadialGradient(x - radius * 0.3, y - radius * 0.35, 2, x, y, radius);
      face.addColorStop(0, "#b89961");
      face.addColorStop(0.18, "#5a472f");
      face.addColorStop(1, "#1a2021");
      ctx.shadowColor = "rgba(216, 162, 77, 0.22)";
      ctx.shadowBlur = 12;
      ctx.fillStyle = face;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#c29a59";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = "rgba(236, 212, 158, 0.75)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 12; i += 1) {
        const a = i / 12 * TAU;
        ctx.beginPath();
        ctx.moveTo(x + Math.sin(a) * radius * 0.76, y - Math.cos(a) * radius * 0.76);
        ctx.lineTo(x + Math.sin(a) * radius * 0.88, y - Math.cos(a) * radius * 0.88);
        ctx.stroke();
      }
      const hand = time * 0.0004 + phase;
      ctx.strokeStyle = "#e4c47d";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.sin(hand) * radius * 0.52, y - Math.cos(hand) * radius * 0.52);
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.sin(hand * 0.22) * radius * 0.72, y - Math.cos(hand * 0.22) * radius * 0.72);
      ctx.stroke();
      ctx.fillStyle = "#edd28e";
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    drawGear(x, y, radius, teeth, rotation) {
      const ctx = this.context;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.shadowColor = "rgba(205, 145, 55, 0.2)";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#76542c";
      ctx.strokeStyle = "#c0924d";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i < teeth * 4; i += 1) {
        const angle = i / (teeth * 4) * TAU;
        const r = i % 4 < 2 ? radius : radius * 0.78;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(232, 192, 117, 0.62)";
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.57, 0, TAU);
      ctx.stroke();
      for (let i = 0; i < 8; i += 1) {
        const a = i / 8 * TAU;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * radius * 0.19, Math.sin(a) * radius * 0.19);
        ctx.lineTo(Math.cos(a) * radius * 0.53, Math.sin(a) * radius * 0.53);
        ctx.stroke();
      }
      ctx.fillStyle = "#d1a65f";
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.16, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    drawLantern(x, y, time) {
      const ctx = this.context;
      const flicker = 0.88 + Math.sin(time * 0.008) * 0.08;
      ctx.save();
      ctx.strokeStyle = "rgba(193, 145, 74, 0.68)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, y - 10);
      ctx.stroke();
      const glow = ctx.createRadialGradient(x, y, 2, x, y, 42);
      glow.addColorStop(0, `rgba(255, 190, 83, ${0.22 * flicker})`);
      glow.addColorStop(1, "rgba(255, 160, 50, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(x - 42, y - 42, 84, 84);
      ctx.fillStyle = "#513a24";
      ctx.strokeStyle = "#d0a45b";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x - 8, y - 11, 16, 23, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = `rgba(255, 211, 126, ${flicker})`;
      ctx.shadowColor = "#ffb94e";
      ctx.shadowBlur = 13;
      ctx.fillRect(x - 3, y - 6, 6, 13);
      ctx.restore();
    }

    drawChain(x, y, length) {
      const ctx = this.context;
      ctx.save();
      ctx.strokeStyle = "rgba(178, 137, 75, 0.48)";
      ctx.lineWidth = 1;
      for (let cy = 0; cy < length; cy += 7) {
        ctx.beginPath();
        ctx.ellipse(x, y + cy, 2, 4, 0, 0, TAU);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawPipes(time) {
      const { width, height, context: ctx } = this;
      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "#342f28";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.73);
      ctx.lineTo(width * 0.08, height * 0.73);
      ctx.lineTo(width * 0.08, height * 0.62);
      ctx.moveTo(width, height * 0.72);
      ctx.lineTo(width * 0.92, height * 0.72);
      ctx.lineTo(width * 0.92, height * 0.6);
      ctx.stroke();
      ctx.strokeStyle = "#9c7948";
      ctx.lineWidth = 2;
      ctx.stroke();
      this.drawGear(width * 0.08, height * 0.73, 7, 8, -time * 0.0005);
      this.drawGear(width * 0.92, height * 0.72, 7, 8, time * 0.0005);
      ctx.restore();
    }

    drawWorkbench(floorY) {
      const { width, height, context: ctx } = this;
      const y = floorY + height * 0.035;
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
      ctx.shadowBlur = 12;
      const wood = ctx.createLinearGradient(0, y, 0, y + 13);
      wood.addColorStop(0, "#9a7040");
      wood.addColorStop(0.35, "#63452c");
      wood.addColorStop(1, "#35281d");
      ctx.fillStyle = wood;
      ctx.fillRect(0, y, width, 13);
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#493522";
      ctx.fillRect(width * 0.13, y + 13, 10, height * 0.14);
      ctx.fillRect(width * 0.86, y + 13, 10, height * 0.14);
      ctx.strokeStyle = "rgba(226, 182, 111, 0.32)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y + 3);
      ctx.lineTo(width, y + 3);
      ctx.stroke();
      for (let i = 0; i < 5; i += 1) {
        const x = width * (0.25 + i * 0.11);
        ctx.fillStyle = "rgba(226, 190, 124, 0.45)";
        ctx.beginPath();
        ctx.arc(x, y + 6, 1.3, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    drawParticles(time) {
      const ctx = this.context;
      for (const particle of this.particles) {
        const shimmer = 0.2 + (Math.sin(time * 0.0007 * particle.speed + particle.phase) + 1) * 0.24;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, TAU);
        ctx.fillStyle = `rgba(218, 196, 146, ${shimmer})`;
        ctx.fill();
        if (particle.radius > 1 && Math.sin(time * 0.001 + particle.phase) > 0.97) {
          ctx.fillStyle = `rgba(255, 193, 91, ${shimmer})`;
          ctx.fillRect(particle.x - 1, particle.y - 1, 2, 2);
        }
      }
    }

    emitBurst(x, y, color, count = 18) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      const particleCount = this.reduceMotion ? Math.min(count, 5) : count;
      const birthTime = performance.now();
      for (let index = 0; index < particleCount; index += 1) {
        const angle = Math.random() * TAU;
        const speed = this.reduceMotion ? 28 : 60 + Math.random() * 145;
        this.effects.push({
          type: "spark",
          x, y,
          velocityX: Math.cos(angle) * speed,
          velocityY: Math.sin(angle) * speed,
          radius: 1 + Math.random() * 2.4,
          bornAt: birthTime,
          lifetime: this.reduceMotion ? 260 : 520 + Math.random() * 360,
          color
        });
      }
      this.effects.push({ type: "ring", x, y, bornAt: birthTime, lifetime: this.reduceMotion ? 260 : 480, color });
      if (this.effects.length > 240) this.effects.splice(0, this.effects.length - 240);
    }

    drawBurstEffects(time) {
      this.effects = this.effects.filter((effect) => time - effect.bornAt < effect.lifetime);
      if (!this.effects.length) return;
      const ctx = this.context;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      this.effects.forEach((effect) => {
        const progress = Math.max(0, (time - effect.bornAt) / effect.lifetime);
        const alpha = 1 - progress;
        if (effect.type === "ring") {
          ctx.globalAlpha = alpha * 0.7;
          ctx.strokeStyle = this.colorWithAlpha(effect.color, 0.8);
          ctx.shadowColor = effect.color;
          ctx.shadowBlur = 12 * alpha;
          ctx.lineWidth = 1.5 * alpha + 0.4;
          ctx.beginPath();
          ctx.arc(effect.x, effect.y, 8 + progress * 56, 0, TAU);
          ctx.stroke();
          return;
        }

        const age = progress * effect.lifetime / 1000;
        const x = effect.x + effect.velocityX * age;
        const y = effect.y + effect.velocityY * age + 36 * age * age;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = effect.color;
        ctx.shadowColor = effect.color;
        ctx.shadowBlur = 9 * alpha;
        ctx.beginPath();
        ctx.arc(x, y, effect.radius * alpha, 0, TAU);
        ctx.fill();
      });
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

    drawPendulum(time, angle, running, selectedNodeIndex, lightActive, pendulumLength) {
      const { width, height, context: ctx } = this;
      const pivotX = width / 2;
      const pivotY = Math.max(36, height * 0.09);
      const length = Math.min(height * 0.67, width * 0.43) * pendulumLength / REFERENCE_PENDULUM_LENGTH;
      const bobX = pivotX + Math.sin(angle) * length;
      const bobY = pivotY + Math.cos(angle) * length;
      const bobRadius = Math.max(17, Math.min(width * 0.027, 24));
      const targetAngle = selectedNodeIndex >= 0 ? SPECTROSCOPE_NODES[selectedNodeIndex] : null;

      this.drawSupport(pivotX, pivotY);
      this.drawNodes(pivotX, pivotY, length, selectedNodeIndex, lightActive);
      if (targetAngle !== null) {
        this.drawTarget(
          pivotX + Math.sin(targetAngle) * length,
          pivotY + Math.cos(targetAngle) * length,
          time,
          running,
          lightActive
        );
      }
      this.drawBobTrail(bobX, bobY, bobRadius, running);
      ctx.save();
      const rodGradient = ctx.createLinearGradient(pivotX, pivotY, bobX, bobY);
      rodGradient.addColorStop(0, "#e0c47e");
      rodGradient.addColorStop(0.35, "#766447");
      rodGradient.addColorStop(0.72, "#d0ad69");
      rodGradient.addColorStop(1, "#59442c");
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(0,0,0,.8)";
      ctx.shadowBlur = 10;
      ctx.strokeStyle = "#312a20";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY + 5);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = rodGradient;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 230, 171, 0.72)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pivotX - 1, pivotY + 4);
      ctx.lineTo(bobX - 1, bobY - 1);
      ctx.stroke();
      ctx.restore();

      this.drawChainLinks(pivotX, pivotY + 8, bobX, bobY - bobRadius * 0.55);
      ctx.save();
      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = "rgba(204, 184, 136, 0.16)";
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY + 10);
      ctx.lineTo(pivotX, height * 0.52);
      ctx.stroke();
      ctx.restore();

      this.drawBob(bobX, bobY, bobRadius);
      this.drawArcs(pivotX, pivotY, length);
    }

    drawAdditionalPendulums(time, pendulums, activePendulumIndex, selectedNodeIndex, lightActive) {
      const { width, height, context: ctx } = this;
      pendulums.forEach((pendulum, index) => {
        const pivotX = width * 0.24;
        const pivotY = Math.max(36, height * 0.13);
        const length = Math.min(height * 0.67, width * 0.43) * pendulum.length / REFERENCE_PENDULUM_LENGTH;
        const bobX = pivotX + Math.sin(pendulum.angle) * length;
        const bobY = pivotY + Math.cos(pendulum.angle) * length;
        const active = activePendulumIndex === index + 1;
        const bobRadius = Math.max(13, Math.min(width * 0.022, 19));

        this.drawSupport(pivotX, pivotY);
        ctx.save();
        ctx.strokeStyle = "#392f23";
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY + 5);
        ctx.lineTo(bobX, bobY);
        ctx.stroke();
        ctx.strokeStyle = "#c5a366";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
        this.drawChainLinks(pivotX, pivotY + 8, bobX, bobY - bobRadius * 0.55);
        this.drawBob(bobX, bobY, bobRadius);
        if (active) {
          const targetAngle = SPECTROSCOPE_NODES[selectedNodeIndex];
          const targetX = pivotX + Math.sin(targetAngle) * length;
          const targetY = pivotY + Math.cos(targetAngle) * length;
          this.drawTarget(targetX, targetY, time, true, lightActive);
        }
        ctx.save();
        ctx.fillStyle = active ? "#f0d99f" : "rgba(224, 206, 164, 0.66)";
        ctx.font = "8px monospace";
        ctx.textAlign = "center";
        ctx.fillText(`P${index + 2}${active ? " · ACTIVE" : ""}`, pivotX, pivotY - 15);
        ctx.restore();
      });
    }

    drawCuckooWeight(config, angle, warning, collided, time, index, count) {
      const { width, height, context: ctx } = this;
      const pivotX = width * config.pivotX;
      const pivotY = height * config.pivotY;
      const length = Math.min(height * config.length, width * 0.34);
      const weightX = pivotX + Math.sin(angle) * length;
      const weightY = pivotY + Math.cos(angle) * length;
      const chainEndY = weightY - 15 * 0.55;
      ctx.save();
      this.drawChainLinks(pivotX, pivotY + 4, weightX, chainEndY);
      ctx.save();
      const chainLength = Math.hypot(weightX - pivotX, chainEndY - pivotY - 4);
      const shimmerRange = Math.max(1, chainLength - 14);
      const shimmerPosition = 7 + ((time * 0.035 + config.phase * 9) % shimmerRange);
      ctx.translate(pivotX, pivotY + 4);
      ctx.rotate(Math.atan2(chainEndY - pivotY - 4, weightX - pivotX));
      ctx.shadowColor = "#ffe4a0";
      ctx.shadowBlur = 9;
      ctx.fillStyle = "#f4d58c";
      ctx.beginPath();
      ctx.ellipse(shimmerPosition, 0, 3.8, 2.2, 0.35, 0, TAU);
      ctx.fill();
      ctx.restore();
      if (warning || collided) {
        ctx.save();
        ctx.strokeStyle = collided ? "#ff7569" : "#edc16e";
        ctx.lineWidth = collided ? 2 : 1.2;
        ctx.globalAlpha = collided ? 0.88 : 0.48 + (Math.sin(time * 0.008 + config.phase) + 1) * 0.18;
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = collided ? 14 : 8;
        ctx.beginPath();
        ctx.arc(weightX, weightY, collided ? 23 : 21, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
      this.drawBob(weightX, weightY, 15);
      ctx.fillStyle = collided ? "#ff7569" : warning ? "#edc16e" : "#dfc27e";
      ctx.font = "7px monospace";
      ctx.textAlign = "center";
      ctx.fillText(count > 1 ? `CUCKOO ${index + 1}` : "CUCKOO", weightX, weightY + 27);
      ctx.restore();
    }

    drawRecoveryShield(time, x, y, radius) {
      const ctx = this.context;
      ctx.save();
      ctx.strokeStyle = "rgba(255, 213, 132, 0.82)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = -time * 0.025;
      ctx.shadowColor = "#f5c66f";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(x, y, radius + 8 + Math.sin(time * 0.01) * 2, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    drawSpectroscope(time, lightIntensity, opticalNodes, selectedOpticalNodeIndex, opticalPath) {
      const { width, height } = this;
      const nodeA = { x: opticalNodes[0].x * width, y: opticalNodes[0].y * height };
      const nodeB = { x: opticalNodes[1].x * width, y: opticalNodes[1].y * height };
      const source = opticalPath.source;
      const target = opticalPath.target;

      if (opticalPath.mode === "pendulum") {
        this.drawWhiteLightEmitter(source.x, source.y, time, lightIntensity);
        return;
      }

      if (lightIntensity > 0) {
        opticalPath.segments.forEach((segment) => this.drawBeamSegment(segment.start, segment.end, lightIntensity, segment.color));
        this.drawLightParticles(opticalPath.segments, time, lightIntensity);
      } else {
        this.drawGuideLine(source, opticalPath.projection);
        if (!opticalPath.incomingAligned) this.drawGuideLine(opticalPath.projection, nodeA);
        if (opticalPath.mode === "prism") {
          this.drawGuideLine(nodeA, target);
        } else {
          this.drawGuideLine(nodeA, nodeB);
          this.drawGuideLine(nodeB, target);
        }
      }

      this.drawWhiteLightEmitter(source.x, source.y, time, lightIntensity);
      this.drawPrism(nodeA.x, nodeA.y, opticalPath.prismDirection, selectedOpticalNodeIndex === 0, lightIntensity > 0 && opticalPath.incomingAligned);
      if (opticalPath.mode === "doublePrism") {
        this.drawPrism(nodeB.x, nodeB.y, opticalPath.secondPrismDirection, selectedOpticalNodeIndex === 1, lightIntensity > 0 && opticalPath.nodeBHit);
      } else if (opticalPath.mode === "twin") {
        this.drawOpticalNode(nodeB.x, nodeB.y, "B", selectedOpticalNodeIndex === 1, lightIntensity > 0 && opticalPath.nodeBHit);
      }
      this.drawAlignmentReadout(opticalPath.incomingAligned, opticalPath.outputAligned, opticalPath.mode);
    }

    drawBeamSegment(start, end, intensity, color) {
      const ctx = this.context;
      const distance = Math.hypot(end.x - start.x, end.y - start.y);
      if (distance < 1 || intensity <= 0) return;
      const haloColor = color === "#ffffff" ? "#b9e2ff" : color;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.strokeStyle = this.colorWithAlpha(haloColor, 0.22 * intensity);
      ctx.lineWidth = 13;
      ctx.shadowColor = this.colorWithAlpha(haloColor, 0.9 * intensity);
      ctx.shadowBlur = 24 * intensity;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.strokeStyle = this.colorWithAlpha(color, 0.78 * intensity);
      ctx.lineWidth = 4;
      ctx.shadowBlur = 11 * intensity;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.strokeStyle = this.colorWithAlpha(color, intensity);
      ctx.lineWidth = 1.6;
      ctx.shadowColor = color;
      ctx.shadowBlur = 5 * intensity;
      ctx.stroke();
      ctx.restore();
    }

    colorWithAlpha(color, alpha) {
      const value = Number.parseInt(color.slice(1), 16);
      const red = (value >> 16) & 255;
      const green = (value >> 8) & 255;
      const blue = value & 255;
      return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
    }

    drawPrism(x, y, angle, selected, illuminated) {
      const ctx = this.context;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.shadowColor = illuminated || selected ? "rgba(204, 239, 255, 0.95)" : "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = illuminated ? 20 : selected ? 12 : 5;
      ctx.fillStyle = illuminated ? "rgba(196, 230, 246, 0.48)" : "rgba(107, 157, 177, 0.24)";
      ctx.strokeStyle = illuminated ? "#f5fbff" : selected ? "#dbd8bb" : "#8f9c91";
      ctx.lineWidth = selected ? 2 : 1.5;
      ctx.beginPath();
      ctx.moveTo(12, 0);
      ctx.lineTo(-8, -9);
      ctx.lineTo(-8, 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      SPECTRUM.forEach((band, index) => {
        ctx.strokeStyle = band.color;
        ctx.globalAlpha = illuminated ? 0.85 : 0.58;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        const stripeY = -5 + index * 1.6;
        ctx.moveTo(-4, stripeY);
        ctx.lineTo(5, stripeY * 0.55);
        ctx.stroke();
      });
      ctx.restore();
      ctx.save();
      ctx.fillStyle = "#f0e2bd";
      ctx.font = "bold 9px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("A", x, y - 21);
      ctx.restore();
    }

    drawWhiteLightEmitter(x, y, time, intensity) {
      const ctx = this.context;
      const pulse = intensity > 0 ? 0.75 + Math.sin(time * 0.035) * 0.12 : 0.22;
      const radius = 11 + intensity * 8;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, `rgba(255, 255, 255, ${0.9 * pulse})`);
      glow.addColorStop(0.24, `rgba(209, 235, 255, ${0.45 * pulse})`);
      glow.addColorStop(1, "rgba(159, 211, 255, 0)");
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 255, 255, ${0.72 + intensity * 0.28})`;
      ctx.beginPath();
      ctx.arc(x, y, 2.4 + intensity * 1.5, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    drawLightParticles(segments, time, intensity) {
      const ctx = this.context;
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      segments.forEach((segment, segmentIndex) => {
        const dx = segment.end.x - segment.start.x;
        const dy = segment.end.y - segment.start.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 1) return;
        const count = Math.max(2, Math.min(6, Math.ceil(distance / 50)));
        for (let index = 0; index < count; index += 1) {
          const progress = (time * 0.00048 + index / count + segmentIndex * 0.19) % 1;
          const drift = Math.sin(time * 0.008 + index * 2.1) * 1.5;
          const x = segment.start.x + dx * progress - (dy / distance) * drift;
          const y = segment.start.y + dy * progress + (dx / distance) * drift;
          ctx.fillStyle = this.colorWithAlpha(segment.color, 0.94 * intensity);
          ctx.shadowColor = segment.color;
          ctx.shadowBlur = 8 * intensity;
          ctx.beginPath();
          ctx.arc(x, y, 1 + intensity * 1.2, 0, TAU);
          ctx.fill();
        }
      });
      ctx.restore();
    }

    drawGuideLine(start, end) {
      const ctx = this.context;
      ctx.save();
      ctx.strokeStyle = "rgba(230, 194, 123, 0.42)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 5]);
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();
      ctx.restore();
    }

    drawOpticalNode(x, y, label, selected, illuminated) {
      const ctx = this.context;
      ctx.save();
      ctx.shadowColor = illuminated || selected ? "rgba(255, 211, 117, 0.9)" : "rgba(0, 0, 0, 0.6)";
      ctx.shadowBlur = illuminated ? 18 : selected ? 11 : 4;
      ctx.fillStyle = "#18232a";
      ctx.strokeStyle = illuminated ? "#ffe5a0" : selected ? "#dfc17d" : "#9c8456";
      ctx.lineWidth = selected ? 2 : 1.5;
      ctx.beginPath();
      ctx.arc(x, y, selected ? 13 : 11, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      const lens = ctx.createRadialGradient(x - 2, y - 3, 1, x, y, 7);
      lens.addColorStop(0, illuminated ? "#fff6cf" : "#d9c18a");
      lens.addColorStop(0.45, "#9d8451");
      lens.addColorStop(1, "#30363a");
      ctx.fillStyle = lens;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 235, 177, 0.82)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, 8.5, -0.8, 2.3);
      ctx.stroke();
      ctx.fillStyle = "#e9d39b";
      ctx.font = "bold 9px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, x, y - 20);
      ctx.restore();
    }

    drawAlignmentReadout(incomingAligned, outputAligned, opticalMode) {
      const ctx = this.context;
      const rows = [
        { label: opticalMode === "doublePrism" ? "P1 · WHITE INPUT" : "A · INCOMING", aligned: incomingAligned },
        { label: opticalMode === "doublePrism" ? "P2 · OUTPUT PATH" : "B · TO LOCK", aligned: outputAligned }
      ];
      ctx.save();
      ctx.font = "8px monospace";
      ctx.textBaseline = "middle";
      rows.forEach((row, index) => {
        const x = 14;
        const y = 16 + index * 17;
        ctx.fillStyle = "rgba(7, 15, 20, 0.72)";
        ctx.fillRect(x, y, 111, 13);
        ctx.fillStyle = row.aligned ? "#e8d294" : "#8a918a";
        ctx.fillText(row.label, x + 5, y + 6.5);
        ctx.textAlign = "right";
        ctx.fillStyle = row.aligned ? "#f5d686" : "#b2765f";
        ctx.fillText(row.aligned ? "●" : "○", x + 105, y + 6.5);
        ctx.textAlign = "left";
      });
      ctx.restore();
    }

    drawBobTrail(x, y, radius, running) {
      if (running) {
        this.bobTrail.push({ x, y });
        if (this.bobTrail.length > 12) this.bobTrail.shift();
      }
      if (this.bobTrail.length < 2) return;

      const ctx = this.context;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(this.bobTrail[0].x, this.bobTrail[0].y);
      for (const point of this.bobTrail.slice(1)) ctx.lineTo(point.x, point.y);
      ctx.strokeStyle = "rgba(237, 191, 102, 0.18)";
      ctx.lineWidth = radius * 0.72;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "rgba(239, 184, 83, 0.42)";
      ctx.shadowBlur = 12;
      ctx.stroke();
      for (let index = 0; index < this.bobTrail.length - 1; index += 1) {
        const point = this.bobTrail[index];
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius * (0.14 + index / this.bobTrail.length * 0.18), 0, TAU);
        ctx.fillStyle = `rgba(255, 205, 112, ${0.025 + index / this.bobTrail.length * 0.11})`;
        ctx.fill();
      }
      ctx.restore();
    }

    drawChainLinks(startX, startY, endX, endY) {
      const ctx = this.context;
      const dx = endX - startX;
      const dy = endY - startY;
      const length = Math.hypot(dx, dy);
      const rotation = Math.atan2(dy, dx);
      ctx.save();
      ctx.translate(startX, startY);
      ctx.rotate(rotation);
      ctx.strokeStyle = "rgba(227, 197, 137, 0.9)";
      ctx.lineWidth = 1;
      for (let distance = 10; distance < length; distance += 9) {
        ctx.beginPath();
        ctx.ellipse(distance, 0, 3.2, 1.8, distance % 18 === 0 ? 0.35 : -0.35, 0, TAU);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawNodes(pivotX, pivotY, length, selectedNodeIndex, lightActive) {
      const ctx = this.context;
      ctx.save();
      for (let index = 0; index < SPECTROSCOPE_NODES.length; index += 1) {
        const angle = SPECTROSCOPE_NODES[index];
        const x = pivotX + Math.sin(angle) * length;
        const y = pivotY + Math.cos(angle) * length;
        const selected = index === selectedNodeIndex;
        ctx.beginPath();
        ctx.arc(x, y, selected ? 7 : 5, 0, TAU);
        ctx.fillStyle = selected && lightActive ? "#fff0bc" : selected ? "#e5c27c" : "#6e644e";
        ctx.strokeStyle = selected ? "rgba(246, 218, 154, 0.9)" : "rgba(213, 182, 123, 0.55)";
        ctx.lineWidth = 1.5;
        if (selected) {
          ctx.shadowColor = "rgba(239, 195, 106, 0.85)";
          ctx.shadowBlur = lightActive ? 22 : 10;
        }
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      ctx.restore();
    }

    drawSupport(x, y) {
      const ctx = this.context;
      ctx.save();
      const mount = ctx.createLinearGradient(x, y - 16, x, y + 8);
      mount.addColorStop(0, "#d0ad69");
      mount.addColorStop(0.45, "#756044");
      mount.addColorStop(1, "#30271d");
      ctx.fillStyle = mount;
      ctx.strokeStyle = "#c8aa70";
      ctx.lineWidth = 1;
      ctx.fillRect(x - 59, y - 10, 118, 10);
      ctx.strokeRect(x - 59, y - 10, 118, 10);
      ctx.fillRect(x - 8, y - 16, 16, 17);
      ctx.strokeRect(x - 8, y - 16, 16, 17);
      for (const boltX of [x - 48, x + 48]) {
        ctx.fillStyle = "#d5b875";
        ctx.beginPath();
        ctx.arc(boltX, y - 5, 2.2, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#51412c";
        ctx.beginPath();
        ctx.arc(boltX, y - 5, 0.8, 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = "#bba06a";
      ctx.beginPath();
      ctx.arc(x, y + 5, 7, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "#e7d19a";
      ctx.stroke();
      ctx.fillStyle = "#28313a";
      ctx.beginPath();
      ctx.arc(x, y + 5, 2.5, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    drawTarget(x, y, time, running, lightActive) {
      const ctx = this.context;
      const pulse = 0.5 + (Math.sin(time * 0.0026) + 1) * 0.14;
      ctx.save();
      ctx.strokeStyle = `rgba(232, 199, 123, ${pulse})`;
      ctx.shadowColor = "rgba(225, 190, 112, 0.68)";
      ctx.shadowBlur = lightActive ? 30 : 12 + Math.sin(time * 0.0026) * 4;
      ctx.beginPath();
      ctx.arc(x, y, lightActive ? 31 : 25, 0, TAU);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(x, y, lightActive ? 5 : 3, 0, TAU);
      ctx.fillStyle = lightActive ? "#fff0bc" : running ? "#f0d99f" : "#ddc27e";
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
      ctx.strokeStyle = "rgba(255, 225, 160, .55)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(x, y + radius * 0.08, radius * 0.75, radius * 0.29, 0, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = "rgba(76, 52, 29, .72)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(x, y + radius * 0.11, radius * 0.61, radius * 0.21, 0, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = "rgba(255, 241, 199, .72)";
      ctx.beginPath();
      ctx.ellipse(x - radius * 0.33, y - radius * 0.39, radius * 0.19, radius * 0.1, -0.55, 0, TAU);
      ctx.fill();
      for (const angle of [-0.75, 0.75, 2.4, 3.9]) {
        ctx.fillStyle = "rgba(255, 226, 164, .8)";
        ctx.beginPath();
        ctx.arc(x + Math.cos(angle) * radius * 0.55, y + Math.sin(angle) * radius * 0.55, 1.2, 0, TAU);
        ctx.fill();
      }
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
      ctx.arc(x, y, length, Math.PI / 2 - MAX_PENDULUM_ANGLE, Math.PI / 2 + MAX_PENDULUM_ANGLE);
      ctx.stroke();
      ctx.restore();
    }
  }

  class PendulumGame {
    constructor(renderer, sound) {
      this.renderer = renderer;
      this.sound = sound;
      this.spectrumPuzzle = new AbsorptionSpectrumPuzzle(sound);
      this.currentLevel = LEVELS.apprentice;
      this.lessonCompleted = false;
      this.levelFailed = false;
      this.nextLevel = null;
      this.health = LEVELS.apprentice.failureRules.maxHealth;
      this.lastHealthDamage = -Infinity;
      this.activePendulumIndex = 0;
      this.additionalPendulums = [];
      this.requiredNotes = LEVELS.apprentice.lesson.requiredNotes;
      this.running = false;
      this.elapsed = 0;
      this.lastClockTickSecond = 0;
      this.thermalElapsed = 0;
      this.thermalConfiguration = LEVELS.apprentice.thermal;
      this.currentTemperature = this.thermalConfiguration.referenceTemperature;
      this.angle = 0;
      this.swingAngle = MAX_SWING;
      this.angularVelocity = 0;
      this.gravity = LEVELS.apprentice.gravity;
      this.pendulumLength = LEVELS.apprentice.pendulumLength;
      this.angularDamping = LEVELS.apprentice.damping;
      this.escapementImpulse = 0.02;
      this.controlTorque = 2.4;
      this.controlInput = 0;
      this.swingCount = 0;
      this.selectedNodeIndex = 1;
      this.opticalNodes = this.createDefaultOpticalNodes();
      this.selectedOpticalNodeIndex = 0;
      this.prismRotation = 0;
      this.secondPrismRotation = 0;
      this.cuckooWeightAngles = [];
      this.obstacleEnergy = 100;
      this.collisionRecoveryUntil = 0;
      this.cuckooProximity = { collisionIndices: [], warningIndices: [] };
      elements.selectedNode.textContent = "02";
      elements.activeOpticalNode.textContent = "A";
      elements.prismAngle.textContent = "0°";
      elements.rotation.textContent = `${Math.round(this.angle * 180 / Math.PI)}°`;
      elements.velocity.textContent = `${Math.round(this.angularVelocity * 180 / Math.PI)}°/s`;
      elements.length.textContent = `${this.pendulumLength.toFixed(1)}m`;
      elements.incomingAlignment.textContent = "—";
      elements.redirectedAlignment.textContent = "—";
      this.pressedKeys = new Set();
      this.paused = false;
      this.lightUntil = 0;
      this.lightStartedAt = 0;
      this.captureWindow = LEVELS.apprentice.captureWindow;
      this.notes = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.failedCaptures = 0;
      this.wrongSpectralMatches = 0;
      this.obstacleCollisions = 0;
      this.spectralLinesAligned = 0;
      this.notificationsEnabled = true;
      this.hudObjectiveSignature = "";
      this.lastCapture = -Infinity;
      this.feedbackTimer = 0;
      this.lastFrame = 0;
      this.updateThermalMonitor();
      this.animate = this.animate.bind(this);
      this.animate(0);
    }

    createDefaultOpticalNodes() {
      const bounds = this.renderer.canvas.getBoundingClientRect();
      const width = bounds.width || this.renderer.width;
      const height = bounds.height || this.renderer.height;
      if (!width || !height) return [{ x: 0.68, y: 0.76 }, { x: 0.59, y: 0.76 }];
      const pivotX = width / 2;
      const pivotY = Math.max(36, height * 0.09);
      const length = Math.min(height * 0.67, width * 0.43) * this.pendulumLength / REFERENCE_PENDULUM_LENGTH;
      const targetX = pivotX;
      const targetY = pivotY + length;
      const isTwinMode = this.currentLevel.opticalMode === "twin";
      const preferredOffset = isTwinMode ? Math.max(length * 0.45, height * 0.19, 60) : length * 0.45;
      const offsetLimit = isTwinMode ? height * 0.25 : height * 0.18;
      const sourceOffset = Math.min(preferredOffset, offsetLimit, height * 0.92 - targetY);
      const nodeAY = Math.min(height * 0.92, targetY + Math.max(30, sourceOffset));
      const nodeBX = targetX;
      const nodeBY = targetY + (nodeAY - targetY) * (isTwinMode ? 0.35 : 0.5);
      return [
        { x: targetX / width, y: nodeAY / height },
        { x: nodeBX / width, y: nodeBY / height }
      ];
    }

    getThermallyAdjustedOpticalNodes() {
      const { width, height } = this.renderer;
      if (!width || !height) return this.opticalNodes.map((node) => ({ ...node }));
      const thermal = this.thermalConfiguration;
      const temperatureDelta = this.currentTemperature - thermal.referenceTemperature;
      const { prismMount, relayMount, frameShear } = thermal.expansion;
      const datumX = width / 2;
      const datumY = height / 2;

      return this.opticalNodes.map((node, index) => {
        const baseX = node.x * width;
        const baseY = node.y * height;
        const relativeY = baseY - datumY;
        const expansion = 1 + (index === 0 ? prismMount : relayMount) * temperatureDelta;

        return {
          x: (datumX + (baseX - datumX) * expansion + relativeY * frameShear * temperatureDelta) / width,
          y: (datumY + relativeY * expansion) / height
        };
      });
    }

    setOpticalNodePosition(index, x, y) {
      const { width, height } = this.renderer;
      if (!width || !height) return;
      const thermal = this.thermalConfiguration;
      const temperatureDelta = this.currentTemperature - thermal.referenceTemperature;
      const { prismMount, relayMount, frameShear } = thermal.expansion;
      const datumX = width / 2;
      const datumY = height / 2;
      const expansion = 1 + (index === 0 ? prismMount : relayMount) * temperatureDelta;
      const baseY = datumY + (y * height - datumY) / expansion;
      const baseX = datumX + (x * width - datumX - (baseY - datumY) * frameShear * temperatureDelta) / expansion;
      const node = this.opticalNodes[index];

      node.x = Math.max(0.04, Math.min(0.96, baseX / width));
      node.y = Math.max(0.08, Math.min(0.92, baseY / height));
    }

    getThermallyAdjustedPrismRotation() {
      const temperatureDelta = this.currentTemperature - this.thermalConfiguration.referenceTemperature;
      return this.prismRotation + temperatureDelta * this.thermalConfiguration.expansion.prismAngle;
    }

    getThermallyAdjustedSecondPrismRotation() {
      const temperatureDelta = this.currentTemperature - this.thermalConfiguration.referenceTemperature;
      return this.secondPrismRotation + temperatureDelta * this.thermalConfiguration.expansion.prismAngle;
    }

    updateThermalMonitor() {
      const thermal = this.thermalConfiguration;
      const cycleAngle = (this.thermalElapsed / thermal.period) * TAU;
      const temperature = thermal.baseline + thermal.amplitude * Math.sin(cycleAngle);
      this.currentTemperature = temperature;
      const changeRate = thermal.amplitude * (TAU / thermal.period) * Math.cos(cycleAngle);
      const phase = changeRate >= 0 ? "EXPANSION" : "CONTRACTION";
      if ((this.running || this.paused) && this.thermalObservedPhases && !this.thermalObservedPhases.has(phase)) {
        this.thermalObservedPhases.add(phase);
        if (this.currentLevel.lesson && this.currentLevel.lesson.requiredThermalPhases) {
          this.updateLessonProgress();
          this.checkLessonCompletion();
        }
      }
      let condition = "normal";
      let warning = "NOMINAL · MECHANISM STABLE";

      if (temperature <= thermal.criticalLow) {
        condition = "critical-cold";
        warning = "CRITICAL COLD · THERMAL STRAIN";
      } else if (temperature >= thermal.criticalHigh) {
        condition = "critical-hot";
        warning = "CRITICAL HEAT · THERMAL STRAIN";
      } else if (temperature <= thermal.warningLow) {
        condition = "cold-warning";
        warning = "LOW TEMPERATURE · COMPONENTS CONTRACTED";
      } else if (temperature >= thermal.warningHigh) {
        condition = "warm-warning";
        warning = "HIGH TEMPERATURE · COMPONENTS EXPANDED";
      }

      const normalizedStrain = Math.abs(temperature - thermal.baseline) / thermal.amplitude;
      const normalizedRate = Math.abs(changeRate) / (thermal.amplitude * TAU / thermal.period);
      const stability = Math.round(Math.max(0, Math.min(100, 100 - normalizedStrain * 34 - normalizedRate * 18)));
      const gaugeProgress = Math.max(0, Math.min(1, (temperature - 20) / 80));

      elements.thermalMonitor.dataset.condition = condition;
      elements.temperatureGauge.style.setProperty("--gauge-angle", `${gaugeProgress * 270}deg`);
      elements.temperatureGauge.setAttribute("aria-label", `Engine temperature ${temperature.toFixed(1)} degrees Celsius`);
      elements.temperatureValue.textContent = temperature.toFixed(1);
      elements.temperatureRate.textContent = `${changeRate >= 0 ? "+" : ""}${changeRate.toFixed(1)}`;
      elements.thermalPhase.textContent = phase;
      if (elements.thermalWarningText.textContent !== warning) {
        elements.thermalWarningText.textContent = warning;
      }
      const profile = `CYCLE · ${thermal.period} SECONDS`;
      if (elements.thermalProfile.textContent !== profile) {
        elements.thermalProfile.textContent = profile;
      }
      elements.mechanicalStability.textContent = `${stability}%`;
      elements.stabilityFill.style.width = `${stability}%`;
      elements.stabilityFill.parentElement.setAttribute("aria-valuenow", String(stability));
      setTextIfChanged(elements.hudTemperature, temperature.toFixed(1));
      setTextIfChanged(elements.hudTemperaturePhase, `${phase} · ${warning.split(" · ")[0]}`);
      elements.hudTemperatureCard.dataset.condition = condition;
      this.updateCampaignHud();
    }

    updateCampaignHud() {
      const level = this.currentLevel;
      const lesson = level.lesson;
      const target = ELEMENTS[level.lock.target];
      const activeLock = this.spectrumPuzzle.activeLock;
      const lockOpened = Boolean(activeLock
        && activeLock.state === "unlocked"
        && this.spectrumPuzzle.openLocks.has(level.index));
      const requiredThermalPhases = lesson ? lesson.requiredThermalPhases || [] : [];
      const objectives = [
        {
          label: `Capture resonant notes · ${this.notes}/${this.requiredNotes}`,
          complete: this.notes >= this.requiredNotes
        },
        {
          label: `Identify ${target.name} · ${this.spectralLinesAligned}/${target.wavelengths.length} lines`,
          complete: lockOpened
        },
        ...requiredThermalPhases.map((phase) => ({
          label: `Observe ${phase.toLowerCase()}`,
          complete: Boolean(this.thermalObservedPhases && this.thermalObservedPhases.has(phase))
        }))
      ];
      const completedObjectives = objectives.filter((objective) => objective.complete).length;
      const remainingObjectives = objectives.length - completedObjectives;
      const rules = level.failureRules;
      const energyResource = rules.resource === "energy";
      const resourcePercent = energyResource
        ? Math.round(this.obstacleEnergy)
        : Math.round(Math.max(0, Math.min(100, this.health / rules.maxHealth * 100)));
      const resourceCondition = resourcePercent === 0 ? "depleted"
        : resourcePercent <= 25 ? "critical"
          : resourcePercent <= 50 ? "warning" : "steady";
      const chapterEntry = CHAPTERS.find((entry) => level.index >= entry.firstLevel && level.index <= entry.lastLevel);
      const chapter = lesson ? lesson.chapter : `CHAPTER ${chapterEntry.number} · ${chapterEntry.title}`;
      const lockState = lockOpened ? "OPEN" : activeLock && activeLock.state === "active" ? "ACTIVE" : "SEALED";

      setTextIfChanged(elements.hudLevel, `LEVEL ${String(level.index).padStart(2, "0")} · ${level.name}`);
      setTextIfChanged(elements.hudChapter, chapter);
      elements.hudResourceCard.dataset.resource = rules.resource;
      elements.hudResourceCard.dataset.condition = resourceCondition;
      setTextIfChanged(elements.hudResourceLabel, energyResource ? "MECHANISM ENERGY" : "MECHANISM HEALTH");
      setTextIfChanged(elements.hudResourceValue, `${resourcePercent}%`);
      elements.hudResourceMeter.setAttribute("aria-label", energyResource ? "Mechanism energy" : "Mechanism health");
      elements.hudResourceMeter.setAttribute("aria-valuenow", String(resourcePercent));
      const resourceScale = `scaleX(${resourcePercent / 100})`;
      if (elements.hudResourceFill.style.transform !== resourceScale) {
        elements.hudResourceFill.style.transform = resourceScale;
      }
      setTextIfChanged(
        elements.hudResourceDetail,
        energyResource ? "CONTACT DRAINS · CLEAR PATH TO RECOVER" : "FAILED CAPTURES AND MATCHES DRAIN HEALTH"
      );
      setTextIfChanged(elements.hudPuzzleValue, `${completedObjectives} / ${objectives.length}`);
      elements.hudPuzzleMeter.setAttribute("aria-valuemax", String(objectives.length));
      elements.hudPuzzleMeter.setAttribute("aria-valuenow", String(completedObjectives));
      const puzzleScale = `scaleX(${completedObjectives / objectives.length})`;
      if (elements.hudPuzzleFill.style.transform !== puzzleScale) {
        elements.hudPuzzleFill.style.transform = puzzleScale;
      }
      setTextIfChanged(elements.hudPuzzleDetail,
        `NOTES ${this.notes}/${this.requiredNotes} · LINES ${this.spectralLinesAligned}/${target.wavelengths.length} · LOCK ${lockState}`);
      setTextIfChanged(elements.hudElementSymbol, target.symbol);
      setTextIfChanged(elements.hudElementName, target.name);
      setTextIfChanged(elements.hudElementState, `${target.wavelengths.length} LINES · ${lockState}`);
      setTextIfChanged(elements.hudObjectiveCount, remainingObjectives
        ? `${remainingObjectives} ${remainingObjectives === 1 ? "OBJECTIVE" : "OBJECTIVES"} LEFT`
        : "ALL OBJECTIVES COMPLETE");

      const signature = objectives.map((objective) => `${objective.label}:${objective.complete}`).join("|");
      if (signature !== this.hudObjectiveSignature) {
        const fragment = document.createDocumentFragment();
        objectives.forEach((objective) => {
          const item = document.createElement("li");
          item.classList.toggle("is-complete", objective.complete);
          const mark = document.createElement("span");
          mark.setAttribute("aria-hidden", "true");
          mark.textContent = objective.complete ? "✓" : "◇";
          const label = document.createElement("span");
          label.textContent = objective.label;
          item.append(mark, label);
          fragment.append(item);
        });
        elements.hudObjectives.replaceChildren(fragment);
        this.hudObjectiveSignature = signature;
      }
    }

    start(level) {
      this.currentLevel = level;
      this.running = true;
      this.paused = false;
      this.lessonCompleted = false;
      this.levelFailed = false;
      this.nextLevel = null;
      this.activePendulumIndex = 0;
      this.additionalPendulums = [];
      this.thermalObservedPhases = new Set();
      this.requiredNotes = level.lesson ? level.lesson.requiredNotes : NOTES.length;
      const opticalMode = level.opticalMode || "twin";
      const lesson = level.lesson;
      const gameScreen = document.querySelector("#game-screen");
      gameScreen.dataset.opticalMode = opticalMode;
      const canvasInstructions = opticalMode === "pendulum"
        ? "Use A and D to guide the pendulum. Click a resonance lock and press Space as the pendulum passes it to catch a note."
        : opticalMode === "prism"
          ? "Align optical node A with the pendulum beam, use Q and E to steer a colour into the selected lock, and press Space to emit white light."
          : opticalMode === "doublePrism"
            ? "Align prisms A and B, select either prism, use Q and E to rotate it, and route a twice-dispersed colour to the lock."
          : "Align optical nodes A and B, use Q and E to steer a colour through both nodes into the selected lock, and press Space to emit white light.";
      canvas.setAttribute("aria-label", `${lesson ? `${lesson.title}. ` : ""}${canvasInstructions}`);
      elements.lessonBrief.hidden = !lesson;
      elements.chapterTitle.textContent = lesson ? lesson.chapter : "THE SPECTRAL ARCHIVE";
      elements.gameLevelTitle.textContent = lesson ? lesson.title : "The clockmaker's attic";
      elements.lessonObjective.textContent = lesson ? lesson.objective : level.lock.objective;
      elements.lessonTutorial.textContent = lesson ? lesson.tutorial : "Route the white beam through both optical nodes, resolve the elemental lock, and capture three resonant notes.";
      elements.lessonTargetPattern.textContent = lesson ? lesson.targetPattern : `${level.lock.target.toUpperCase()} · ${level.lock.objective}`;
      elements.lessonCompletionCondition.textContent = lesson ? lesson.completionCondition : "Open the elemental lock and capture all three resonant notes.";
      elements.hint.textContent = lesson ? lesson.stageHint : "THERMAL DRIFT SHIFTS OPTICS · CALIBRATE A/B & PRISM · PRESS SPACE";
      elements.spaceActionLabel.textContent = opticalMode === "pendulum" ? "CATCH RESONANCE"
        : opticalMode === "prism" ? "EMIT WHITE LIGHT" : "EMIT WHITE BEAM";
      elements.outputAlignmentLabel.textContent = opticalMode === "prism" ? "TARGET"
        : opticalMode === "doublePrism" ? "P2" : "OUT";
      elements.nodeDragTip.textContent = opticalMode === "prism" ? "DRAG NODE A · CLICK LOCK TO SELECT"
        : opticalMode === "doublePrism" ? "DRAG PRISMS A/B · Q/E ROTATES SELECTED" : "DRAG A/B · CLICK LOCK TO SELECT";
      document.querySelector("#prism-angle-label").textContent = opticalMode === "doublePrism" ? "PRISMS" : "PRISM";
      elements.requiredNoteCopy.textContent = `${this.requiredNotes} resonant ${this.requiredNotes === 1 ? "note" : "notes"}`;
      elements.streakMaximum.textContent = String(this.requiredNotes).padStart(2, "0");
      elements.noteSlots.forEach((slot, index) => {
        slot.hidden = index >= this.requiredNotes;
        slot.classList.remove("is-lit");
      });
      this.elapsed = 0;
      this.lastClockTickSecond = 0;
      this.thermalElapsed = 0;
      this.thermalConfiguration = level.thermal;
      this.health = level.failureRules.resource === "health" ? level.failureRules.maxHealth : 0;
      this.lastHealthDamage = -Infinity;
      elements.healthMonitor.hidden = level.failureRules.resource !== "health";
      if (!elements.healthMonitor.hidden) this.updateHealthMonitor();
      this.swingAngle = level.pendulums ? level.pendulums[0].initialAngle : MAX_SWING;
      this.pendulumLength = level.pendulumLength;
      this.angularVelocity = 0;
      this.angle = this.swingAngle;
      this.additionalPendulums = (level.pendulums || []).slice(1).map((pendulum) => ({
        angle: pendulum.initialAngle,
        angularVelocity: 0,
        length: level.pendulumLength * pendulum.lengthScale,
        swingCount: 0
      }));
      this.cuckooWeightAngles = [];
      this.obstacleEnergy = 100;
      this.collisionRecoveryUntil = 0;
      this.cuckooProximity = { collisionIndices: [], warningIndices: [] };
      elements.obstacleMonitor.hidden = !(level.cuckooWeights && level.cuckooWeights.length);
      elements.obstacleMonitor.dataset.condition = "clear";
      elements.obstacleProfile.textContent = level.cuckooWeights
        ? `${level.cuckooWeights.length} MOVING ${level.cuckooWeights.length === 1 ? "WEIGHT" : "WEIGHTS"} · INDEPENDENT SWINGS`
        : "— MOVING WEIGHTS";
      elements.obstacleEnergyTrack.setAttribute("aria-valuenow", "100");
      elements.obstacleEnergyFill.style.width = "100%";
      elements.obstacleEnergyValue.textContent = "100%";
      elements.obstacleWarningText.textContent = level.cuckooWeights
        ? "CLEAR · WATCH THE SWINGING WEIGHTS" : "CLEAR · NO MOVING WEIGHTS";
      elements.obstacleGuidance.textContent = "Contact drains energy. Recover behind the temporary shield.";
      this.swingCount = 1;
      this.lightUntil = 0;
      this.lightStartedAt = 0;
      this.controlInput = 0;
      this.prismRotation = 0;
      this.secondPrismRotation = 0;
      this.selectedNodeIndex = 1;
      this.opticalNodes = this.createDefaultOpticalNodes();
      this.selectedOpticalNodeIndex = 0;
      elements.selectedNode.textContent = "02";
      elements.activeOpticalNode.textContent = "A";
      elements.rotation.textContent = `${Math.round(this.angle * 180 / Math.PI)}°`;
      elements.velocity.textContent = "0°/s";
      elements.length.textContent = `${level.pendulumLength.toFixed(1)}m`;
      elements.prismAngle.textContent = "0°";
      this.pressedKeys.clear();
      this.renderer.bobTrail.length = 0;
      elements.pauseOverlay.classList.add("is-hidden");
      elements.pauseOverlay.setAttribute("aria-hidden", "true");
      this.gravity = level.gravity;
      this.angularDamping = level.damping;
      this.captureWindow = level.captureWindow;
      this.spectrumPuzzle.start(level);
      this.notes = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.failedCaptures = 0;
      this.wrongSpectralMatches = 0;
      this.obstacleCollisions = 0;
      this.spectralLinesAligned = 0;
      this.lastCapture = -Infinity;
      this.updateThermalMonitor();
      this.updateLessonProgress();
      elements.noteProgress.setAttribute("aria-label", `Zero of ${this.requiredNotes} notes found`);
      this.updateScore();
      elements.swing.textContent = "01";
      elements.overlay.classList.add("is-hidden");
      elements.hint.classList.add("is-visible");
      elements.statusPanel.classList.add("is-active");
      this.setStatus("ENGINE IN MOTION");
      this.showFeedback("THE ENGINE IS AWAKE");
    }

    updateControls(delta) {
      const pendulumDirection = Number(this.pressedKeys.has("d")) - Number(this.pressedKeys.has("a"));
      this.controlInput += (pendulumDirection - this.controlInput) * Math.min(1, delta * 8);
      const opticalMode = this.currentLevel.opticalMode || "twin";
      const horizontal = opticalMode === "pendulum" ? 0
        : Number(this.pressedKeys.has("arrowright")) - Number(this.pressedKeys.has("arrowleft"));
      const vertical = opticalMode === "pendulum" ? 0
        : Number(this.pressedKeys.has("s")) - Number(this.pressedKeys.has("w"));
      const prismDirection = opticalMode === "pendulum" ? 0
        : Number(this.pressedKeys.has("e")) - Number(this.pressedKeys.has("q"));
      if (pendulumDirection || horizontal || vertical || prismDirection) {
        this.sound.playEffect("gear", prismDirection || pendulumDirection || horizontal || vertical);
      }
      if (opticalMode === "doublePrism" && this.selectedOpticalNodeIndex === 1) {
        this.secondPrismRotation = Math.max(-0.65, Math.min(0.65, this.secondPrismRotation + prismDirection * delta * 0.8));
      } else {
        this.prismRotation = Math.max(-0.65, Math.min(0.65, this.prismRotation + prismDirection * delta * 0.8));
      }
      const nodeIndex = opticalMode === "prism" ? 0 : this.selectedOpticalNodeIndex;
      const node = this.opticalNodes[nodeIndex];
      node.x = Math.max(0.04, Math.min(0.96, node.x + horizontal * delta * 0.42));
      node.y = Math.max(0.08, Math.min(0.92, node.y + vertical * delta * 0.42));
    }

    get targetAngle() {
      return SPECTROSCOPE_NODES[this.selectedNodeIndex];
    }

    get activePendulumAngle() {
      return this.activePendulumIndex === 0 ? this.angle : this.additionalPendulums[this.activePendulumIndex - 1].angle;
    }

    get activePendulumLength() {
      return this.activePendulumIndex === 0
        ? this.pendulumLength
        : this.additionalPendulums[this.activePendulumIndex - 1].length;
    }

    traceOpticalPath() {
      const { width, height } = this.renderer;
      const opticalMode = this.currentLevel.opticalMode || "twin";
      const pivotX = this.activePendulumIndex === 0 ? width / 2 : width * 0.24;
      const pivotY = this.activePendulumIndex === 0 ? Math.max(36, height * 0.09) : Math.max(36, height * 0.13);
      const activeAngle = this.activePendulumAngle;
      const activeLength = this.activePendulumLength;
      const length = Math.min(height * 0.67, width * 0.43) * activeLength / REFERENCE_PENDULUM_LENGTH;
      const source = {
        x: pivotX + Math.sin(activeAngle) * length,
        y: pivotY + Math.cos(activeAngle) * length
      };
      const direction = activeAngle + Math.PI / 2;
      const beamDirection = { x: Math.cos(direction), y: Math.sin(direction) };
      const opticalNodes = this.getThermallyAdjustedOpticalNodes();
      const prismRotation = this.getThermallyAdjustedPrismRotation();
      const secondPrismRotation = this.getThermallyAdjustedSecondPrismRotation();
      const nodeA = { x: opticalNodes[0].x * width, y: opticalNodes[0].y * height };
      const nodeB = { x: opticalNodes[1].x * width, y: opticalNodes[1].y * height };
      const target = {
        x: pivotX + Math.sin(this.targetAngle) * length,
        y: pivotY + Math.cos(this.targetAngle) * length
      };
      if (opticalMode === "pendulum") {
        return {
          source,
          projection: source,
          opticalNodes,
          nodeA,
          nodeB,
          target,
          prismDirection: 0,
          secondPrismDirection: 0,
          effectivePrismRotation: prismRotation,
          effectiveSecondPrismRotation: secondPrismRotation,
          incomingAligned: true,
          nodeBHit: false,
          outputAligned: true,
          alignedBand: { name: "RESONANCE", color: "#e9d39b" },
          segments: [],
          mode: opticalMode
        };
      }

      const toNodeAX = nodeA.x - source.x;
      const toNodeAY = nodeA.y - source.y;
      const projectionDistance = toNodeAX * beamDirection.x + toNodeAY * beamDirection.y;
      const projection = {
        x: source.x + beamDirection.x * Math.max(0, projectionDistance),
        y: source.y + beamDirection.y * Math.max(0, projectionDistance)
      };
      const sourceBoundary = rayToCanvasBoundary(source, beamDirection, width, height);
      const nodeAIntersection = rayCircleIntersection(source, beamDirection, nodeA, 14, sourceBoundary.distance);
      const segments = [{
        start: source,
        end: nodeAIntersection ? nodeAIntersection.point : sourceBoundary.point,
        color: "#ffffff"
      }];
      let nodeBHit = false;
      let outputAligned = false;
      let alignedBand = null;
      let closestBandAlignment = Infinity;
      const relayX = nodeB.x - nodeA.x;
      const relayY = nodeB.y - nodeA.y;
      const relayLength = Math.hypot(relayX, relayY);
      const prismDirection = opticalMode === "prism"
        ? Math.atan2(target.y - nodeA.y, target.x - nodeA.x) + prismRotation
        : Math.atan2(relayY, relayX) + prismRotation;
      const secondPrismDirection = Math.atan2(target.y - nodeB.y, target.x - nodeB.x) + secondPrismRotation;

      if (nodeAIntersection) {
        if (opticalMode === "prism") {
          const baseDirection = Math.atan2(target.y - nodeA.y, target.x - nodeA.x);

          SPECTRUM.forEach((band) => {
            const rayAngle = baseDirection + prismRotation + getDispersionAngle(band.wavelength);
            const rayDirection = { x: Math.cos(rayAngle), y: Math.sin(rayAngle) };
            const rayBoundary = rayToCanvasBoundary(nodeA, rayDirection, width, height);
            const lockIntersection = rayCircleIntersection(nodeA, rayDirection, target, 16, rayBoundary.distance);
            segments.push({
              start: nodeAIntersection.point,
              end: lockIntersection ? lockIntersection.point : rayBoundary.point,
              color: band.color
            });
            if (!lockIntersection) return;

            outputAligned = true;
            if (Math.abs(angleDifference(rayAngle, baseDirection)) < closestBandAlignment) {
              closestBandAlignment = Math.abs(angleDifference(rayAngle, baseDirection));
              alignedBand = band;
            }
          });
        } else if (opticalMode === "doublePrism" && relayLength > 20) {
          const firstPrismDirection = Math.atan2(relayY, relayX);
          const secondBaseDirection = Math.atan2(target.y - nodeB.y, target.x - nodeB.x);
          SPECTRUM.forEach((band) => {
            const firstAngle = firstPrismDirection + prismRotation + getDispersionAngle(band.wavelength);
            const firstDirection = { x: Math.cos(firstAngle), y: Math.sin(firstAngle) };
            const firstBoundary = rayToCanvasBoundary(nodeA, firstDirection, width, height);
            const secondIntersection = rayCircleIntersection(
              nodeA,
              firstDirection,
              nodeB,
              15,
              Math.min(relayLength, firstBoundary.distance)
            );
            if (!secondIntersection) {
              segments.push({ start: nodeAIntersection.point, end: firstBoundary.point, color: band.color });
              return;
            }

            nodeBHit = true;
            segments.push({ start: nodeAIntersection.point, end: secondIntersection.point, color: band.color });
            const secondAngle = secondBaseDirection + secondPrismRotation + getDispersionAngle(band.wavelength);
            const secondDirection = { x: Math.cos(secondAngle), y: Math.sin(secondAngle) };
            const secondBoundary = rayToCanvasBoundary(nodeB, secondDirection, width, height);
            const lockIntersection = rayCircleIntersection(nodeB, secondDirection, target, 16, secondBoundary.distance);
            segments.push({
              start: secondIntersection.point,
              end: lockIntersection ? lockIntersection.point : secondBoundary.point,
              color: band.color
            });
            if (lockIntersection) {
              outputAligned = true;
              if (!alignedBand) alignedBand = band;
            }
          });
        } else if (relayLength > 20) {
          const baseDirection = Math.atan2(relayY, relayX);
          const targetX = target.x - nodeB.x;
          const targetY = target.y - nodeB.y;
          const targetDistance = Math.hypot(targetX, targetY);
          const outputDirection = targetDistance > 0
            ? { x: targetX / targetDistance, y: targetY / targetDistance }
            : null;

          SPECTRUM.forEach((band) => {
            const rayAngle = baseDirection + prismRotation + getDispersionAngle(band.wavelength);
            const rayDirection = { x: Math.cos(rayAngle), y: Math.sin(rayAngle) };
            const rayBoundary = rayToCanvasBoundary(nodeA, rayDirection, width, height);
            const nodeBIntersection = rayCircleIntersection(
              nodeA,
              rayDirection,
              nodeB,
              14,
              Math.min(relayLength, rayBoundary.distance)
            );

            if (!nodeBIntersection) {
              segments.push({ start: nodeAIntersection.point, end: rayBoundary.point, color: band.color });
              return;
            }

            nodeBHit = true;
            segments.push({ start: nodeAIntersection.point, end: nodeBIntersection.point, color: band.color });
            if (!outputDirection) return;

            const refractionAngle = Math.abs(angleDifference(rayAngle, Math.atan2(outputDirection.y, outputDirection.x)));
            const outputBoundary = rayToCanvasBoundary(nodeB, outputDirection, width, height);
            const lockIntersection = rayCircleIntersection(nodeB, outputDirection, target, 16, outputBoundary.distance);
            const bandAligned = refractionAngle <= PRISM_STEERING_LIMIT && Boolean(lockIntersection);
            if (bandAligned) {
              outputAligned = true;
              if (refractionAngle < closestBandAlignment) {
                closestBandAlignment = refractionAngle;
                alignedBand = band;
              }
              segments.push({ start: nodeBIntersection.point, end: lockIntersection.point, color: band.color });
            } else {
              const missedOutput = rayToCanvasBoundary(nodeB, rayDirection, width, height);
              segments.push({ start: nodeBIntersection.point, end: missedOutput.point, color: band.color });
            }
          });
        }
      }

      return {
        source,
        projection,
        opticalNodes,
        nodeA,
        nodeB,
        target,
        prismDirection,
        effectivePrismRotation: prismRotation,
        effectiveSecondPrismRotation: secondPrismRotation,
        secondPrismDirection,
        incomingAligned: Boolean(nodeAIntersection),
        nodeBHit,
        outputAligned,
        alignedBand,
        segments,
        mode: opticalMode
      };
    }

    selectOpticalNodeAt(x, y) {
      const { width, height } = this.renderer;
      const opticalMode = this.currentLevel.opticalMode || "twin";
      if (opticalMode === "pendulum") return false;
      const opticalNodes = this.getThermallyAdjustedOpticalNodes();
      let closestIndex = -1;
      let closestDistance = 24;
      opticalNodes.forEach((node, index) => {
        if (opticalMode === "prism" && index !== 0) return;
        const distance = Math.hypot(x - node.x * width, y - node.y * height);
        if (distance < closestDistance) {
          closestIndex = index;
          closestDistance = distance;
        }
      });
      if (closestIndex < 0) return false;
      this.selectedOpticalNodeIndex = closestIndex;
      elements.activeOpticalNode.textContent = closestIndex === 0 ? "A" : "B";
      return true;
    }

    selectLockAt(x, y) {
      const { width, height } = this.renderer;
      const pivotX = this.activePendulumIndex === 0 ? width / 2 : width * 0.24;
      const pivotY = this.activePendulumIndex === 0 ? Math.max(36, height * 0.09) : Math.max(36, height * 0.13);
      const length = Math.min(height * 0.67, width * 0.43) * this.activePendulumLength / REFERENCE_PENDULUM_LENGTH;
      let closestIndex = -1;
      let closestDistance = 22;

      for (let index = 0; index < SPECTROSCOPE_NODES.length; index += 1) {
        const angle = SPECTROSCOPE_NODES[index];
        const nodeX = pivotX + Math.sin(angle) * length;
        const nodeY = pivotY + Math.cos(angle) * length;
        const distance = Math.hypot(x - nodeX, y - nodeY);
        if (distance < closestDistance) {
          closestIndex = index;
          closestDistance = distance;
        }
      }

      if (closestIndex < 0) return false;
      this.selectedNodeIndex = closestIndex;
      elements.selectedNode.textContent = String(closestIndex + 1).padStart(2, "0");
      return true;
    }

    getCuckooProximity() {
      const cuckooWeights = this.currentLevel.cuckooWeights || [];
      if (!cuckooWeights.length) return { collisionIndices: [], warningIndices: [] };
      const { width, height } = this.renderer;
      const pendulumPivotX = this.activePendulumIndex === 0 ? width / 2 : width * 0.24;
      const pendulumPivotY = this.activePendulumIndex === 0 ? Math.max(36, height * 0.09) : Math.max(36, height * 0.13);
      const pendulumLength = Math.min(height * 0.67, width * 0.43)
        * this.activePendulumLength / REFERENCE_PENDULUM_LENGTH;
      const pendulumX = pendulumPivotX + Math.sin(this.activePendulumAngle) * pendulumLength;
      const pendulumY = pendulumPivotY + Math.cos(this.activePendulumAngle) * pendulumLength;
      const pendulumRadius = this.activePendulumIndex === 0
        ? Math.max(16, Math.min(width * 0.027, 23))
        : Math.max(13, Math.min(width * 0.022, 19));
      const collisionRadius = pendulumRadius + 15;
      const warningRadius = collisionRadius + this.currentLevel.obstacleRules.warningDistance;
      const proximity = { collisionIndices: [], warningIndices: [] };
      cuckooWeights.forEach((cuckoo, index) => {
        const angle = this.cuckooWeightAngles[index] || 0;
        const weightLength = Math.min(height * cuckoo.length, width * 0.34);
        const cuckooX = width * cuckoo.pivotX + Math.sin(angle) * weightLength;
        const cuckooY = height * cuckoo.pivotY + Math.cos(angle) * weightLength;
        const distance = Math.hypot(pendulumX - cuckooX, pendulumY - cuckooY);
        if (distance <= collisionRadius) {
          proximity.collisionIndices.push(index);
          proximity.warningIndices.push(index);
        } else if (distance <= warningRadius) {
          proximity.warningIndices.push(index);
        }
      });
      return proximity;
    }

    updateObstacleMonitor(proximity) {
      const cuckooWeights = this.currentLevel.cuckooWeights || [];
      if (!cuckooWeights.length) {
        elements.obstacleMonitor.hidden = true;
        return;
      }

      const recovering = this.elapsed < this.collisionRecoveryUntil;
      const depleted = this.obstacleEnergy <= 0;
      const capturesLocked = this.obstacleEnergy < this.currentLevel.obstacleRules.minimumCaptureEnergy;
      const collisions = proximity.collisionIndices.length;
      const warnings = proximity.warningIndices.length;
      const condition = depleted ? "depleted"
        : capturesLocked ? "low"
          : recovering ? "recovering"
          : collisions ? "collision"
            : warnings ? "warning"
              : this.obstacleEnergy < 35 ? "low" : "clear";
      const warningText = depleted ? "ENERGY DEPLETED · LEVEL FAILED"
        : capturesLocked ? "LOW ENERGY · CAPTURES LOCKED"
          : recovering ? "RECOVERY SHIELD · TEMPORARY PROTECTION"
          : collisions ? "IMPACT · CLEAR THE WEIGHT PATH"
            : warnings ? `WARNING · ${warnings} ${warnings === 1 ? "WEIGHT" : "WEIGHTS"} NEARBY`
              : this.obstacleEnergy < 35 ? "LOW ENERGY · KEEP CLEAR TO RECHARGE"
                : "CLEAR · WATCH THE SWINGING WEIGHTS";
      const guidance = depleted ? "ENERGY DEPLETED · LEVEL FAILED"
        : capturesLocked
        ? `Captures resume at ${this.currentLevel.obstacleRules.minimumCaptureEnergy}% energy. Keep clear to recharge.`
        : `Contact drains ${this.currentLevel.obstacleRules.damage} energy. Shield ${this.currentLevel.obstacleRules.recoverySeconds.toFixed(1)}s · recovery ${this.currentLevel.obstacleRules.energyRecoveryPerSecond}/s.`;

      elements.obstacleMonitor.dataset.condition = condition;
      elements.obstacleEnergyTrack.setAttribute("aria-valuenow", String(Math.round(this.obstacleEnergy)));
      elements.obstacleEnergyFill.style.width = `${this.obstacleEnergy}%`;
      elements.obstacleEnergyValue.textContent = `${Math.round(this.obstacleEnergy)}%`;
      if (elements.obstacleWarningText.textContent !== warningText) elements.obstacleWarningText.textContent = warningText;
      if (elements.obstacleGuidance.textContent !== guidance) elements.obstacleGuidance.textContent = guidance;
      if (this.currentLevel.failureRules.resource === "energy") this.updateCampaignHud();
    }

    updateObstacleSystem(delta, proximity) {
      const cuckooWeights = this.currentLevel.cuckooWeights || [];
      if (!cuckooWeights.length) {
        this.cuckooProximity = proximity;
        this.updateObstacleMonitor(proximity);
        return;
      }

      const rules = this.currentLevel.obstacleRules;
      const recovering = this.elapsed < this.collisionRecoveryUntil;
      if (!recovering && proximity.collisionIndices.length) {
        this.obstacleCollisions += 1;
        this.obstacleEnergy = Math.max(0, this.obstacleEnergy - rules.damage);
        this.collisionRecoveryUntil = this.elapsed + rules.recoverySeconds;
        const { width, height } = this.renderer;
        const pivotX = this.activePendulumIndex === 0 ? width / 2 : width * 0.24;
        const pivotY = this.activePendulumIndex === 0 ? Math.max(36, height * 0.09) : Math.max(36, height * 0.13);
        const pendulumLength = Math.min(height * 0.67, width * 0.43)
          * this.activePendulumLength / REFERENCE_PENDULUM_LENGTH;
        const impactX = pivotX + Math.sin(this.activePendulumAngle) * pendulumLength;
        const impactY = pivotY + Math.cos(this.activePendulumAngle) * pendulumLength;
        this.sound.playEffect("collision");
        this.flashStage("is-collision");
        this.renderer.emitBurst(impactX, impactY, "#f0785f", 26);
        this.setStatus("COLLISION · RECOVERY SHIELD ACTIVE");
        this.showFeedback(`IMPACT · ${rules.damage} ENERGY LOST · SHIELD ACTIVE`, true);
      } else if (!recovering) {
        this.obstacleEnergy = Math.min(100, this.obstacleEnergy + rules.energyRecoveryPerSecond * delta);
      }

      this.cuckooProximity = proximity;
      this.updateObstacleMonitor(proximity);
      const failureRules = this.currentLevel.failureRules;
      if (this.obstacleEnergy <= 0 && failureRules.condition === "energy-zero") {
        this.failLevel(failureRules.failureMessage);
      }
    }

    updateHealthMonitor() {
      const rules = this.currentLevel.failureRules;
      const healthPercent = Math.round(Math.max(0, Math.min(100, this.health / rules.maxHealth * 100)));
      const condition = healthPercent === 0 ? "depleted"
        : healthPercent <= 25 ? "critical"
          : healthPercent <= 50 ? "warning" : "steady";

      elements.healthMonitor.dataset.condition = condition;
      elements.healthTrack.setAttribute("aria-valuenow", String(healthPercent));
      elements.healthFill.style.width = `${healthPercent}%`;
      elements.healthValue.textContent = `${healthPercent}%`;
      elements.healthGuidance.textContent = condition === "depleted"
        ? "HEALTH DEPLETED · LEVEL FAILED"
        : `Failed captures or wrong matches cost ${rules.missDamage}% health. Zero health fails the trial.`;
      this.updateCampaignHud();
    }

    applyFailureDamage(reason) {
      const rules = this.currentLevel.failureRules;
      if (!this.running || this.levelFailed || rules.resource !== "health" || rules.condition !== "health-zero") {
        return false;
      }
      if (this.elapsed - this.lastHealthDamage < rules.damageCooldown) return false;

      this.lastHealthDamage = this.elapsed;
      this.health = Math.max(0, this.health - rules.missDamage);
      this.updateHealthMonitor();
      if (this.health === 0) {
        this.failLevel(`${rules.failureMessage} · ${reason}`);
        return true;
      }
      return false;
    }

    getRunStatistics() {
      const rules = this.currentLevel.failureRules;
      const resourceName = rules.resource === "energy" ? "ENERGY" : "HEALTH";
      const resourcePercent = resourceName === "ENERGY"
        ? Math.round(this.obstacleEnergy)
        : Math.round(this.health / rules.maxHealth * 100);
      const lockOpened = this.spectrumPuzzle.activeLock
        && this.spectrumPuzzle.activeLock.state === "unlocked";
      const score = Math.max(0, Math.round(
        this.notes * 100
        + this.bestStreak * 25
        + (lockOpened ? 250 : 0)
        + resourcePercent * 2
        - this.failedCaptures * 15
        - this.wrongSpectralMatches * 25
        - this.obstacleCollisions * 20
      ));
      const stars = this.lessonCompleted
        ? calculatePerformanceStars({ score, requiredNotes: this.requiredNotes }) : 0;

      return {
        score,
        stars,
        elapsedSeconds: Math.round(this.elapsed * 10) / 10,
        notes: this.notes,
        requiredNotes: this.requiredNotes,
        bestStreak: this.bestStreak,
        resourceName,
        resourcePercent,
        failedCaptures: this.failedCaptures,
        wrongMatches: this.wrongSpectralMatches,
        collisions: this.obstacleCollisions,
        lockOpened: Boolean(lockOpened)
      };
    }

    renderRunStatistics(stats) {
      const totalSeconds = Math.floor(stats.elapsedSeconds);
      const savedBest = this.spectrumPuzzle.levelStats[this.currentLevel.index];
      elements.resultScore.textContent = String(stats.score);
      elements.resultBestScore.textContent = savedBest ? String(savedBest.score) : "—";
      elements.resultStars.textContent = `${"★".repeat(stats.stars)}${"☆".repeat(3 - stats.stars)}`;
      elements.resultStars.setAttribute("aria-label", `${stats.stars} of 3 performance stars`);
      elements.resultTime.textContent =
        `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")}:${String(totalSeconds % 60).padStart(2, "0")}`;
      elements.resultNotes.textContent = `${stats.notes}/${stats.requiredNotes}`;
      elements.resultStreak.textContent = String(stats.bestStreak);
      elements.resultElement.textContent = stats.lockOpened
        ? ELEMENTS[this.currentLevel.lock.target].name.toUpperCase() : "SEALED";
      elements.resultResourceLabel.textContent = `${stats.resourceName} LEFT`;
      elements.resultResource.textContent = `${stats.resourcePercent}%`;
      elements.resultMistakes.textContent = `${stats.failedCaptures} / ${stats.wrongMatches}`;
      elements.resultCollisions.textContent = String(stats.collisions);
      elements.resultStats.hidden = false;
      elements.resultActions.hidden = false;
      elements.stageStartButton.hidden = true;
      elements.continueButton.hidden = !this.lessonCompleted;
    }

    failLevel(reason) {
      if (this.levelFailed || this.lessonCompleted) return;
      this.levelFailed = true;
      this.running = false;
      this.paused = false;
      this.nextLevel = null;
      this.pressedKeys.clear();
      this.controlInput = 0;
      elements.pauseOverlay.classList.add("is-hidden");
      elements.pauseOverlay.setAttribute("aria-hidden", "true");
      elements.overlay.classList.remove("is-hidden", "is-complete");
      elements.overlay.classList.add("is-failed");
      elements.overlay.querySelector(".overlay-ring span").textContent = "×";
      elements.overlay.querySelector(".overlay-kicker").textContent =
        `GAME OVER · LEVEL ${String(this.currentLevel.index).padStart(2, "0")}`;
      elements.overlay.querySelector(".overlay-copy").textContent =
        `${reason}. Completed levels remain saved; retry this trial to continue.`;
      this.renderRunStatistics(this.getRunStatistics());
      elements.hint.classList.remove("is-visible");
      this.setStatus("LEVEL FAILED · RETRY TO CONTINUE");
      this.showFeedback(reason, true);
      this.sound.playEffect("defeat");
      this.flashStage("is-defeat");
      this.renderer.emitBurst(this.renderer.width / 2, this.renderer.height / 2, "#f0785f", 32);
    }

    isCuckooCollision() {
      return this.getCuckooProximity().collisionIndices.length > 0;
    }

    activateLight() {
      if (!this.running) return;
      this.lightStartedAt = performance.now();
      this.lightUntil = this.lightStartedAt + 1800;
      const opticalPath = this.traceOpticalPath();
      this.sound.playEffect("light");
      if (this.currentLevel.opticalMode !== "pendulum") {
        this.sound.playEffect("prism");
        this.flashStage("is-prism");
        this.renderer.emitBurst(opticalPath.nodeA.x, opticalPath.nodeA.y, "#a9ddff", 14);
        if (opticalPath.mode === "doublePrism") {
          this.renderer.emitBurst(opticalPath.nodeB.x, opticalPath.nodeB.y, "#d5b9ff", 10);
        }
      } else {
        this.renderer.emitBurst(opticalPath.source.x, opticalPath.source.y, "#fff0bc", 12);
      }
      this.capture();
    }

    getLightIntensity(timestamp) {
      if (timestamp < this.lightStartedAt || timestamp >= this.lightUntil) return 0;
      const fadeIn = Math.min(1, (timestamp - this.lightStartedAt) / 90);
      const fadeOut = Math.min(1, (this.lightUntil - timestamp) / 260);
      const flicker = this.renderer.reduceMotion ? 1 : 0.94 + Math.sin(timestamp * 0.035) * 0.06;
      return Number(elements.lightPower.value) / 100 * fadeIn * fadeOut * flicker;
    }

    updateLessonProgress() {
      const lesson = this.currentLevel.lesson;
      if (!lesson) return;
      const hasNote = this.notes >= lesson.requiredNotes;
      const hasLock = this.spectrumPuzzle.activeLock
        && this.spectrumPuzzle.activeLock.state === "unlocked"
        && this.spectrumPuzzle.openLocks.has(this.currentLevel.index);
      const noteStatus = hasNote ? "RESONANCE CAUGHT" : `NOTE ${this.notes}/${lesson.requiredNotes}`;
      const lockStatus = hasLock ? "ELEMENT LOCK OPEN" : "ELEMENT LOCK SEALED";
      const requiredPhases = lesson.requiredThermalPhases || [];
      const observedPhases = requiredPhases.filter((phase) => this.thermalObservedPhases.has(phase)).length;
      const phaseStatus = requiredPhases.length
        ? observedPhases === requiredPhases.length ? "BOTH THERMAL PHASES OBSERVED" : `THERMAL PHASES ${observedPhases}/${requiredPhases.length}`
        : "";
      elements.lessonProgress.textContent = [noteStatus, lockStatus, phaseStatus].filter(Boolean).join(" · ");
      this.updateCampaignHud();
    }

    checkLessonCompletion() {
      const lesson = this.currentLevel.lesson;
      if (!lesson || this.lessonCompleted || this.levelFailed) return;
      this.updateLessonProgress();
      const lockOpened = this.spectrumPuzzle.activeLock
        && this.spectrumPuzzle.activeLock.state === "unlocked"
        && this.spectrumPuzzle.openLocks.has(this.currentLevel.index);
      const thermalPhasesObserved = (lesson.requiredThermalPhases || [])
        .every((phase) => this.thermalObservedPhases.has(phase));
      const finalObjectiveReached = this.notes >= lesson.requiredNotes && lockOpened && thermalPhasesObserved;
      if (finalObjectiveReached) this.completeLesson();
    }

    completeLesson() {
      const lesson = this.currentLevel.lesson;
      if (!lesson || this.lessonCompleted || this.levelFailed) return;
      this.lessonCompleted = true;
      this.running = false;
      this.paused = false;
      this.pressedKeys.clear();
      this.controlInput = 0;
      this.nextLevel = Object.values(LEVELS).find((level) => level.index === this.currentLevel.index + 1) || null;
      const wasLevelCompleted = this.spectrumPuzzle.completedLevels.has(this.currentLevel.index);
      const runStats = this.getRunStatistics();
      this.spectrumPuzzle.completeLesson(this.currentLevel.index, runStats);
      if (this.nextLevel) selectedLevel = this.nextLevel;

      const completedChapter = CHAPTERS.find((chapter) =>
        this.currentLevel.index >= chapter.firstLevel
        && this.currentLevel.index <= chapter.lastLevel
        && this.spectrumPuzzle.isChapterComplete(chapter));
      const isChapterComplete = Boolean(completedChapter);
      const newlyEarnedReward = isChapterComplete && !wasLevelCompleted;
      const nextLesson = this.nextLevel && this.nextLevel.lesson ? this.nextLevel.lesson : null;
      elements.nextLevelButton.hidden = true;
      elements.hint.classList.remove("is-visible");
      elements.chapterRewardBanner.hidden = !newlyEarnedReward;
      if (newlyEarnedReward) {
        elements.chapterRewardTitle.textContent = completedChapter.reward;
        elements.chapterRewardPoints.textContent = `+${completedChapter.bonus}`;
      }
      elements.lessonProgress.textContent = isChapterComplete ? `CHAPTER ${completedChapter.number} COMPLETE · REWARD UNLOCKED`
        : this.nextLevel ? "LESSON COMPLETE · NEXT LEVEL UNLOCKED" : "LESSON COMPLETE · ARCHIVE RESTORED";
      elements.overlay.classList.add("is-complete");
      elements.overlay.classList.remove("is-hidden", "is-failed");
      elements.overlay.querySelector(".overlay-ring span").textContent = "✓";
      elements.overlay.querySelector(".overlay-kicker").textContent = isChapterComplete
        ? `CHAPTER ${completedChapter.number} COMPLETE · LEVEL ${String(this.currentLevel.index).padStart(2, "0")}`
        : `VICTORY · LEVEL ${String(this.currentLevel.index).padStart(2, "0")} COMPLETE`;
      elements.overlay.querySelector(".overlay-copy").textContent = [
        lesson.completionMessage,
        newlyEarnedReward ? `${completedChapter.reward} unlocked · +${completedChapter.bonus} campaign points.`
          : completedChapter ? `${completedChapter.reward} was already earned.` : "",
        nextLesson ? `Next lesson: ${nextLesson.title}.` : "All ten levels are complete. The archive is restored."
      ].filter(Boolean).join(" ");
      elements.continueButton.innerHTML = nextLesson
        ? `CONTINUE · ${nextLesson.title.toUpperCase()} <span>↗</span>`
        : "CONTINUE · VIEW ARCHIVE <span>↗</span>";
      this.renderRunStatistics(runStats);
      this.setStatus("LESSON COMPLETE");
      this.showFeedback("CHAPTER OBJECTIVE COMPLETE");
      this.sound.playEffect("victory");
      this.flashStage("is-victory");
      this.renderer.emitBurst(this.renderer.width / 2, this.renderer.height * 0.45, "#f4d786", 36);
    }

    pause() {
      if (!this.running) return;
      this.running = false;
      this.paused = true;
      this.pressedKeys.clear();
      this.controlInput = 0;
      elements.pauseOverlay.classList.remove("is-hidden");
      elements.pauseOverlay.setAttribute("aria-hidden", "false");
      this.setStatus("ENGINE PAUSED");
    }

    resume() {
      if (!this.paused) return;
      this.paused = false;
      this.running = true;
      elements.pauseOverlay.classList.add("is-hidden");
      elements.pauseOverlay.setAttribute("aria-hidden", "true");
      this.setStatus("ENGINE IN MOTION");
    }

    capture() {
      if (!this.running || this.elapsed - this.lastCapture < 0.3) return;
      this.lastCapture = this.elapsed;

      if (this.currentLevel.lesson && this.notes >= this.requiredNotes) {
        this.checkLessonCompletion();
        return;
      }

      const alignment = this.traceOpticalPath();
      const miss = (message, status) => {
        this.failedCaptures += 1;
        if (this.applyFailureDamage(message)) return;
        this.streak = 0;
        this.sound.play(196, 0.2);
        this.updateScore();
        this.setStatus(status);
        this.showFeedback(message, true);
      };

      if (this.currentLevel.obstacleRules && this.obstacleEnergy < this.currentLevel.obstacleRules.minimumCaptureEnergy) {
        miss("MECHANISM ENERGY LOW · WAIT FOR RECOVERY", "CAPTURES DISABLED UNTIL ENERGY RETURNS");
        return;
      }

      if (this.currentLevel.opticalMode !== "pendulum" && !alignment.incomingAligned) {
        miss("ALIGN NODE A WITH THE PENDULUM BEAM", "NODE A IS OUT OF ALIGNMENT");
        return;
      }

      if (this.currentLevel.opticalMode !== "pendulum" && !alignment.outputAligned) {
        const message = this.currentLevel.opticalMode === "prism"
          ? "ROTATE THE PRISM TO SEND A COLOUR TO THE LOCK"
          : this.currentLevel.opticalMode === "doublePrism"
            ? "ALIGN BOTH PRISMS TO ROUTE A DISPERSION PATH TO THE LOCK"
            : "ROTATE THE PRISM TO SEND A COLOUR THROUGH NODE B";
        miss(message, this.currentLevel.opticalMode === "doublePrism"
          ? "NO DOUBLE-DISPERSION PATH REACHES THE LOCK"
          : "NO SPECTRAL RAY REACHES THE LOCK");
        return;
      }

      if (Math.abs(this.activePendulumAngle - this.targetAngle) <= this.captureWindow) {
        if (this.isCuckooCollision()) {
          miss("WAIT FOR THE CUCKOO WEIGHT TO CLEAR THE PENDULUM", "CUCKOO WEIGHT BLOCKS THE RESONANCE");
          return;
        }
        this.notes += 1;
        this.streak += 1;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        elements.noteSlots[this.notes - 1].classList.add("is-lit");
        elements.noteProgress.setAttribute("aria-label", `${this.notes} of ${this.requiredNotes} notes found`);
        if (this.additionalPendulums.length) {
          this.activePendulumIndex = this.notes % (this.additionalPendulums.length + 1);
          elements.length.textContent = `${this.activePendulumLength.toFixed(1)}m`;
        }
        this.sound.play(NOTES[Math.min(this.notes - 1, NOTES.length - 1)]);
        this.flashStage();
        this.updateScore();

        if (this.currentLevel.lesson) {
          this.checkLessonCompletion();
          if (!this.lessonCompleted) {
            const target = ELEMENTS[this.currentLevel.lock.target].name.toUpperCase();
            this.setStatus("RESONANCE CAPTURED · IDENTIFY THE ELEMENT");
            this.showFeedback(`NOTE RECORDED · MATCH THE ${target} LOCK`);
          }
          return;
        }

        if (this.notes === NOTES.length) {
          this.running = false;
          this.paused = false;
          this.setStatus("MELODY RESTORED");
          this.showFeedback("THE MELODY IS WHOLE");
          elements.hint.classList.remove("is-visible");
          elements.overlay.classList.remove("is-hidden");
          elements.overlay.querySelector(".overlay-kicker").textContent = "FIELD STUDY COMPLETE";
          elements.overlay.querySelector(".overlay-copy").textContent = "Three resonant notes. The observatory remembers.";
          elements.stageStartButton.innerHTML = "REPLAY THIS LEVEL <span>↗</span>";
          return;
        }

        this.setStatus("RESONANCE CAPTURED");
        this.showFeedback(`${alignment.alignedBand.name} · NOTE ${String(this.notes).padStart(2, "0")} CAPTURED`);
      } else {
        miss("MISSED THE RESONANCE", "LISTEN FOR THE NEXT PASS");
      }
    }

    updateScore() {
      elements.streak.textContent = String(this.bestStreak).padStart(2, "0");
    }

    setStatus(message) {
      elements.status.textContent = message;
    }

    showFeedback(message, missed = false) {
      if (!this.notificationsEnabled) return;
      elements.feedback.textContent = message;
      elements.feedback.classList.toggle("is-miss", missed);
      elements.feedback.classList.add("is-visible");
      window.clearTimeout(this.feedbackTimer);
      this.feedbackTimer = window.setTimeout(() => elements.feedback.classList.remove("is-visible"), 1300);
    }

    setNotificationsEnabled(enabled) {
      this.notificationsEnabled = Boolean(enabled);
      elements.notifications.setAttribute("aria-pressed", String(this.notificationsEnabled));
      elements.notifications.querySelector(".setting-toggle-label").textContent =
        this.notificationsEnabled ? "ON" : "OFF";
      if (!this.notificationsEnabled) {
        window.clearTimeout(this.feedbackTimer);
        elements.feedback.classList.remove("is-visible", "is-miss");
      }
    }

    flashStage(effectClass = "is-captured") {
      const frame = canvas.parentElement;
      frame.classList.remove(
        "is-captured", "is-spectrum-match", "is-spectrum-miss", "is-unlocked",
        "is-collision", "is-prism", "is-victory", "is-defeat"
      );
      void frame.offsetWidth;
      frame.classList.add(effectClass);
    }

    animate(timestamp) {
      const delta = this.lastFrame ? Math.min((timestamp - this.lastFrame) / 1000, 0.05) : 0;
      this.lastFrame = timestamp;
      if (this.running || this.paused) {
        this.thermalElapsed += delta;
        this.updateThermalMonitor();
      }
      if (this.running) {
        this.elapsed += delta;
        const clockSecond = Math.floor(this.elapsed);
        if (clockSecond > this.lastClockTickSecond) {
          this.lastClockTickSecond = clockSecond;
          this.sound.playEffect("clock", clockSecond);
        }
        this.updateControls(delta);
        const previousCuckooAngles = this.cuckooWeightAngles;
        this.cuckooWeightAngles = (this.currentLevel.cuckooWeights || []).map((cuckoo) =>
          cuckoo.amplitude * Math.sin(this.elapsed * cuckoo.speed + cuckoo.phase)
        );
        this.cuckooWeightAngles.forEach((angle, index) => {
          const previousAngle = previousCuckooAngles[index];
          if (previousAngle !== undefined && ((previousAngle < 0 && angle >= 0) || (previousAngle > 0 && angle <= 0))) {
            this.sound.playEffect("cuckoo", index);
          }
        });
        const steps = Math.max(1, Math.ceil(delta / (1 / 120)));
        const step = delta / steps;
        for (let index = 0; index < steps; index += 1) {
          const previousAngle = this.swingAngle;
          const angularAcceleration = -(this.gravity / this.pendulumLength) * Math.sin(this.swingAngle)
            - this.angularDamping * this.angularVelocity
            + (this.activePendulumIndex === 0 ? this.controlInput * this.controlTorque : 0);
          this.angularVelocity += angularAcceleration * step;
          this.swingAngle += this.angularVelocity * step;
          if ((previousAngle > 0 && this.swingAngle <= 0) || (previousAngle < 0 && this.swingAngle >= 0)) {
            this.swingCount += 1;
            this.angularVelocity += Math.sign(this.angularVelocity) * this.escapementImpulse;
            this.sound.playEffect("pendulum", 0);
          }
          if (this.swingAngle > MAX_PENDULUM_ANGLE) {
            this.swingAngle = MAX_PENDULUM_ANGLE;
            this.angularVelocity = Math.min(0, this.angularVelocity) - Math.max(0, this.angularVelocity) * 0.3;
          } else if (this.swingAngle < -MAX_PENDULUM_ANGLE) {
            this.swingAngle = -MAX_PENDULUM_ANGLE;
            this.angularVelocity = Math.max(0, this.angularVelocity) - Math.min(0, this.angularVelocity) * 0.3;
          }
        }
        this.additionalPendulums.forEach((pendulum, pendulumIndex) => {
          for (let index = 0; index < steps; index += 1) {
            const previousAngle = pendulum.angle;
            const angularAcceleration = -(this.gravity / pendulum.length) * Math.sin(pendulum.angle)
              - this.angularDamping * pendulum.angularVelocity
              + (this.activePendulumIndex === pendulumIndex + 1 ? this.controlInput * this.controlTorque : 0);
            pendulum.angularVelocity += angularAcceleration * step;
            pendulum.angle += pendulum.angularVelocity * step;
            if ((previousAngle > 0 && pendulum.angle <= 0) || (previousAngle < 0 && pendulum.angle >= 0)) {
              pendulum.swingCount += 1;
              pendulum.angularVelocity += Math.sign(pendulum.angularVelocity) * this.escapementImpulse;
              this.sound.playEffect("pendulum", pendulumIndex + 1);
            }
            if (pendulum.angle > MAX_PENDULUM_ANGLE) {
              pendulum.angle = MAX_PENDULUM_ANGLE;
              pendulum.angularVelocity = Math.min(0, pendulum.angularVelocity) - Math.max(0, pendulum.angularVelocity) * 0.3;
            } else if (pendulum.angle < -MAX_PENDULUM_ANGLE) {
              pendulum.angle = -MAX_PENDULUM_ANGLE;
              pendulum.angularVelocity = Math.max(0, pendulum.angularVelocity) - Math.min(0, pendulum.angularVelocity) * 0.3;
            }
          }
        });
        this.angle = this.swingAngle;
        elements.rotation.textContent = `${Math.round(this.activePendulumAngle * 180 / Math.PI)}°`;
        const activeVelocity = this.activePendulumIndex === 0
          ? this.angularVelocity : this.additionalPendulums[this.activePendulumIndex - 1].angularVelocity;
        const activeSwingCount = this.activePendulumIndex === 0
          ? this.swingCount : this.additionalPendulums[this.activePendulumIndex - 1].swingCount;
        elements.velocity.textContent = `${Math.round(activeVelocity * 180 / Math.PI)}°/s`;
        elements.length.textContent = `${this.activePendulumLength.toFixed(1)}m`;
        elements.swing.textContent = this.additionalPendulums.length
          ? `P${this.activePendulumIndex + 1} · ${String(activeSwingCount).padStart(2, "0")}`
          : String(this.swingCount).padStart(2, "0");
      }
      const obstacleProximity = this.getCuckooProximity();
      if (this.running) {
        this.updateObstacleSystem(delta, obstacleProximity);
      } else {
        this.cuckooProximity = obstacleProximity;
        this.updateObstacleMonitor(obstacleProximity);
      }
      const alignment = this.traceOpticalPath();
      elements.incomingAlignment.textContent = alignment.incomingAligned ? "OK" : "SEEK";
      elements.redirectedAlignment.textContent = alignment.outputAligned ? "OK" : "SEEK";
      const firstPrismAngle = `${(alignment.effectivePrismRotation * 180 / Math.PI).toFixed(1)}°`;
      const secondPrismAngle = `${(alignment.effectiveSecondPrismRotation * 180 / Math.PI).toFixed(1)}°`;
      elements.prismAngle.textContent = alignment.mode === "doublePrism"
        ? `${firstPrismAngle} / ${secondPrismAngle}` : firstPrismAngle;
      const lightIntensity = this.getLightIntensity(timestamp);
      this.renderer.draw(
        timestamp,
        this.angle,
        this.running,
        this.selectedNodeIndex,
        lightIntensity,
        this.pendulumLength,
        alignment.opticalNodes,
        this.selectedOpticalNodeIndex,
        alignment,
        this.additionalPendulums,
        this.activePendulumIndex,
        this.currentLevel.cuckooWeights || [],
        this.cuckooWeightAngles,
        this.cuckooProximity.warningIndices,
        this.cuckooProximity.collisionIndices,
        this.elapsed < this.collisionRecoveryUntil
      );
      window.requestAnimationFrame(this.animate);
    }
  }

  const sound = new SoundEngine();
  const renderer = new ObservatoryRenderer(canvas, context);
  elements.motion.setAttribute("aria-pressed", String(renderer.reduceMotion));
  elements.motion.querySelector(".setting-toggle-label").textContent = renderer.reduceMotion ? "ON" : "OFF";
  document.body.classList.toggle("reduce-motion", renderer.reduceMotion);
  game = new PendulumGame(renderer, sound);

  function startGame(level) {
    if (!level || level.index > game.spectrumPuzzle.unlockedLevel) {
      elements.feedback.textContent = "LEVEL SEALED · COMPLETE THE PREVIOUS LEVEL OBJECTIVE FIRST";
      return;
    }

    selectedLevel = level;
    elements.currentLevel.textContent = level.name;
    const levelId = Object.keys(LEVELS).find((id) => LEVELS[id] === level);
    document.querySelectorAll(".level-card").forEach((card) => {
      const selected = card.dataset.level === levelId;
      card.classList.toggle("is-selected", selected);
      card.setAttribute("aria-pressed", String(selected));
    });
    elements.overlay.classList.remove("is-complete", "is-failed");
    elements.resultStats.hidden = true;
    elements.resultActions.hidden = true;
    elements.stageStartButton.hidden = false;
    elements.continueButton.hidden = false;
    elements.chapterRewardBanner.hidden = true;
    elements.overlay.querySelector(".overlay-ring span").textContent = "✦";
    elements.overlay.querySelector(".overlay-kicker").textContent = "THE ENGINE IS SLEEPING";
    elements.overlay.querySelector(".overlay-copy").textContent = "Begin the field study to awaken the spectroscope.";
    elements.stageStartButton.innerHTML = "AWAKEN THE ENGINE <span>↗</span>";
    elements.noteSlots.forEach((slot) => {
      slot.classList.remove("is-lit");
      slot.hidden = false;
    });
    const requiredNotes = level.lesson ? level.lesson.requiredNotes : NOTES.length;
    elements.noteProgress.setAttribute("aria-label", `Zero of ${requiredNotes} notes found`);
    elements.swing.textContent = "—";
    elements.overlay.classList.add("is-hidden");
    navigateTo("game-screen");
    game.start(level);
    const observatory = document.querySelector(".observatory");
    window.clearTimeout(game.levelTransitionTimer);
    observatory.classList.remove("is-level-entering");
    void observatory.offsetWidth;
    observatory.classList.add("is-level-entering");
    game.levelTransitionTimer = window.setTimeout(
      () => observatory.classList.remove("is-level-entering"),
      700
    );
    canvas.focus({ preventScroll: true });
  }

  document.querySelector("#start-button").addEventListener("click", () => {
    const nextLevel = Object.values(LEVELS).find((level) =>
      level.index === game.spectrumPuzzle.unlockedLevel && !game.spectrumPuzzle.completedLevels.has(level.index));
    startGame(nextLevel || LEVELS.shiftingChamber);
  });
  elements.stageStartButton.addEventListener("click", () => startGame(selectedLevel));
  elements.continueButton.addEventListener("click", () => {
    if (!game.lessonCompleted) return;
    if (game.nextLevel) {
      startGame(game.nextLevel);
    } else {
      navigateTo("level-select");
    }
  });
  elements.restartLevelButton.addEventListener("click", () => startGame(game.currentLevel));
  elements.resultMenuButton.addEventListener("click", () => navigateTo("main-menu"));
  document.querySelector("#instructions-play").addEventListener("click", () => startGame(selectedLevel));
  document.querySelectorAll(".level-card").forEach((card) => {
    card.addEventListener("click", () => {
      const level = LEVELS[card.dataset.level];
      if (!level) return;
      document.querySelectorAll(".level-card").forEach((option) => {
        option.classList.toggle("is-selected", option === card);
        option.setAttribute("aria-pressed", String(option === card));
      });
      startGame(level);
    });
  });
  elements.lockButton.addEventListener("click", () => game.spectrumPuzzle.activateLock());
  elements.nextLevelButton.addEventListener("click", () => {
    const currentIndex = game.spectrumPuzzle.currentLevel.index;
    const nextLevel = Object.values(LEVELS).find((level) => level.index === currentIndex + 1);
    if (nextLevel && nextLevel.index <= game.spectrumPuzzle.unlockedLevel) startGame(nextLevel);
  });
  document.querySelectorAll("[data-screen]").forEach((button) => {
    button.addEventListener("click", () => navigateTo(button.dataset.screen));
  });
  document.querySelector("#game-menu-button").addEventListener("click", () => navigateTo("main-menu"));
  document.querySelector(".brand").addEventListener("click", (event) => {
    event.preventDefault();
    navigateTo("main-menu");
  });
  elements.sound.addEventListener("click", () => sound.toggle());
  elements.settingsSound.addEventListener("click", () => sound.toggle());
  elements.soundVolume.addEventListener("input", (event) => {
    const volume = Number(event.currentTarget.value);
    sound.setVolume(volume / 100);
    elements.soundVolumeValue.value = `${volume}%`;
  });
  elements.notifications.addEventListener("click", (event) => {
    const enabled = event.currentTarget.getAttribute("aria-pressed") !== "true";
    game.setNotificationsEnabled(enabled);
  });
  elements.lightPower.addEventListener("input", () => {
    elements.lightPowerValue.value = `${elements.lightPower.value}%`;
  });
  elements.motion.addEventListener("click", (event) => {
    const enabled = event.currentTarget.getAttribute("aria-pressed") !== "true";
    event.currentTarget.setAttribute("aria-pressed", String(enabled));
    event.currentTarget.querySelector(".setting-toggle-label").textContent = enabled ? "ON" : "OFF";
    document.body.classList.toggle("reduce-motion", enabled);
    renderer.reduceMotion = enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  document.querySelector("#resume-button").addEventListener("click", () => {
    game.resume();
    canvas.focus({ preventScroll: true });
  });
  document.querySelector("#pause-menu-button").addEventListener("click", () => navigateTo("main-menu"));
  let draggedOpticalNodeIndex = -1;
  canvas.addEventListener("pointerdown", (event) => {
    if (!game.running) return;
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    canvas.focus({ preventScroll: true });
    if (game.selectOpticalNodeAt(x, y)) {
      draggedOpticalNodeIndex = game.selectedOpticalNodeIndex;
      canvas.setPointerCapture(event.pointerId);
      event.preventDefault();
      return;
    }
    if (game.selectLockAt(x, y)) {
      event.preventDefault();
    }
  });
  canvas.addEventListener("pointermove", (event) => {
    if (draggedOpticalNodeIndex < 0) return;
    const bounds = canvas.getBoundingClientRect();
    game.setOpticalNodePosition(
      draggedOpticalNodeIndex,
      (event.clientX - bounds.left) / bounds.width,
      (event.clientY - bounds.top) / bounds.height
    );
  });
  const endOpticalNodeDrag = (event) => {
    draggedOpticalNodeIndex = -1;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  };
  canvas.addEventListener("pointerup", endOpticalNodeDrag);
  canvas.addEventListener("pointercancel", endOpticalNodeDrag);
  canvas.addEventListener("lostpointercapture", () => {
    draggedOpticalNodeIndex = -1;
  });
  window.addEventListener("keydown", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const isControl = Boolean(target && target.closest("button, a, input, textarea, select, [contenteditable='true']"));
    const gameIsActive = document.querySelector("#game-screen").classList.contains("is-active");
    const mainMenuIsActive = document.querySelector("#main-menu").classList.contains("is-active");

    if (event.code === "Escape") {
      event.preventDefault();
      if (gameIsActive) {
        if (game.running) game.pause();
        else if (game.paused) game.resume();
        else navigateTo("main-menu");
      } else if (!mainMenuIsActive) {
        navigateTo("main-menu");
      }
      return;
    }

    if (!gameIsActive) return;
    if (event.code === "KeyR" && !event.repeat) {
      event.preventDefault();
      startGame(selectedLevel);
      return;
    }
    if (isControl) return;
    const key = event.key.toLowerCase();
    if (["a", "d", "w", "s", "q", "e", "arrowleft", "arrowright"].includes(key)) {
      event.preventDefault();
      game.pressedKeys.add(key);
      return;
    }

    if (event.repeat) return;
    if (event.code === "Space") {
      event.preventDefault();
      game.activateLight();
    }
  });
  window.addEventListener("keyup", (event) => game.pressedKeys.delete(event.key.toLowerCase()));
  window.addEventListener("blur", () => game.pressedKeys.clear());
})();