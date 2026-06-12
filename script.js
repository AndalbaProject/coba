/* ============================================================
   for you ♡ • interaksi
   Atur isi surat di CONFIG ini lalu simpan.
   ============================================================ */
const CONFIG = {
  // surat (akan diketik perlahan). {name} otomatis diganti nama yang dimasukkan.
  letter:
`Hi {name},"Aku udah lama nyimpan perasaan ini sendiri. Awalnya kupikir perasaan ini bakal hilang seiring waktu, tapi ternyata sampai sekarang masih sama. Aku nggak berharap kamu harus membalas perasaanku, aku cuma nggak mau terus memendam apa yang selama ini ada di hatiku. Aku suka sama kamu.🤍✨`,
};

let userName = "kamu";

/* ============================================================
   CUTE CAT BUILDER — wajah berganti ekspresi dengan cepat
   ============================================================ */
const CAT_BODY = `
  <path class="tail" d="M165 138 C196 138 198 96 180 88 C171 84 166 94 173 100 C184 108 180 128 158 130 Z"
        fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3" stroke-linejoin="round"/>
  <ellipse class="paw pawL" cx="80" cy="165" rx="14" ry="9" fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3"/>
  <ellipse class="paw pawR" cx="120" cy="165" rx="14" ry="9" fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3"/>
  <g class="cat-body" fill="#8ed7ef" stroke="#3a4a7a" stroke-width="3" stroke-linejoin="round">
    <path d="M52 58 L42 14 L90 42 Z"/>
    <path d="M148 58 L158 14 L110 42 Z"/>
    <path d="M100 38 C154 38 174 80 174 112 C174 150 144 166 100 166 C56 166 26 150 26 112 C26 80 46 38 100 38 Z"/>
  </g>
  <path d="M55 52 L49 26 L78 44 Z" fill="#bdeafc"/>
  <path d="M145 52 L151 26 L122 44 Z" fill="#bdeafc"/>
  <g class="whiskers" stroke="#3a4a7a" stroke-width="2" stroke-linecap="round" opacity="0.75">
    <path d="M36 100 h28"/><path d="M34 110 h30"/>
    <path d="M164 100 h-28"/><path d="M166 110 h-30"/>
  </g>`;

const BLUSH = `
  <ellipse cx="62" cy="114" rx="11" ry="6" fill="#f7b7c8" opacity="0.85"/>
  <ellipse cx="138" cy="114" rx="11" ry="6" fill="#f7b7c8" opacity="0.85"/>`;

const STROKE = `fill="none" stroke="#2b3559" stroke-width="3" stroke-linecap="round"`;

const EXPRESSIONS = {
  normal: [
    `<ellipse cx="78" cy="96" rx="6" ry="7" fill="#2b3559"/><ellipse cx="122" cy="96" rx="6" ry="7" fill="#2b3559"/>
     <path d="M86 106 Q100 128 114 106 Q100 114 86 106 Z" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<path d="M70 99 q8 -11 16 0" ${STROKE}/><path d="M114 99 q8 -11 16 0" ${STROKE}/>
     <path d="M88 108 Q100 122 112 108" ${STROKE}/>`,
    `<path d="M72 97 h14" ${STROKE}/><path d="M114 97 h14" ${STROKE}/>
     <ellipse cx="100" cy="114" rx="7" ry="8" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
    `<circle cx="78" cy="96" r="7" fill="#2b3559"/><circle cx="80" cy="93" r="2.4" fill="#fff"/>
     <circle cx="122" cy="96" r="7" fill="#2b3559"/><circle cx="124" cy="93" r="2.4" fill="#fff"/>
     <path d="M84 108 Q100 130 116 108 Q100 116 84 108 Z" fill="#ef6f8e" stroke="#3a4a7a" stroke-width="2"/>`,
  ],
};

function buildCat(mood) {
  const faces = (EXPRESSIONS[mood] || EXPRESSIONS.normal)
    .map((f) => `<g class="face">${f}</g>`)
    .join("");
  return `<svg class="cat" viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${CAT_BODY}${BLUSH}
    <g class="faces">${faces}</g>
  </svg>`;
}

document.querySelectorAll(".cat-wrap[data-cat]").forEach((wrap) => {
  wrap.insertAdjacentHTML("afterbegin", buildCat(wrap.dataset.cat));
});

/* tap kucing -> mantul */
document.addEventListener("click", (e) => {
  const cat = e.target.closest(".cat");
  if (!cat) return;
  cat.classList.remove("boing");
  void cat.offsetWidth;
  cat.classList.add("boing");
  spawnHearts(6);
  setTimeout(() => cat.classList.remove("boing"), 560);
});

/* ============================================================
   screen navigation
   ============================================================ */
const screens = document.querySelectorAll(".screen");
let letterTyped = false;

function showScreen(id) {
  screens.forEach((s) => s.classList.toggle("active", s.dataset.screen === id));
  spawnHearts(8);
  if (id === "letter") {
    tryPlayMusic();
    typeLetter();
  }
  if (id === "name") resetEnvelope();
}

document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.go));
});

/* ---------- 1. name ---------- */
const nameInput = document.getElementById("nameInput");
const nameBtn = document.getElementById("nameBtn");

function submitName() {
  const val = nameInput.value.trim();
  userName = val || "kamu";
  document.getElementById("envName").textContent = userName;
  document.getElementById("letterName").textContent = userName;
  spawnHearts(16);
  showScreen("envelope");
}
nameBtn.addEventListener("click", submitName);
nameInput.addEventListener("keydown", (e) => { if (e.key === "Enter") submitName(); });

/* ---------- 2. envelope ---------- */
const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");

function resetEnvelope() {
  envelope.classList.remove("open");
  openBtn.disabled = false;
}
openBtn.addEventListener("click", () => {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  openBtn.disabled = true;
  spawnHearts(20);
  setTimeout(() => showScreen("letter"), 1500);
});

/* ---------- 3. typing letter ---------- */
const letterEl = document.getElementById("letterText");
function typeLetter() {
  if (letterTyped) return;
  letterTyped = true;
  const text = CONFIG.letter.replace(/\{name\}/g, userName);
  letterEl.textContent = "";
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  letterEl.after(cursor);

  let i = 0;
  (function step() {
    if (i <= text.length) {
      letterEl.textContent = text.slice(0, i);
      i++;
      setTimeout(step, 28);
    } else {
      cursor.remove();
      spawnHearts(24);
    }
  })();
}

/* ---------- background music ---------- */
const bgm = document.getElementById("bgm");
const musicToggle = document.getElementById("musicToggle");

function tryPlayMusic() {
  bgm.volume = 0.5;
  bgm.play().then(() => musicToggle.classList.add("playing")).catch(() => {});
}
musicToggle.addEventListener("click", () => {
  if (bgm.paused) {
    bgm.play().then(() => musicToggle.classList.add("playing")).catch(() => {});
  } else {
    bgm.pause();
    musicToggle.classList.remove("playing");
  }
});

/* ---------- floating hearts ---------- */
const heartsBg = document.getElementById("heartsBg");
const HEART_EMOJI = ["💙", "🩵", "🤍", "💛", "⭐"];

function spawnHearts(count) {
  for (let n = 0; n < count; n++) {
    const h = document.createElement("span");
    h.className = "fh";
    h.textContent = HEART_EMOJI[(Math.random() * HEART_EMOJI.length) | 0];
    h.style.left = Math.random() * 100 + "%";
    h.style.bottom = "-30px";
    h.style.fontSize = 16 + Math.random() * 18 + "px";
    h.style.animationDuration = 4 + Math.random() * 4 + "s";
    heartsBg.appendChild(h);
    setTimeout(() => h.remove(), 8500);
  }
}

setInterval(() => spawnHearts(2), 2200);
spawnHearts(6);
