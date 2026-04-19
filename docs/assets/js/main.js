// src/assets/js/main.js
// ── Internship Task 2 — Interactivity ───────────────────────────

// ── Nav mobile toggle ─────────────────────────────────────────
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

toggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(isOpen));

  // Animate hamburger → X
  const spans = toggle.querySelectorAll("span");
  if (isOpen) {
    spans[0].style.transform = "translateY(7px) rotate(45deg)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "translateY(-7px) rotate(-45deg)";
  } else {
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  }
});

// Close nav when a link is clicked on mobile
navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
    const spans = toggle?.querySelectorAll("span");
    if (spans) {
      spans[0].style.transform = "";
      spans[1].style.opacity = "";
      spans[2].style.transform = "";
    }
  });
});

// ── Accordion (Requirements) ──────────────────────────────────
document.querySelectorAll(".req-panel__trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const bodyId = btn.getAttribute("aria-controls");
    const body = document.getElementById(bodyId);

    // Close all others
    document.querySelectorAll(".req-panel__trigger").forEach((other) => {
      if (other !== btn) {
        other.setAttribute("aria-expanded", "false");
        const otherId = other.getAttribute("aria-controls");
        document.getElementById(otherId)?.setAttribute("hidden", "");
      }
    });

    if (expanded) {
      btn.setAttribute("aria-expanded", "false");
      body?.setAttribute("hidden", "");
    } else {
      btn.setAttribute("aria-expanded", "true");
      body?.removeAttribute("hidden");
    }
  });
});

// Open first accordion by default
const firstTrigger = document.querySelector(".req-panel__trigger");
const firstBodyId = firstTrigger?.getAttribute("aria-controls");
const firstBody = firstBodyId ? document.getElementById(firstBodyId) : null;
if (firstTrigger && firstBody) {
  firstTrigger.setAttribute("aria-expanded", "true");
  firstBody.removeAttribute("hidden");
}

// ── Scroll-triggered reveal (IntersectionObserver) ────────────
const reveals = document.querySelectorAll(
  ".tech-card, .del-card, .eval-row, .timeline__item, .req-panel, .link-pill"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((el) => {
  // Only apply if reduced-motion preference is not set
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";
    el.style.transition = "opacity 0.55s ease, transform 0.55s ease";
    revealObserver.observe(el);
  }
});

// ── Active nav link on scroll ─────────────────────────────────
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => a.classList.remove("active"));
        const active = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`
        );
        active?.classList.add("active");
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => sectionObserver.observe(s));

// Add active nav style via CSS (no extra stylesheet needed)
const style = document.createElement("style");
style.textContent = `.nav-links a.active { color: var(--ink); background: var(--surface); }`;
document.head.appendChild(style);

console.log("✅ Internship Task 2 — JS loaded successfully");
