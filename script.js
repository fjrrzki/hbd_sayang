/* ============================================================
   BIRTHDAY WEBSITE - JavaScript
   ============================================================ */

// ===== CONFIG =====
const PARTNER_NAME = "Sayang"; // Ganti nama pacar di sini
const TOGETHER_SINCE = new Date("2026-03-30"); // Ganti tanggal jadian
const PHOTOS = [
  { src: "img/foto1.jpeg", caption: "Banyak gaya banget 💕" },
  { src: "img/foto2.jpeg", caption: "senyumnya ga ada obat 🌹" },
  { src: "img/foto3.jpeg", caption: "Senyumnya jangan manis-manis napa ✨" },
  { src: "img/foto4.jpeg", caption: "Ini si salah satu foto favorit aku 💖" },
  { src: "img/foto5.jpeg", caption: "Lucuu amatt 😊" },
  { src: "img/foto6.jpeg", caption: "Tiap foto ada aja ceritanya 🌟" },
  { src: "img/foto7.jpeg", caption: "Aku suka banget si sama foto ini 💫" },
  { src: "img/foto8.jpeg", caption: "Kamu cantik banget di sini 🌸" },
  { src: "img/foto9.jpeg", caption: "Beruntung banget bisa sama kamu 💝" },
  { src: "img/foto10.jpeg", caption: "Pamer Idung 🎀" },
  { src: "img/foto11.jpeg", caption: "Sama kamu rasanya nyaman banget 🏡" },
  { src: "img/foto12.jpeg", caption: "Semoga bisa terus bareng ya 💞" },
];

let currentLightboxIndex = 0;
let musicPlaying = false;
let audioCtx = null;
const bgMusic = new Audio("hanya_untukmu.mp3");
bgMusic.loop = true;

// ===== LOADING SCREEN =====
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading-screen").classList.add("hide");
    initParticles();
    initScrollAnimations();
    startCounterAnimation();
  }, 2200);
});

// ===== TYPED NAME EFFECT =====
function typeName(name, el) {
  let i = 0;
  el.textContent = "";
  const interval = setInterval(() => {
    el.textContent += name[i];
    i++;
    if (i >= name.length) clearInterval(interval);
  }, 100);
}

// ===== ENVELOPE OPEN =====
function openEnvelope() {
  const envelope = document.getElementById("envelope");
  const letter = document.getElementById("letter");
  envelope.style.display = "none";
  letter.classList.add("show");
  setTimeout(() => typeName(PARTNER_NAME, document.getElementById("typed-name")), 400);
  createHeartBurst(envelope);

  if (!musicPlaying) {
    toggleMusic();
  }
}

function scrollToNext() {
  document.getElementById("wish-section").scrollIntoView({ behavior: "smooth" });
}

// ===== PARTICLES =====
const EMOJIS = ["💕", "❤️", "🌹", "✨", "💫", "🌸", "💖", "⭐", "🎀", "💝"];
function initParticles() {
  const container = document.getElementById("particles-container");
  for (let i = 0; i < 18; i++) {
    createParticle(container, i * 400);
  }
}

function createParticle(container, delay) {
  const p = document.createElement("div");
  p.className = "particle";
  p.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = (8 + Math.random() * 12) + "s";
  p.style.animationDelay = delay + "ms";
  p.style.fontSize = (0.8 + Math.random() * 1.2) + "rem";
  container.appendChild(p);
  p.addEventListener("animationend", () => {
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDelay = "0ms";
  });
}

// ===== HEART BURST =====
function createHeartBurst(el) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.textContent = ["💕", "❤️", "🌹", "✨"][Math.floor(Math.random() * 4)];
    heart.style.cssText = `
      position: fixed; left: ${cx}px; top: ${cy}px;
      font-size: ${0.8 + Math.random() * 1.5}rem;
      pointer-events: none; z-index: 9999;
      transition: all ${0.8 + Math.random() * 0.8}s ease-out;
      opacity: 1;
    `;
    document.body.appendChild(heart);
    setTimeout(() => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 150;
      heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
      heart.style.opacity = "0";
    }, 10);
    setTimeout(() => heart.remove(), 1600);
  }
}

// ===== LIGHTBOX =====
function openLightbox(src, index) {
  currentLightboxIndex = index - 1;
  const lb = document.getElementById("lightbox");
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox-caption").textContent = PHOTOS[currentLightboxIndex].caption;
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}

function closeLightboxOutside(e) {
  if (e.target === document.getElementById("lightbox")) closeLightbox();
}

function changeLightbox(dir) {
  currentLightboxIndex = (currentLightboxIndex + dir + PHOTOS.length) % PHOTOS.length;
  const photo = PHOTOS[currentLightboxIndex];
  const img = document.getElementById("lightbox-img");
  img.style.opacity = "0";
  img.style.transform = "scale(0.95)";
  setTimeout(() => {
    img.src = photo.src;
    document.getElementById("lightbox-caption").textContent = photo.caption;
    img.style.opacity = "1";
    img.style.transform = "scale(1)";
  }, 200);
  img.style.transition = "opacity 0.3s, transform 0.3s";
}

// Keyboard navigation for lightbox
document.addEventListener("keydown", (e) => {
  const lb = document.getElementById("lightbox");
  if (!lb.classList.contains("open")) return;
  if (e.key === "ArrowRight") changeLightbox(1);
  if (e.key === "ArrowLeft") changeLightbox(-1);
  if (e.key === "Escape") closeLightbox();
});

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".wish-card").forEach((el, i) => {
    const delay = parseInt(el.dataset.delay) || i * 150;
    el.style.transitionDelay = delay + "ms";
    observer.observe(el);
  });

  document.querySelectorAll(".promise-item, .reason-card").forEach(el => {
    observer.observe(el);
  });
}

// ===== TOGETHER COUNTER =====
function startCounterAnimation() {
  function update() {
    const now = new Date();
    const diff = now - TOGETHER_SINCE;
    const totalSecs = Math.floor(diff / 1000);
    const secs = totalSecs % 60;
    const mins = Math.floor(totalSecs / 60) % 60;
    const hours = Math.floor(totalSecs / 3600) % 24;
    const days = Math.floor(totalSecs / 86400);

    animateNumber("days-count", days);
    document.getElementById("hours-count").textContent = String(hours).padStart(2, "0");
    document.getElementById("mins-count").textContent = String(mins).padStart(2, "0");
    document.getElementById("secs-count").textContent = String(secs).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

let prevDays = 0;
function animateNumber(id, target) {
  if (prevDays === target) return;
  prevDays = target;
  const el = document.getElementById(id);
  el.style.transform = "scale(1.2)";
  el.style.color = "#ffb3cc";
  el.textContent = target;
  setTimeout(() => {
    el.style.transform = "scale(1)";
    el.style.color = "";
  }, 300);
}

// ===== CONFETTI =====
function launchConfetti() {
  // Blow out candles
  document.querySelectorAll(".flame").forEach(f => f.classList.add("out"));

  // Confetti burst
  const colors = ["#ff6b9d", "#c9184a", "#f7c59f", "#9d4edd", "#ffcc00", "#fff"];
  for (let i = 0; i < 120; i++) {
    setTimeout(() => {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.left = Math.random() * 100 + "vw";
      el.style.top = "-20px";
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      el.style.animationDuration = (2 + Math.random() * 2) + "s";
      el.style.animationDelay = (Math.random() * 0.5) + "s";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4500);
    }, Math.random() * 500);
  }

  // Show fireworks text
  const fw = document.getElementById("fireworks");
  const texts = ["🎉", "🎊", "💕", "✨", "🎂"];
  for (let i = 0; i < 15; i++) {
    const t = document.createElement("div");
    t.textContent = texts[Math.floor(Math.random() * texts.length)];
    t.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      font-size: ${1 + Math.random() * 2}rem;
      animation: floatUp 2s ease-out forwards;
      pointer-events: none;
    `;
    fw.appendChild(t);
    setTimeout(() => t.remove(), 2500);
  }

  // Relight candles after 5s
  setTimeout(() => {
    document.querySelectorAll(".flame").forEach(f => f.classList.remove("out"));
  }, 5000);

  playBirthdaySoundEffect();
}

// ===== SIMPLE SOUND EFFECT =====
function playBirthdaySoundEffect() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523, 523, 587, 523, 698, 659, 523, 523, 587, 523, 784, 698];
    const durations = [0.25, 0.25, 0.5, 0.5, 0.5, 1, 0.25, 0.25, 0.5, 0.5, 0.5, 1];
    let time = audioCtx.currentTime;
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.setValueAtTime(0.3, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + durations[i]);
      osc.start(time); osc.stop(time + durations[i]);
      time += durations[i];
    });
  } catch (e) { }
}

// ===== MUSIC TOGGLE =====
function toggleMusic() {
  const btn = document.getElementById("music-btn");
  const label = document.getElementById("music-label");
  const icon = document.getElementById("music-icon");

  if (!musicPlaying) {
    musicPlaying = true;
    bgMusic.play().catch(e => console.log("Audio play failed:", e));
    icon.textContent = "⏸";
    label.textContent = "Playing...";
    btn.style.animation = "pulseEnvelope 1.5s ease-in-out infinite";
  } else {
    musicPlaying = false;
    bgMusic.pause();
    icon.textContent = "🎵";
    label.textContent = "Play Musik";
    btn.style.animation = "none";
  }
}

// ===== STAR CURSOR TRAIL =====
document.addEventListener("mousemove", (e) => {
  if (Math.random() > 0.7) {
    const star = document.createElement("div");
    star.textContent = ["✨", "💫", "🌸"][Math.floor(Math.random() * 3)];
    star.style.cssText = `
      position: fixed; left: ${e.clientX}px; top: ${e.clientY}px;
      font-size: 1rem; pointer-events: none; z-index: 9997;
      transition: all 0.8s ease-out; opacity: 1;
    `;
    document.body.appendChild(star);
    setTimeout(() => {
      star.style.transform = `translate(${(Math.random() - 0.5) * 60}px, -40px)`;
      star.style.opacity = "0";
    }, 10);
    setTimeout(() => star.remove(), 850);
  }
});
