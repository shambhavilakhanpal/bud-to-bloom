// Expand the reusable SVG tulip shapes
// so CSS can animate each flower individually.

const tulipTemplate = document.getElementById("tulipShape");

document.querySelectorAll(".tulip use").forEach((instance) => {
  const flowerCopy = tulipTemplate.cloneNode(true);

  flowerCopy.removeAttribute("id");

  instance.replaceWith(flowerCopy);
});

// Get HTML elements

const scene = document.getElementById("scene");
const bloomBtn = document.getElementById("bloomBtn");
const resetBtn = document.getElementById("resetBtn");
const particles = document.getElementById("particles");

// Store animation timers

let timers = [];

// Schedule animation stages

function schedule(callback, delay) {
  timers.push(setTimeout(callback, delay));
}

// Create glowing floating particles

function createParticles() {
  const colors = ["#ff8dc7", "#80d8ff", "#ffe9a6", "#8dffc8", "#ffffff"];

  for (let i = 0; i < 40; i++) {
    const particle = document.createElement("div");

    particle.classList.add("particle");

    const size = Math.random() * 3 + 1;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.setProperty(
      "--particle-color",
      colors[Math.floor(Math.random() * colors.length)],
    );

    particle.style.setProperty("--duration", Math.random() * 5 + 5 + "s");

    particle.style.setProperty("--delay", Math.random() * 5 + "s");

    particle.style.setProperty("--drift", Math.random() * 100 - 50 + "px");

    particles.appendChild(particle);
  }
}

// Start blooming animation

function bloom() {
  bloomBtn.disabled = true;
  bloomBtn.textContent = "Growing...";

  // Stage 1: Grow stems

  scene.classList.add("growing");

  // Stage 2: Unfold leaves

  schedule(() => {
    scene.classList.add("leaves");
  }, 2500);

  // Stage 3: Create closed buds

  schedule(() => {
    scene.classList.add("budding");
    bloomBtn.textContent = "Budding...";
  }, 4200);

  // Stage 4: Open the petals

  schedule(() => {
    scene.classList.add("bloomed");
    bloomBtn.textContent = "Blooming...";
  }, 7000);

  // Stage 5: Add magical particles

  schedule(() => {
    createParticles();
    createButterflies();
  }, 8500);

  // Stage 6: Start gentle swaying

  schedule(() => {
    scene.classList.add("swaying");
    bloomBtn.textContent = "Fully Bloomed";
  }, 10000);
}

// Reset the entire animation

function reset() {
  timers.forEach(clearTimeout);
  timers = [];

  scene.className = "scene";

  particles.innerHTML = "";

  bloomBtn.disabled = false;
  bloomBtn.textContent = "Let it Bloom";
}

// Button event listeners

bloomBtn.addEventListener("click", bloom);

resetBtn.addEventListener("click", reset);

// =================================
// CREATE STARRY NIGHT BACKGROUND
// =================================

function createStars() {
  const stars = document.getElementById("stars");

  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.classList.add("star");

    const size = Math.random() * 2 + 0.5;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.setProperty("--speed", Math.random() * 4 + 2 + "s");

    star.style.setProperty("--delay", -(Math.random() * 6) + "s");

    stars.appendChild(star);
  }
}

createStars();

// =================================
// CREATE MAGICAL BUTTERFLIES
// =================================

function createButterflies() {
  const colors = ["#ff8dc7", "#80d8ff", "#ffe9a6"];

  for (let i = 0; i < 3; i++) {
    const butterfly = document.createElement("div");

    butterfly.classList.add("butterfly");

    butterfly.innerHTML = `
            <span class="wing wing-left"></span>
            <span class="wing wing-right"></span>
        `;

    butterfly.style.setProperty("--wing-color", colors[i]);

    butterfly.style.setProperty("--left", 20 + i * 25 + "%");

    butterfly.style.setProperty("--top", 35 + i * 12 + "%");

    butterfly.style.setProperty("--flight-time", 7 + i * 2 + "s");

    butterfly.style.setProperty("--flight-delay", -(i * 2) + "s");

    particles.appendChild(butterfly);
  }
}
