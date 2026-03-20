const loader = document.getElementById("loader");
const welcomePopup = document.getElementById("welcomePopup");
const popupNameInput = document.getElementById("popupNameInput");
const startExperienceBtn = document.getElementById("startExperienceBtn");

const typingText = document.getElementById("typingText");
const visitorName = document.getElementById("visitorName");
const generateBtn = document.getElementById("generateBtn");
const personalGreeting = document.getElementById("personalGreeting");
const copyBtn = document.getElementById("copyBtn");
const shareBtn = document.getElementById("shareBtn");
const whatsappBtn = document.getElementById("whatsappBtn");
const randomBtn = document.getElementById("randomBtn");
const saveImageBtn = document.getElementById("saveImageBtn");
const audioBtn = document.getElementById("audioBtn");
const takbirAudio = document.getElementById("takbirAudio");
const autoplayHint = document.getElementById("autoplayHint");
const royalName = document.getElementById("royalName");
const customMessage = document.getElementById("customMessage");
const moodSelect = document.getElementById("moodSelect");
const saveFavoriteBtn = document.getElementById("saveFavoriteBtn");
const clearFavoritesBtn = document.getElementById("clearFavoritesBtn");
const favoriteList = document.getElementById("favoriteList");
const themeButtons = document.querySelectorAll(".theme-btn");


const typingWords = [
  "Wishing you a blessed Eid ✨",
  "May God accept your good deeds 🤍",
  "Happy Eid to you 🌙",
  "Joy, health, and happiness 🎉"
];

const greetings = [
  "Eid Mubarak, may God accept from you and fill your days with joy and peace.",
  "Wishing you well every year, may God bring it back with health, sustenance, and happiness.",
  "Happy Eid al-Fitr, may it be a day of goodness, blessing, and joy for you and your family.",
  "I pray God fills your heart with light and joy on this blessed Eid.",
  "May God accept your worship and grant you lasting joy this Eid.",
  "Happy Eid to you; may your coming days be more beautiful than you wish.",
  "May this Eid be the start of goodness, peace, success, and happiness for you."
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let audioPlaying = false;
let autoplayBlocked = false;
let currentVisitorName = "The Honoured One";

const sections = ['hero', 'cards', 'duas'];
let currentSectionIndex = 0;

function scrollToSection(index) {
  const section = document.getElementById(sections[index]);
  section.scrollIntoView({ behavior: 'smooth' });
}

let startX = 0;
let startY = 0;

document.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
  const endX = e.changedTouches[0].clientX;
  const endY = e.changedTouches[0].clientY;
  const deltaX = endX - startX;
  const deltaY = endY - startY;
  if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) { // horizontal swipe
    if (deltaX > 0) { // swipe right, prev section
      currentSectionIndex = Math.max(0, currentSectionIndex - 1);
    } else { // swipe left, next section
      currentSectionIndex = Math.min(sections.length - 1, currentSectionIndex + 1);
    }
    scrollToSection(currentSectionIndex);
  }
});

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  sections.forEach((id, index) => {
    const el = document.getElementById(id);
    if (el.offsetTop <= scrollY + 100 && el.offsetTop + el.offsetHeight > scrollY + 100) {
      currentSectionIndex = index;
    }
  });
});

/* Loader then popup */
window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hide");
    welcomePopup.classList.add("show");
    launchConfettiBurst();
    tryAutoPlay();
  }, 1700);
});

/* Typing */
function runTyping() {
  const currentWord = typingWords[wordIndex];
  typingText.textContent = currentWord.substring(0, charIndex);

  if (!isDeleting) {
    charIndex++;
    if (charIndex > currentWord.length) {
      isDeleting = true;
      setTimeout(runTyping, 1200);
      return;
    }
  } else {
    charIndex--;
    if (charIndex < 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
      charIndex = 0;
    }
  }

  setTimeout(runTyping, isDeleting ? 40 : 85);
}
runTyping();

/* Greeting */
function createGreeting(name) {
  const value = name.trim();
  const randomText = greetings[Math.floor(Math.random() * greetings.length)];

  if (value) {
    currentVisitorName = value;
    royalName.textContent = value;
    visitorName.value = value;
    popupNameInput.value = value;
    personalGreeting.textContent = randomText;
  } else {
    currentVisitorName = "The Honoured One";
    royalName.textContent = "The Honored One";
    personalGreeting.textContent = "Happy Eid to you all, may God accept our and your righteous deeds.";
  }
}

generateBtn.addEventListener("click", () => {
  createGreeting(visitorName.value);
  launchConfettiBurst();
});

randomBtn.addEventListener("click", () => {
  const randomText = greetings[Math.floor(Math.random() * greetings.length)];
  personalGreeting.textContent = randomText;
  launchConfettiBurst();
});

/* Popup start */
startExperienceBtn.addEventListener("click", async () => {
  createGreeting(popupNameInput.value);
  welcomePopup.classList.remove("show");
  await playTakbir();
  launchConfettiBurst();
});

/* Buttons */
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(personalGreeting.textContent);
    flashBtn(copyBtn, "Copied ✅", "Copy greeting");
  } catch {
    flashBtn(copyBtn, "Copy failed", "Copy greeting");
  }
});

shareBtn.addEventListener("click", async () => {
  const data = {
    title: "عيد فطر سعيد",
    text: personalGreeting.textContent,
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(data);
      flashBtn(shareBtn, "Shared ✅", "Share");
    } else {
      await navigator.clipboard.writeText(`${personalGreeting.textContent}\n${window.location.href}`);
      flashBtn(shareBtn, "Link copied ✅", "Share");
    }
  } catch {
    flashBtn(shareBtn, "لم تتم الShare", "Share");
  }
});

whatsappBtn.addEventListener("click", () => {
  const msg = encodeURIComponent(`${personalGreeting.textContent}\n${window.location.href}`);
  window.open(`https://wa.me/?text=${msg}`, "_blank");
});

function flashBtn(button, temp, original) {
  button.textContent = temp;
  setTimeout(() => {
    button.textContent = original;
  }, 1700);
}

/* Save as PNG */
saveImageBtn.addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
  gradient.addColorStop(0, "#07111f");
  gradient.addColorStop(0.5, "#0b1d31");
  gradient.addColorStop(1, "#122945");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  /* soft glow */
  ctx.beginPath();
  ctx.fillStyle = "rgba(255, 209, 102, 0.16)";
  ctx.arc(980, 120, 140, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.arc(180, 520, 120, 0, Math.PI * 2);
  ctx.fill();

  /* moon */
  ctx.beginPath();
  ctx.fillStyle = "#ffe8a3";
  ctx.arc(180, 120, 55, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.fillStyle = "#0b1d31";
  ctx.arc(205, 110, 55, 0, Math.PI * 2);
  ctx.fill();

  /* card */
  roundRect(ctx, 120, 140, 960, 350, 28, "rgba(255,255,255,0.08)", "rgba(255,255,255,0.15)");

  ctx.direction = "rtl";
  ctx.textAlign = "center";

  ctx.fillStyle = "#ffd166";
  ctx.font = "bold 28px Tahoma";
  ctx.fillText("🌙 Blessed Eid al-Fitr", 600, 200);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 54px Tahoma";
  ctx.fillText("Eid Mubarak", 600, 270);

  ctx.fillStyle = "#ffd166";
  ctx.font = "bold 34px Tahoma";
  ctx.fillText(currentVisitorName, 600, 325);

  wrapText(
    ctx,
    personalGreeting.textContent,
    600,
    385,
    760,
    48,
    "28px Tahoma",
    "#f8fbff"
  );

  ctx.fillStyle = "#ffd166";
  ctx.font = "bold 24px Tahoma";
  ctx.fillText("By Shreyas Katti", 600, 470);

  const link = document.createElement("a");
  link.download = "eid-greeting.png";
  link.href = canvas.toDataURL("image/png");
  link.click();

  flashBtn(saveImageBtn, "Saved ✅", "Save PNG");
});

function roundRect(ctx, x, y, width, height, radius, fillColor, strokeColor) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, font, color) {
  ctx.font = font;
  ctx.fillStyle = color;
  const words = text.split(" ");
  let line = "";
  let lines = [];

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;

    if (testWidth > maxWidth && n > 0) {
      lines.push(line);
      line = words[n] + " ";
    } else {
      line = testLine;
    }
  }

  lines.push(line);

  lines.forEach((ln, index) => {
    ctx.fillText(ln.trim(), x, y + index * lineHeight);
  });
}

/* Audio */
async function playTakbir() {
  try {
    takbirAudio.volume = 0.7;
    await takbirAudio.play();
    audioPlaying = true;
    autoplayBlocked = false;
    autoplayHint.classList.add("hidden");
    audioBtn.textContent = "Stop Takbir";
  } catch {
    autoplayBlocked = true;
    audioPlaying = false;
    autoplayHint.classList.remove("hidden");
    audioBtn.textContent = "Play Takbir";
  }
}

function stopTakbir() {
  takbirAudio.pause();
  takbirAudio.currentTime = 0;
  audioPlaying = false;
  audioBtn.textContent = "Play Takbir";
}

function tryAutoPlay() {
  playTakbir();
}

audioBtn.addEventListener("click", async () => {
  if (audioPlaying) {
    stopTakbir();
  } else {
    await playTakbir();
  }
});

/* fallback first interaction */
function unlockAudioOnce() {
  if (autoplayBlocked && !audioPlaying) {
    playTakbir();
  }
}
document.addEventListener("click", unlockAudioOnce, { once: true });
document.addEventListener("touchstart", unlockAudioOnce, { once: true });

/* Copy greeting cards */
document.querySelectorAll(".card-copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.text);
      const old = btn.textContent;
      btn.textContent = "Copied ✅";
      setTimeout(() => {
        btn.textContent = old;
      }, 1500);
    } catch {
      btn.textContent = "Copy failed";
      setTimeout(() => {
        btn.textContent = "نسخ";
      }, 1500);
    }
  });
});

/* FX Canvas */
const fxCanvas = document.getElementById("fxCanvas");
const ctx = fxCanvas.getContext("2d");
let particles = [];
let confetti = [];

function resizeCanvas() {
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createStars() {
  particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * fxCanvas.width,
      y: Math.random() * fxCanvas.height,
      r: Math.random() * 1.8 + 0.4,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005
    });
  }
}
createStars();

function launchConfettiBurst() {
  for (let i = 0; i < 100; i++) {
    confetti.push({
      x: Math.random() * fxCanvas.width,
      y: -20,
      size: Math.random() * 7 + 3,
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 8 - 4,
      color: ["#ffd166", "#ffffff", "#ffefb0", "#d4af37"][Math.floor(Math.random() * 4)]
    });
  }
}

function drawFX() {
  ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

  for (const p of particles) {
    p.alpha += p.speed;
    if (p.alpha >= 1 || p.alpha <= 0.15) {
      p.speed *= -1;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,245,200,${p.alpha})`;
    ctx.fill();
  }

  confetti.forEach((p, index) => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotationSpeed;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
    ctx.restore();

    if (p.y > fxCanvas.height + 20) {
      confetti.splice(index, 1);
    }
  });

  requestAnimationFrame(drawFX);
}
drawFX();