// 🔘 Éléments
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const questionPage = document.getElementById("questionPage");
const yesPage = document.getElementById("yesPage");
const music = document.getElementById("loveMusic");

// 🎆 Canvas
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* 😈 Bouton NON qui fuit */
function moveNoButton() {
  const x = Math.random() * 200;
  const y = Math.random() * 100;
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

// PC + téléphone
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

/* 💖 Bouton OUI */
yesBtn.addEventListener("click", () => {
  // Changer de page
  questionPage.classList.add("hidden");
  yesPage.classList.remove("hidden");

  // 🎵 Musique
  music.volume = 0.4;
  music.play();

  // 🎆 Feux d’artifice
  startFireworks();
});

/* 🎆 Lancer feux d’artifice */
function startFireworks() {
  setInterval(() => {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height / 2;
    createFirework(x, y);
  }, 400);
}

/* 💥 Un feu */
function createFirework(x, y) {
  for (let i = 0; i < 30; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 2;

    let px = x;
    let py = y;
    let alpha = 1;

    const dx = Math.cos(angle) * speed;
    const dy = Math.sin(angle) * speed;

    const interval = setInterval(() => {
      ctx.fillStyle = `rgba(255,105,180,${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();

      px += dx;
      py += dy;
      alpha -= 0.03;

      if (alpha <= 0) clearInterval(interval);
    }, 16);
  }
}

/* 📱 Resize écran */
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
