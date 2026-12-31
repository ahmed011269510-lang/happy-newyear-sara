// ================= CONFIGURATION =================
// 1. Unlock countdown (when the site opens)
const UNLOCK_DATE = new Date("2026-01-01T00:00:00").getTime();

// 2. Together counter (how long you've been together)
const TOGETHER_SINCE = new Date("2025-12-12T00:00:00").getTime();

const CORRECT_PASSWORD = "1111";
// =================================================

const countdownScreen = document.getElementById("countdown-screen");
const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");

let snowStarted = false;
let unlockedByDate = false;

function updateUnlockCountdown() {
  const diff = UNLOCK_DATE - Date.now();

  if (diff <= 0) {
    if (!unlockedByDate) {
      unlockedByDate = true;
      countdownScreen.style.opacity = "0";
      setTimeout(() => {
        countdownScreen.classList.add("hidden-screen");
        lockScreen.classList.remove("hidden-screen");
      }, 450);
    }
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
}

function updateTogetherCounter() {
  const now = new Date();
  const start = new Date(TOGETHER_SINCE);

  let months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());

  let anchor = new Date(start);
  anchor.setMonth(start.getMonth() + months);

  if (anchor > now) {
    months--;
    anchor = new Date(start);
    anchor.setMonth(start.getMonth() + months);
  }

  const diff = Math.max(0, now.getTime() - anchor.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("t-months").textContent = Math.max(0, months);
  document.getElementById("t-days").textContent = days;
  document.getElementById("t-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("t-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("t-secs").textContent = String(secs).padStart(2, "0");
}

updateUnlockCountdown();
updateTogetherCounter();
setInterval(updateUnlockCountdown, 1000);
setInterval(updateTogetherCounter, 1000);

// Stylish visible 4-box password input
const passwordInput = document.getElementById("password-input");
const pinWrap = document.getElementById("pin-wrap");
const pinBoxes = document.querySelectorAll(".pin-box");
const unlockBtn = document.getElementById("unlock-btn");
const errorMsg = document.getElementById("error-msg");

function syncPinBoxes() {
  const val = passwordInput.value.slice(0, 4);
  pinBoxes.forEach((box, idx) => {
    const ch = val[idx] || "";
    box.textContent = ch;
    box.classList.toggle("filled", Boolean(ch));
  });
}

pinWrap.addEventListener("click", () => passwordInput.focus());
passwordInput.addEventListener("input", () => {
  errorMsg.style.opacity = "0";
  syncPinBoxes();
});

function checkPassword() {
  if (passwordInput.value.trim() === CORRECT_PASSWORD) {
    lockScreen.classList.add("unlocked");
    setTimeout(() => {
      lockScreen.classList.add("hidden-screen");
      mainContent.classList.add("visible");
      if (!snowStarted) {
        startSnow();
        snowStarted = true;
      }
    }, 600);
  } else {
    pinWrap.classList.add("shake");
    errorMsg.style.opacity = "1";
    setTimeout(() => pinWrap.classList.remove("shake"), 400);
  }
}

unlockBtn.addEventListener("click", checkPassword);
passwordInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") checkPassword();
});

// Spinning vinyl music player (n.mp3)
const vinylPlayer = document.getElementById("vinyl-player");
const vinylDisc = document.getElementById("vinyl-disc");
const playStatus = document.getElementById("play-status");
const musicHint = document.getElementById("music-hint");
const bgMusic = document.getElementById("bg-music");
let isPlaying = false;

vinylPlayer.addEventListener("click", () => {
  isPlaying = !isPlaying;
  if (isPlaying) {
    vinylDisc.classList.add("playing");
    playStatus.textContent = "❚❚";
    musicHint.textContent = "Playing n.mp3...";
    bgMusic.play().catch(() => {
      musicHint.textContent = "Tap again to play";
    });
  } else {
    vinylDisc.classList.remove("playing");
    playStatus.textContent = "▶";
    musicHint.textContent = "Paused";
    bgMusic.pause();
  }
});

// Gift box secret message
const giftBox = document.getElementById("gift-box");
const giftBoxArt = document.getElementById("gift-box-art");
const secretLetter = document.getElementById("secret-letter");
const tapHint = document.getElementById("tap-hint");

giftBox.addEventListener("click", () => {
  secretLetter.classList.add("revealed");
  giftBoxArt.classList.add("opened");
  tapHint.textContent = "OPENED ❤️";
  secretLetter.scrollIntoView({ behavior: "smooth", block: "center" });
});

// Final question page
const questionPage = document.getElementById("question-page");
document.getElementById("open-question-btn").addEventListener("click", () => {
  questionPage.classList.add("active");
});
document.getElementById("back-main-btn").addEventListener("click", () => {
  questionPage.classList.remove("active");
});

// Dodging button
const noBtn = document.getElementById("no-btn");
const yesBtn = document.getElementById("yes-btn");
const choiceZone = document.getElementById("choice-zone");
const meterValue = document.getElementById("meter-value");
const meterFill = document.getElementById("meter-fill");
const questionLine = document.getElementById("question-line");
const finalPact = document.getElementById("final-pact");

let dodgeCount = 0;
const dodgeLines = [
  "Nice try, (name) — try the gold button.",
  "That button is not allowed in 2027.",
  "Still waiting for your yes."
];

function dodgeNoButton(e) {
  if (e) e.preventDefault();
  dodgeCount++;

  questionLine.textContent = dodgeLines[Math.min(dodgeCount - 1, dodgeLines.length - 1)];

  const warmth = Math.min(25 + dodgeCount * 25, 100);
  meterValue.textContent = warmth + "%";
  meterFill.style.width = warmth + "%";

  yesBtn.style.transform = `scale(${1 + Math.min(dodgeCount * 0.05, 0.2)})`;

  noBtn.style.position = "fixed";
  const pad = 20;
  const maxX = Math.max(pad, window.innerWidth - noBtn.offsetWidth - pad);
  const maxY = Math.max(pad, window.innerHeight - noBtn.offsetHeight - pad);

  noBtn.style.left = Math.floor(Math.random() * (maxX - pad) + pad) + "px";
  noBtn.style.top = Math.floor(Math.random() * (maxY - pad) + pad) + "px";
}

noBtn.addEventListener("mouseenter", dodgeNoButton);
noBtn.addEventListener("click", dodgeNoButton);
noBtn.addEventListener("touchstart", dodgeNoButton, { passive: false });

yesBtn.addEventListener("click", () => {
  meterValue.textContent = "100%";
  meterFill.style.width = "100%";
  choiceZone.classList.add("hidden");
  noBtn.style.display = "none";
  finalPact.classList.remove("hidden");
  spawnHearts();
});

// Subtle gold snow & celebration hearts
function startSnow() {
  const flakes = ["❄", "✦", "•"];
  for (let i = 0; i < 22; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.textContent = flakes[i % flakes.length];
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.animationDuration = (Math.random() * 5 + 6) + "s";
    flake.style.animationDelay = (Math.random() * 5) + "s";
    flake.style.fontSize = (Math.random() * 9 + 11) + "px";
    document.body.appendChild(flake);
  }
}

function spawnHearts() {
  const icons = ["🤍", "✨", "💛", "❤️"];
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = icons[Math.floor(Math.random() * icons.length)];
    heart.style.left = Math.random() * 94 + "vw";
    heart.style.animationDuration = (2.4 + Math.random() * 2) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4800);
  }
}
