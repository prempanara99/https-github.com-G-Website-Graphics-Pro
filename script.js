const cursor = document.getElementById("cursor");
const ring = document.getElementById("ring");
const revealItems = document.querySelectorAll(".reveal");
const hoverVideos = document.querySelectorAll(".work-tile video, .video-card video");
const magneticItems = document.querySelectorAll(".magnetic");
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let cursorX = mouseX;
let cursorY = mouseY;
let lastParticle = 0;

function animateCursor() {
  if (!cursor || !ring || window.innerWidth <= 640) return;

  cursorX += (mouseX - cursorX) * 0.12;
  cursorY += (mouseY - cursorY) * 0.12;

  cursor.style.left = `${cursorX}px`;
  cursor.style.top = `${cursorY}px`;
  ring.style.left = `${cursorX}px`;
  ring.style.top = `${cursorY}px`;

  requestAnimationFrame(animateCursor);
}

function createParticles(x, y) {
  if (!motionAllowed || window.innerWidth <= 640) return;

  const now = performance.now();
  if (now - lastParticle < 42) return;
  lastParticle = now;

  for (let i = 0; i < 3; i += 1) {
    const particle = document.createElement("div");
    const size = Math.random() * 7 + 4;
    const driftX = (Math.random() - 0.5) * 74;
    const driftY = (Math.random() - 0.5) * 74;
    const hue = 28 + Math.random() * 26;

    particle.className = "particle";
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.borderRadius = ["50%", "8px", "3px", "30%"][Math.floor(Math.random() * 4)];
    particle.style.background = `hsl(${hue}, 100%, 64%)`;
    particle.style.boxShadow = "0 0 18px rgba(255, 190, 110, 0.65)";
    particle.style.transform = `translate(${driftX}px, ${driftY}px)`;

    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 950);
  }
}

if (cursor && ring && window.innerWidth > 640) {
  requestAnimationFrame(animateCursor);

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursor.style.opacity = "1";
    ring.style.opacity = "1";
    createParticles(event.clientX, event.clientY);
  });

  window.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
    ring.style.opacity = "0";
  });
}

document.querySelectorAll(".marquee-track, .testimonial-track").forEach((track) => {
  if (track.dataset.cloned === "true") return;

  track.innerHTML += track.innerHTML;
  track.dataset.cloned = "true";
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -42px 0px"
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 42, 220)}ms`;
  revealObserver.observe(item);
});

hoverVideos.forEach((video) => {
  const parent = video.closest(".work-tile, .video-card");
  if (!parent) return;

  parent.addEventListener("pointerenter", () => {
    video.play().catch(() => {});
  });

  parent.addEventListener("pointerleave", () => {
    video.pause();
    video.currentTime = 0;
  });
});

magneticItems.forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    if (window.innerWidth <= 640) return;

    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    item.style.transform = `translate(${x * 0.1}px, ${y * 0.14}px)`;
  });

  item.addEventListener("pointerleave", () => {
    item.style.transform = "";
  });
});

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header?.classList.remove("nav-open");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const target = targetId ? document.querySelector(targetId) : null;

    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
