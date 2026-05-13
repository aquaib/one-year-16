const stories = document.getElementById("stories");
const slides = document.querySelectorAll(".story");
const progressContainer = document.getElementById("progress");

let current = 0;
    let isAnimating = false;
/* ===================== */
/* 📊 BARRAS (manual) */
/* ===================== */

slides.forEach(() => {
  const bar = document.createElement("div");
  bar.classList.add("bar");

  const fill = document.createElement("div");
  fill.classList.add("fill");

  bar.appendChild(fill);
  progressContainer.appendChild(bar);
});

/* ===================== */
/* 🎯 NAVEGAÇÃO */
/* ===================== */

function goTo(index) {

  if (isAnimating) return;

  if (index < 0 || index >= slides.length) return;

  isAnimating = true;

  current = index;

  stories.scrollTo({
    left: slides[index].offsetLeft,
    behavior: "smooth"
  });

  updateBars();

  setTimeout(() => {
    isAnimating = false;
  }, 400);
}

/* ===================== */
/* 📊 ATUALIZA BARRAS */
/* ===================== */

function updateBars() {
  document.querySelectorAll(".fill").forEach((f, i) => {
    f.style.transition = "none";
    f.style.width = i <= current ? "100%" : "0%";
  });
}

/* ===================== */
/* ⬅️➡️ BOTÕES */
/* ===================== */

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

if (prevBtn && nextBtn) {
  prevBtn.onclick = () => goTo(current - 1);
  nextBtn.onclick = () => goTo(current + 1);
}

/* ===================== */
/* 📱 SWIPE */
/* ===================== */

let startX = 0;

stories.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

stories.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;
  let diff = startX - endX;

  if (diff > 50) goTo(current + 1);
  if (diff < -50) goTo(current - 1);
});

/* 🚀 inicia */
goTo(0);



/* ===================== */
/* 🎵 MÚSICA */
/* ===================== */

const music = document.getElementById("bgMusic");

const playlist = [
  "music/music1.mp3",
  "music/music2.mp3",
  "music/music3.mp3"
];

let currentTrack = 0;

function playMusic() {
  music.src = playlist[currentTrack];
  music.volume = 0;

  music.play().then(() => {
    let vol = 0;
    const fadeIn = setInterval(() => {
      vol += 0.02;
      if (vol >= 0.3) {
        vol = 0.3;
        clearInterval(fadeIn);
      }
      music.volume = vol;
    }, 100);
  }).catch(() => {});
}

music.addEventListener("ended", () => {
  currentTrack = (currentTrack + 1) % playlist.length;
  playMusic();
});

/* 🎯 inicia música no primeiro toque */
document.addEventListener("click", () => {
  if (!music.src) {
    music.muted = false;
    playMusic();
  }
}, { once: true });