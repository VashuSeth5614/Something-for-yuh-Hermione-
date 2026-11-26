
// CREATE THE STARRY BACKGROUND
const starContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
  const star = document.createElement("span");

  star.className = "star-dot";
  star.textContent = "✦";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.fontSize = (Math.random() * 10 + 5) + "px";
  star.style.animationDelay = Math.random() * 3 + "s";

  starContainer.appendChild(star);
}

// SCREEN NAVIGATION
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ENTER THE UNIVERSE
function enterUniverse() {
  showScreen("home");
}

// PLANET INFORMATION
const planets = [
  {
    emoji: "🌸",
    title: "Planet of Happiness",
    message: "Some people bring happiness without even trying. Maybe that's one of your little superpowers, Hermione. Never stop being yourself. 💗"
  },
  {
    emoji: "🪐",
    title: "Planet of Memories",
    message: "Every little conversation, every random moment and every laugh can become a memory worth keeping. Here's to all the beautiful moments still waiting for us. ✨"
  },
  {
    emoji: "🌙",
    title: "Planet of Dreams",
    message: "May your dreams always remain bigger than your fears. Keep discovering, growing and believing in the wonderful things ahead of you. 🌙"
  }
];

// OPEN PLANET
function openPlanet(index) {
  const planet = planets[index];

  document.getElementById("planetEmoji").textContent =
    planet.emoji;

  document.getElementById("planetTitle").textContent =
    planet.title;

  document.getElementById("planetMessage").textContent =
    planet.message;

  document.getElementById("planetModal").classList.add("show");
}

// CLOSE PLANET
function closePlanet() {
  document.getElementById("planetModal").classList.remove("show");
}

// SECRET STAR MESSAGES
const secretMessages = [
  "You deserve happiness even on your ordinary days. 🌸",
  "Never underestimate how much your presence matters. 💖",
  "Your little imperfections make you wonderfully human. ✨",
  "Some friendships become beautiful chapters of life. 🦋"
];

let unlockedStars = new Set();

function revealStar(button, index) {
  if (unlockedStars.has(index)) {
    document.getElementById("starMessage").textContent =
      secretMessages[index];
    return;
  }

  unlockedStars.add(index);
  button.classList.add("unlocked");
  button.textContent = "★";

  document.getElementById("starMessage").textContent =
    secretMessages[index] + " ⭐";

  if (unlockedStars.size === secretMessages.length) {
    document.getElementById("starMessage").textContent =
      "You found every secret star! You've unlocked the entire little sky. 🌌";
  }
}

// PLOT TWIST
function revealTwist() {
  const message = document.getElementById("twistMessage");

  message.classList.add("show");
}

// RESTART EVERYTHING
function restartUniverse() {
  unlockedStars.clear();

  document.querySelectorAll(".secret-star").forEach(star => {
    star.classList.remove("unlocked");
    star.textContent = "✦";
  });

  document.getElementById("starMessage").textContent =
    "Your little surprises are waiting...";

  document.getElementById("twistMessage").classList.remove("show");

  closePlanet();
  showScreen("intro");
}
