const loader = document.getElementById("loader");
const scanStatus = document.getElementById("scanStatus");
const scanBar = document.getElementById("scanBar");
const profileGate = document.getElementById("profileGate");
const profileLogin = document.getElementById("profileLogin");
const profileLoginButton = document.getElementById("profileLoginButton");
const typewriter = document.getElementById("typewriter");
const startJourney = document.getElementById("startJourney");
const memoryBoard = document.getElementById("memoryBoard");
const memoryDisplay = document.getElementById("memoryDisplay");
const surpriseButton = document.getElementById("surpriseButton");
const foreverMessage = document.getElementById("foreverMessage");
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

const welcomeText =
  "Welcome to a tiny universe made just for you, Piruu. Every sparkle here is a reminder that four years with you has been my favorite story.";

const particles = [];
const colors = ["#ff7ab8", "#a78bfa", "#ffd6a5", "#ffffff"];
let typeIndex = 0;
let heartTimer;
let profileUnlocked = false;

const scanSteps = [
  { text: "Initiating private profile...", progress: 14, delay: 720 },
  { text: "Loading secret birthday archive...", progress: 32, delay: 760 },
  { text: "Searching 8 billion people...", progress: 58, delay: 1080 },
  { text: "Finding the prettiest girl...", progress: 76, delay: 820 },
  { text: "Perfect match found.", progress: 92, delay: 780 },
  { text: "Identity verified.", progress: 100, delay: 860 },
];

window.addEventListener("load", () => {
  runScanSequence();
});

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
createParticles();
animateParticles();
startHearts();
observeReveals();

startJourney.addEventListener("click", () => {
  document.getElementById("timeline").scrollIntoView({ behavior: "smooth" });
});

memoryBoard.addEventListener("click", (event) => {
  const chip = event.target.closest(".memory-chip");
  if (!chip) return;

  document.querySelectorAll(".memory-chip").forEach((item) => item.classList.remove("active"));
  chip.classList.add("active");
  memoryDisplay.textContent = chip.dataset.memory;
  memoryDisplay.classList.remove("pop");
  void memoryDisplay.offsetWidth;
  memoryDisplay.classList.add("pop");
  releaseHeart(chip.getBoundingClientRect().left + chip.offsetWidth / 2);
});

profileLogin.addEventListener("click", unlockProfile);
profileLoginButton.addEventListener("click", unlockProfile);

surpriseButton.addEventListener("click", () => {
  foreverMessage.classList.add("show");
  surpriseButton.textContent = "Always";
  launchFireworks();
});

function runScanSequence(index = 0) {
  const step = scanSteps[index];
  if (!step) {
    setTimeout(() => {
      document.body.classList.add("loaded");
      loader.setAttribute("aria-hidden", "true");
      profileGate.classList.add("show");
    }, 550);
    return;
  }

  scanStatus.textContent = step.text;
  scanBar.style.width = `${step.progress}%`;
  setTimeout(() => runScanSequence(index + 1), step.delay);
}

function unlockProfile() {
  if (profileUnlocked) return;
  profileUnlocked = true;

  profileGate.classList.add("hide");
  document.body.classList.remove("profile-locked");
  document.body.classList.add("profile-unlocked");
  window.scrollTo({ top: 0, behavior: "auto" });

  setTimeout(() => {
    profileGate.classList.remove("show");
    profileGate.setAttribute("aria-hidden", "true");
    typeWelcome();
  }, 620);
}

function typeWelcome() {
  if (typeIndex > welcomeText.length) return;
  typewriter.textContent = welcomeText.slice(0, typeIndex);
  typeIndex += 1;
  setTimeout(typeWelcome, typeIndex < 28 ? 42 : 24);
}

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createParticles() {
  particles.length = 0;
  const count = Math.min(90, Math.floor(window.innerWidth / 16));

  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.9 + 0.4,
      speed: Math.random() * 0.35 + 0.12,
      drift: Math.random() * 0.4 - 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.45 + 0.2,
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += particle.drift;

    if (particle.y < -8) particle.y = window.innerHeight + 8;
    if (particle.x < -8) particle.x = window.innerWidth + 8;
    if (particle.x > window.innerWidth + 8) particle.x = -8;

    ctx.beginPath();
    ctx.globalAlpha = particle.alpha;
    ctx.fillStyle = particle.color;
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animateParticles);
}

function startHearts() {
  clearInterval(heartTimer);
  heartTimer = setInterval(() => releaseHeart(), 1100);
}

function releaseHeart(anchorX) {
  const heart = document.createElement("span");
  const size = random(0.8, 1.6);
  heart.className = "heart";
  heart.textContent = "\u2665";
  heart.style.setProperty("--left", `${anchorX ?? Math.random() * window.innerWidth}px`);
  heart.style.setProperty("--size", `${size}rem`);
  heart.style.setProperty("--duration", `${random(5.5, 8.5)}s`);
  heart.style.setProperty("--heart-color", Math.random() > 0.5 ? "#ff7ab8" : "#a78bfa");
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 9000);
}

function observeReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function launchFireworks() {
  for (let i = 0; i < 18; i += 1) {
    setTimeout(() => {
      const firework = document.createElement("span");
      firework.className = "firework";
      firework.style.setProperty("--x", `${random(12, 88)}vw`);
      firework.style.setProperty("--y", `${random(18, 72)}vh`);
      firework.style.setProperty("--c", colors[Math.floor(Math.random() * colors.length)]);
      document.body.appendChild(firework);
      setTimeout(() => firework.remove(), 1000);
    }, i * 120);
  }
}

function random(min, max) {
  return Math.random() * (max - min) + min;
}
