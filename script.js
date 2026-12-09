
// ======================================
// ROSIIEEE'S LITTLE UNIVERSE
// Main website interactions
// ======================================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");

const enterBtn = document.getElementById("enterBtn");
const playSongBtn = document.getElementById("playSongBtn");

let musicPlaying = false;

// ======================================
// 1. MUSIC CONTROLS
// ======================================

function updateMusicUI() {
  musicBtn.classList.toggle("playing", musicPlaying);
  document.body.classList.toggle("music-playing", musicPlaying);

  musicBtn.textContent = musicPlaying ? "♫" : "♪";
  musicLabel.textContent = musicPlaying ? "MUSIC ON" : "MUSIC OFF";
}

async function toggleMusic() {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
    updateMusicUI();
    return;
  }

  try {
    await music.play();
    musicPlaying = true;
  } catch (error) {
    console.log("Music could not be played:", error);
    musicPlaying = false;
  }

  updateMusicUI();
}

musicBtn.addEventListener("click", toggleMusic);
playSongBtn.addEventListener("click", toggleMusic);

music.addEventListener("play", () => {
  musicPlaying = true;
  updateMusicUI();
});

music.addEventListener("pause", () => {
  musicPlaying = false;
  updateMusicUI();
});

// The first click starts the music and enters the story.
enterBtn.addEventListener("click", async () => {
  await toggleMusic();

  document.getElementById("intro").scrollIntoView({
    behavior: "smooth"
  });
});

// ======================================
// 2. SCROLL PROGRESS
// ======================================

const progressFill = document.getElementById("progressFill");

function updateProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  progressFill.style.width = progress + "%";
}

window.addEventListener("scroll", updateProgress, {
  passive: true
});

window.addEventListener("resize", updateProgress);
updateProgress();

// ======================================
// 3. REVEAL ANIMATIONS
// ======================================

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// ======================================
// 4. ENVELOPE MESSAGES
// EDIT THESE MESSAGES
// ======================================

const messages = {
  smile: {
    title: "A little reminder to smile ♡",
    text: "Hey, birthday girl! If you're reading this, here's your reminder that your smile is precious. Don't let one bad day convince you that life isn't beautiful. Go find something silly, laugh a little and remember how amazing you are."
  },

  miss: {
    title: "A little note for the quiet moments",
    text: "Some people are remembered even in the middle of the busiest days. So here's a little reminder that you are appreciated, thought of and celebrated. Sending you a big imaginary hug. ♡"
  },

  low: {
    title: "For the days that feel heavy",
    text: "You don't have to be strong every single moment. Take a breath. Rest if you need to. Tomorrow is another chance, and you deserve patience, kindness and all the time you need. Better days are coming."
  }
};

const messageModal = document.getElementById("messageModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".envelope").forEach(envelope => {
  envelope.addEventListener("click", () => {
    const messageKey = envelope.dataset.message;
    const selectedMessage = messages[messageKey];

    if (!selectedMessage) return;

    modalTitle.textContent = selectedMessage.title;
    modalMessage.textContent = selectedMessage.text;

    messageModal.classList.add("open");
    messageModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeMessageModal() {
  messageModal.classList.remove("open");
  messageModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

closeModal.addEventListener("click", closeMessageModal);

messageModal.addEventListener("click", event => {
  if (event.target === messageModal) {
    closeMessageModal();
  }
});

// ======================================
// 5. PHOTO LIGHTBOX
// ======================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".photo-card").forEach(card => {
  card.addEventListener("click", () => {
    const photo = card.dataset.photo;

    lightboxImage.src = photo;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// ======================================
// 6. BIRTHDAY CELEBRATION
// ======================================

const celebrateBtn = document.getElementById("celebrateBtn");
const confettiLayer = document.getElementById("confetti");

let celebrationStarted = false;

function createConfetti() {
  confettiLayer.innerHTML = "";

  const symbols = ["✦", "♡", "✧", "•"];

  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";
    piece.textContent = symbols[
      Math.floor(Math.random() * symbols.length)
    ];

    piece.style.left = Math.random() * 100 + "%";
    piece.style.animationDelay = Math.random() * 3 + "s";
    piece.style.animationDuration =
      (3 + Math.random() * 4) + "s";

    piece.style.fontSize =
      (8 + Math.random() * 12) + "px";

    piece.style.background = "transparent";
    piece.style.color = [
      "#f5c6df",
      "#d8c1ee",
      "#f8e9e3",
      "#d99ab8"
    ][Math.floor(Math.random() * 4)];

    confettiLayer.appendChild(piece);
  }
}

celebrateBtn.addEventListener("click", () => {
  document.getElementById("celebration").scrollIntoView({
    behavior: "smooth"
  });

  if (!celebrationStarted) {
    createConfetti();
    celebrationStarted = true;
  }
});

// ======================================
// 7. FINAL SURPRISE
// ======================================

const lastSurpriseBtn = document.getElementById("lastSurpriseBtn");

lastSurpriseBtn.addEventListener("click", () => {
  document.getElementById("final").scrollIntoView({
    behavior: "smooth"
  });
});

// ======================================
// 8. REPLAY
// ======================================

document.getElementById("replayBtn").addEventListener("click", () => {
  document.getElementById("home").scrollIntoView({
    behavior: "smooth"
  });
});

// ======================================
// 9. KEYBOARD SUPPORT
// ======================================

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMessageModal();
    closeLightbox();
  }
});

// ======================================
// 10. PAUSE OFFSCREEN VIDEOS
// ======================================

const videoObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      entry.target.pause();
    }
  });
}, {
  threshold: 0.1
});

document.querySelectorAll("video").forEach(video => {
  videoObserver.observe(video);
});

// Initial music button state
updateMusicUI();
