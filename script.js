/* ==================================================================
   ⚙️  CONFIGURATION — modifie tout ici, rien d'autre à toucher !
   ================================================================== */
const CONFIG = {
  // 💌 Prénoms
  monPrenom: "Moi",          // ← ton prénom
  sonPrenom: "Toi",          // ← son prénom (laisse vide "" pour ne rien afficher)

  // 📅 Propositions de dates (ajoute / retire des lignes librement)
  dates: [
    "Samedi 15 août",
    "Dimanche 16 août",
    "Samedi 22 août",
    "Dimanche 23 août",
  ],

  // 📍 Lieux / activités possibles à Lomé
  lieux: [
    { label: "🌊 Plage", desc: true },
    { label: "🍽️ Restaurant" },
    { label: "☕ Café" },
    { label: "🌅 Balade au bord de la mer" },
    { label: "🎮 Petite activité amusante" },
    { label: "🎬 Cinéma" },
    { label: "🌴 Petit tour en ville" },
    { label: "✨ Surprise — je choisis pour nous" },
  ],

  // 🍕 Repas
  repas: [
    "🍕 Pizza", "🍔 Burger", "🍗 Poulet", "🍝 Pâtes",
    "🍣 Cuisine asiatique", "🌮 Fast-food", "🍹 Boisson + dessert",
    "❤️ Je te laisse choisir",
  ],

  // 👗 Tenue
  styles: [
    "✨ Élégante", "👗 Jolie tenue", "😎 Simple mais belle",
    "🔥 Effort spécial", "😂 Comme je suis",
  ],

  // 🚗 Transport
  transports: [
    "🏍️ Moto", "🚕 Taxi", "🚗 Voiture", "🛵 Taxi-moto", "❤️ Tu choisis",
  ],

  // 🎶 Activités du date
  activites: [
    "🌅 Coucher du soleil", "🌊 Marcher sur la plage", "📸 Photos ensemble",
    "😂 Vidéos TikTok", "🎵 Écouter de la musique", "🍦 Manger une glace",
    "💬 Parler des heures", "🤣 Blagues nulles", "❤️ Confidences",
    "✨ Petite surprise",
  ],

  // Phrases du bouton NON qui s'enfuit (dans l'ordre)
  nonPhrases: [
    "😏 NON", "T'es sûre ? 🥺", "Vraiment ? 😭",
    "Réfléchis encore 😭❤️", "Tu vas vraiment me faire ça ? 😂", "Impossible 😭",
  ],
};

/* ================================================================== */

const state = {
  screen: 0,
  totalSteps: 9, // écrans 2 à 8 inclus pour la barre de progression (dates -> promesse)
  date: null,
  lieux: [],
  repas: [],
  style: null,
  transport: null,
  activites: [],
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ==================================================================
   INIT
   ================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  if (CONFIG.sonPrenom) {
    $("#toPrenomSpan").textContent = CONFIG.sonPrenom;
  }
  buildStars();
  buildFloatingHearts();
  buildOptionScreens();
  wireNavigation();
  wireIntroButtons();
  wireMusic();
  wireFinalActions();
  initCanvas();
});

/* ==================================================================
   FOND — étoiles + cœurs flottants
   ================================================================== */
function buildStars() {
  const field = $("#stars");
  const count = window.innerWidth < 500 ? 34 : 55;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("div");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 70 + "%";
    s.style.animationDelay = (Math.random() * 3).toFixed(2) + "s";
    s.style.animationDuration = (2 + Math.random() * 2).toFixed(2) + "s";
    field.appendChild(s);
  }
}

function buildFloatingHearts() {
  const field = $("#heartsField");
  const emojis = ["❤️", "💕", "💖", "✨"];
  const count = window.innerWidth < 500 ? 10 : 16;
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "floating-heart";
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = Math.random() * 100 + "%";
    h.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    h.style.fontSize = (16 + Math.random() * 18) + "px";
    h.style.animationDuration = (9 + Math.random() * 8) + "s";
    h.style.animationDelay = (Math.random() * 10) + "s";
    field.appendChild(h);
  }
}

/* ==================================================================
   ÉCRAN 0 — bouton OUI / NON qui fuit
   ================================================================== */
function wireIntroButtons() {
  const btnYes = $("#btnYes0");
  const btnNo = $("#btnNo0");
  const zone = $("#chaosZone");
  let dodgeCount = 0;

  btnNo.addEventListener("click", (e) => {
    e.preventDefault();
    dodgeNoButton();
  });
  // Sur mobile, on esquive aussi au simple survol/touch proche impossible,
  // donc on esquive à chaque tentative de clic/tap.
  btnNo.addEventListener("touchstart", (e) => {
    e.preventDefault();
    dodgeNoButton();
  }, { passive: false });

  function dodgeNoButton() {
    dodgeCount = Math.min(dodgeCount + 1, CONFIG.nonPhrases.length - 1);
    btnNo.textContent = CONFIG.nonPhrases[dodgeCount];
    btnNo.classList.add("chaotic");

    const zoneRect = zone.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    const maxX = Math.max(zoneRect.width - btnRect.width, 10);
    const maxY = Math.max(zoneRect.height - btnRect.height, 10);
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    btnNo.style.left = newX + "px";
    btnNo.style.top = newY + "px";

    // Le OUI grossit légèrement à chaque esquive
    const scale = Math.min(1 + dodgeCount * 0.06, 1.4);
    btnYes.style.transform = `scale(${scale})`;
  }

  btnYes.addEventListener("click", () => {
    burstHearts(btnYes);
    goToScreen(1);
  });

  $("#btnChangeMind").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const original = btn.textContent;
    btn.textContent = "Non non, je plaisantais 😂❤️";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 1600);
  });
}

function burstHearts(originEl) {
  const rect = originEl.getBoundingClientRect();
  const layer = $("#confettiLayer");
  for (let i = 0; i < 14; i++) {
    const h = document.createElement("div");
    h.textContent = ["❤️", "💕", "✨"][i % 3];
    h.style.position = "absolute";
    h.style.left = rect.left + rect.width / 2 + "px";
    h.style.top = rect.top + "px";
    h.style.fontSize = "20px";
    h.style.transition = "transform 900ms ease-out, opacity 900ms ease-out";
    layer.appendChild(h);
    requestAnimationFrame(() => {
      const angle = (Math.random() * Math.PI) - Math.PI / 2 - Math.PI / 2;
      const dist = 80 + Math.random() * 120;
      h.style.transform = `translate(${Math.cos(angle) * dist}px, ${-Math.abs(Math.sin(angle) * dist) - 40}px) rotate(${Math.random()*360}deg)`;
      h.style.opacity = "0";
    });
    setTimeout(() => h.remove(), 950);
  }
}

/* ==================================================================
   CONSTRUCTION DES ÉCRANS À OPTIONS
   ================================================================== */
function buildOptionScreens() {
  // Dates (choix unique)
  const dateWrap = $("#dateOptions");
  const allDateChoices = [...CONFIG.dates, "Choisis pour moi 😏"];
  allDateChoices.forEach((d) => {
    const el = makeOptionCard(d, () => selectDate(d, el));
    dateWrap.appendChild(el);
  });

  // Lieux (choix multiple)
  const placeWrap = $("#placeOptions");
  CONFIG.lieux.forEach((l) => {
    const el = makeOptionCard(l.label, () => {
      toggleMulti(el, l.label, state.lieux);
      $("#beachDesc").hidden = !(l.desc && el.classList.contains("selected"));
    });
    placeWrap.appendChild(el);
  });

  // Repas (choix multiple)
  const foodWrap = $("#foodOptions");
  CONFIG.repas.forEach((f) => {
    const el = makeOptionCard(f, () => toggleMulti(el, f, state.repas));
    foodWrap.appendChild(el);
  });

  // Style (choix unique)
  const styleWrap = $("#styleOptions");
  CONFIG.styles.forEach((s) => {
    const el = makeOptionCard(s, () => {
      selectSingle(styleWrap, el);
      state.style = s;
      $("#styleMsg").hidden = false;
    });
    styleWrap.appendChild(el);
  });

  // Transport (choix unique)
  const transportWrap = $("#transportOptions");
  CONFIG.transports.forEach((t) => {
    const el = makeOptionCard(t, () => {
      selectSingle(transportWrap, el);
      state.transport = t;
    });
    transportWrap.appendChild(el);
  });

  // Activités (choix multiple)
  const activityWrap = $("#activityOptions");
  CONFIG.activites.forEach((a) => {
    const el = makeOptionCard(a, () => toggleMulti(el, a, state.activites));
    activityWrap.appendChild(el);
  });
}

function makeOptionCard(label, onClick) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "option-card";
  el.textContent = label;
  el.addEventListener("click", onClick);
  return el;
}

function selectSingle(container, chosenEl) {
  $$(".option-card", container).forEach((c) => c.classList.remove("selected"));
  chosenEl.classList.add("selected");
}

function toggleMulti(el, value, arr) {
  el.classList.toggle("selected");
  const idx = arr.indexOf(value);
  if (el.classList.contains("selected") && idx === -1) arr.push(value);
  if (!el.classList.contains("selected") && idx !== -1) arr.splice(idx, 1);
}

function selectDate(label, el) {
  selectSingle($("#dateOptions"), el);
  if (label.startsWith("Choisis pour moi")) {
    const pick = CONFIG.dates[Math.floor(Math.random() * CONFIG.dates.length)];
    state.date = pick;
  } else {
    state.date = label;
  }
  $("#dateRecap").hidden = false;
  $("#dateRecap").textContent = `Notre date sera donc le : ${state.date} ❤️`;
  $("#continueFromDate").hidden = false;
}

/* ==================================================================
   NAVIGATION ENTRE ÉCRANS + BARRE DE PROGRESSION
   ================================================================== */
function wireNavigation() {
  $$("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = parseInt(btn.getAttribute("data-next"), 10);
      if (btn.id === "promiseYes") state.promise = "Je te le promets ❤️";
      if (btn.id === "promiseMaybe") state.promise = "Peut-être 😏";
      goToScreen(next);
    });
  });
}

function goToScreen(index) {
  const current = $(`.screen.active`);
  const next = $(`#screen-${index}`);
  if (!next) return;

  if (current) {
    current.classList.add("leaving");
    setTimeout(() => {
      current.classList.remove("active", "leaving");
      next.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 260);
  } else {
    next.classList.add("active");
  }

  state.screen = index;
  updateProgress(index);

  if (index === 9) {
    setTimeout(fillRecap, 300);
  }
}

function updateProgress(index) {
  const wrap = $("#progressWrap");
  if (index >= 2 && index <= 9) {
    wrap.hidden = false;
    const pct = Math.min(((index - 1) / 8) * 100, 100);
    $("#progressFill").style.width = pct + "%";
  } else {
    wrap.hidden = true;
  }
}

/* ==================================================================
   RÉCAPITULATIF FINAL
   ================================================================== */
function fillRecap() {
  $("#recapDate").textContent = state.date || "à définir";
  $("#recapPlace").textContent = state.lieux.length ? state.lieux.join(", ") : "surprise ✨";
  $("#recapFood").textContent = state.repas.length ? state.repas.join(", ") : "à définir";
  $("#recapStyle").textContent = state.style || "surprise";
  $("#recapTransport").textContent = state.transport || "à définir";
  $("#recapActivities").textContent = state.activites.length ? state.activites.join(", ") : "on improvise";

  $("#fwDateLine").textContent = `On se voit le ${state.date || "bientôt"} 😏💕`;

  setTimeout(() => {
    $("#fireworksMessage").hidden = false;
    launchFireworks();
    launchConfetti();
  }, 1400);
}

/* ==================================================================
   BOUTONS FINAUX — sauvegarder / recommencer
   ================================================================== */
function wireFinalActions() {
  $("#saveBtn").addEventListener("click", saveProgramme);
  $("#restartBtn").addEventListener("click", restart);
}

function saveProgramme() {
  const lines = [
    `💕 Notre programme de date 💕`,
    ``,
    `📅 Date : ${state.date || "—"}`,
    `📍 Lieu : ${(state.lieux.join(", ")) || "—"}`,
    `🍕 Repas : ${(state.repas.join(", ")) || "—"}`,
    `👗 Style : ${state.style || "—"}`,
    `🚗 Transport : ${state.transport || "—"}`,
    `🎶 Activités : ${(state.activites.join(", ")) || "—"}`,
    ``,
    `${CONFIG.monPrenom} a hâte d'y être ❤️`,
  ].join("\n");

  const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "notre-date.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function restart() {
  state.date = null;
  state.lieux = [];
  state.repas = [];
  state.style = null;
  state.transport = null;
  state.activites = [];
  state.promise = null;

  $$(".option-card").forEach((c) => c.classList.remove("selected"));
  $("#dateRecap").hidden = true;
  $("#continueFromDate").hidden = true;
  $("#beachDesc").hidden = true;
  $("#styleMsg").hidden = true;
  $("#fireworksMessage").hidden = true;
  $("#btnYes0").style.transform = "scale(1)";
  const btnNo = $("#btnNo0");
  btnNo.classList.remove("chaotic");
  btnNo.style.left = "";
  btnNo.style.top = "";
  btnNo.textContent = CONFIG.nonPhrases[0];

  goToScreen(0);
}

/* ==================================================================
   MUSIQUE (activation manuelle uniquement — restrictions mobiles)
   ================================================================== */
function wireMusic() {
  const btn = $("#musicToggle");
  const audio = $("#bgMusic");
  let playing = false;
  btn.addEventListener("click", () => {
    if (!audio.querySelector("source")) {
      btn.textContent = "🎵";
      btn.title = "Ajoute un fichier music.mp3 pour activer le son";
      return;
    }
    playing = !playing;
    if (playing) { audio.play(); btn.textContent = "🔊"; }
    else { audio.pause(); btn.textContent = "🔇"; }
  });
}

/* ==================================================================
   CONFETTIS DOM (légers, pour l'écran final)
   ================================================================== */
function launchConfetti() {
  const layer = $("#confettiLayer");
  const colors = ["#FF6FA5", "#B266FF", "#FF9166", "#FFD166", "#fff"];
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
    piece.style.animationDelay = (Math.random() * 0.6) + "s";
    piece.style.borderRadius = Math.random() > .5 ? "50%" : "2px";
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 4600);
  }
}

/* ==================================================================
   CANVAS — FEU D'ARTIFICE (cœurs + étoiles)
   ================================================================== */
let ctx, canvas, particles = [];

function initCanvas() {
  canvas = $("#fx-canvas");
  ctx = canvas.getContext("2d");
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  requestAnimationFrame(tick);
}

function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function launchFireworks() {
  const shots = 6;
  for (let i = 0; i < shots; i++) {
    setTimeout(() => {
      const x = window.innerWidth * (0.2 + Math.random() * 0.6);
      const y = window.innerHeight * (0.25 + Math.random() * 0.35);
      spawnBurst(x, y);
    }, i * 450);
  }
  // Rafales répétées pendant quelques secondes
  const interval = setInterval(() => {
    const x = window.innerWidth * (0.15 + Math.random() * 0.7);
    const y = window.innerHeight * (0.2 + Math.random() * 0.4);
    spawnBurst(x, y);
  }, 900);
  setTimeout(() => clearInterval(interval), 6000);
}

function spawnBurst(x, y) {
  const palette = ["#FF6FA5", "#B266FF", "#FF9166", "#FFD166", "#ffffff"];
  const shapes = ["heart", "star", "dot"];
  const count = 26;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
    const speed = 2.4 + Math.random() * 2.4;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: 55 + Math.random() * 25,
      color: palette[Math.floor(Math.random() * palette.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      size: 5 + Math.random() * 5,
    });
  }
}

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.life++;
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.045; // gravité légère
    p.vx *= 0.99;
    const alpha = Math.max(0, 1 - p.life / p.maxLife);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.translate(p.x, p.y);

    if (p.shape === "heart") drawHeart(ctx, p.size);
    else if (p.shape === "star") drawStar(ctx, p.size);
    else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  particles = particles.filter((p) => p.life < p.maxLife);
  requestAnimationFrame(tick);
}

function drawHeart(c, size) {
  const s = size / 10;
  c.beginPath();
  c.moveTo(0, 2 * s);
  c.bezierCurveTo(-5 * s, -3 * s, -10 * s, 1 * s, 0, 7 * s);
  c.bezierCurveTo(10 * s, 1 * s, 5 * s, -3 * s, 0, 2 * s);
  c.fill();
}

function drawStar(c, size) {
  const spikes = 5, outer = size / 1.6, inner = outer / 2.2;
  c.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / spikes;
    c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  c.closePath();
  c.fill();
}
