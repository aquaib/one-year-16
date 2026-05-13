const music = document.getElementById("bgMusic");

/* 🎶 música exclusiva */
const track = "music/music4.mp3";

/* ▶️ tocar com fade-in */
function playMusic() {
  music.src = track;
  music.volume = 0;

  music.play().then(() => {
    let vol = 0;
    const fadeIn = setInterval(() => {
      vol += 0.02;
      if (vol >= 0.35) {
        vol = 0.35;
        clearInterval(fadeIn);
      }
      music.volume = vol;
    }, 120);
  }).catch(() => {});
}

/* 🔁 loop suave */
music.addEventListener("ended", () => {
  music.currentTime = 0;
  playMusic();
});

/* 🚀 autoplay mutado */
window.addEventListener("load", () => {
  music.muted = true;
  playMusic();
});

/* 🔊 ativa som no primeiro toque */
document.addEventListener("click", () => {
  if (music.muted) {
    music.muted = false;
  }
}, { once: true });

