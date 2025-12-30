// 🎵 MUSIC (autoplay + skip 16s)
const music = document.getElementById("music");
const heart = document.getElementById("musicHeart");

let started = false;
let playing = false;

heart.addEventListener("click", () => {
  // First ever interaction
  if (!started) {
    music.currentTime = 16; // skip intro
    music.volume = 0;
    music.play();

    // Smooth fade-in
    let vol = 0;
    const fade = setInterval(() => {
      vol += 0.02;
      music.volume = Math.min(vol, 0.35);
      if (vol >= 0.35) clearInterval(fade);
    }, 100);

    heart.classList.add("playing");
    started = true;
    playing = true;
    return;
  }

  // Toggle play/pause
  if (playing) {
    music.pause();
    heart.classList.remove("playing");
  } else {
    music.play();
    heart.classList.add("playing");
  }

  playing = !playing;
});


// TYPEWRITER
const text = "Hey Lituuuu… Before this year ends, I have something to say...";
let i = 0;
const el = document.getElementById("typeText");

function type() {
  if (i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 50);
  }
}
type();

// HANDWRITTEN LETTER
const letter = `
Lituuuu,
These 4 years, 3 months and 6 days you taught me love.
I can never be more Grateful to you for being my person, my home and my everything.
You are the best thing that ever happened to me and I promise to make you feel special every single day of our lives.
I love you more than words can say and I can't wait to spend forever with you.
`;

let j = 0;
const letterEl = document.getElementById("handwritten");

function write() {
  if (j < letter.length) {
    letterEl.innerHTML += letter.charAt(j);
    j++;
    setTimeout(write, 70);
  }
}
setTimeout(write, 4000);

// FOREVER GENERATOR
const reasons = [
  "Because you laugh at my worst jokes, though kabhi kabhi bol dete ho LAME but still laugh kar dete ho.",
  "Because you calm me always when i get mad",
  "Because you make things right when i make them worse",
  "Because you feel like home.",
  "Because life makes sense with you.",
  "Because you never gave up on us."
];

document.getElementById("foreverBtn").onclick = () => {
  document.getElementById("foreverText").innerText =
    reasons[Math.floor(Math.random() * reasons.length)];
};

// SECRET HEART (scroll trigger)
window.addEventListener("scroll", () => {
  if (window.scrollY > 600) {
    document.getElementById("secretHeart").style.display = "block";
  }
});

document.getElementById("secretHeart").onclick = () => {
  alert("You are my safest, softest place ❤️");
};

// COUNTDOWN + FIREWORKS
let countdownEnded = false;

// ⏳ COUNTDOWN SETUP
const timer = document.getElementById("timer");

// ⚠️ SET YOUR REAL NEW YEAR DATE HERE
const target = new Date("January 1, 2026 00:00:00").getTime();
// ⏳ COUNTDOWN ENGINE
setInterval(() => {
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0 && !countdownEnded) {
    countdownEnded = true;

    timer.innerHTML =
      "🎉 Happy New Year Lituuuu ❤️<br>Wishing to Celebrate many more new years with you 🧿";

    startFireworks(); // 🔥 THIS WAS MISSING
    return;
  }

  if (diff > 0) {
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff / 3600000) % 24);
    const m = Math.floor((diff / 60000) % 60);
    const s = Math.floor((diff / 1000) % 60);

    timer.innerText = `${d}d ${h}h ${m}m ${s}s`;
  }
}, 1000);


// 🎆 FIREWORKS ENGINE (WORKING)
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];
let fireworksStarted = false;

function createFirework(x, y) {
  for (let i = 0; i < 80; i++) {
    particles.push({
      x,
      y,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 6 + 2,
      radius: Math.random() * 2 + 1,
      alpha: 1,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, index) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.alpha -= 0.015;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${hexToRgb(p.color)},${p.alpha})`;
    ctx.fill();

    if (p.alpha <= 0) {
      particles.splice(index, 1);
    }
  });

  if (fireworksStarted) {
    requestAnimationFrame(animateFireworks);
  }
}

function hexToRgb(hsl) {
  const dummy = document.createElement("div");
  dummy.style.color = hsl;
  document.body.appendChild(dummy);
  const rgb = getComputedStyle(dummy).color;
  document.body.removeChild(dummy);
  return rgb.match(/\d+/g).slice(0, 3).join(",");
}

function startFireworks() {
  if (fireworksStarted) return;
  fireworksStarted = true;

  setInterval(() => {
    createFirework(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.6
    );
  }, 700);

  animateFireworks();
}

document.querySelectorAll(".dream-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});
