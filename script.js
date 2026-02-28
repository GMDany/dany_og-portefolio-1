// ── CURSEUR ──
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursor-ring");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
});
function animCursor() {
  cursor.style.left = mx + "px";
  cursor.style.top = my + "px";
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll("a, button, .projet-card").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.classList.add("hover");
    ring.classList.add("hover");
  });
  el.addEventListener("mouseleave", () => {
    cursor.classList.remove("hover");
    ring.classList.remove("hover");
  });
});

// ── BURGER ──
document.getElementById("burger").addEventListener("click", function () {
  const links = document.querySelector(".nav-links");
  const open = links.style.display === "flex";
  links.style.cssText = open
    ? ""
    : "display:flex;flex-direction:column;position:absolute;top:65px;right:6%;background:#1A1A1A;padding:1.8rem;gap:1.5rem;border:1px solid #2A2A2A;min-width:200px;z-index:200;";
});

// ── FILTRES ──
document.querySelectorAll(".filter-tab").forEach((btn) => {
  btn.addEventListener("click", function () {
    document
      .querySelectorAll(".filter-tab")
      .forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    const filter = this.dataset.filter;
    document.querySelectorAll(".projet-card").forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.style.display = show ? "flex" : "none";
    });
  });
});

// ── COMPTEUR ANIMÉ ──
function animateCounter(el, target, duration) {
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    el.textContent = Math.floor(p * target);
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const nbProjets = document.querySelectorAll(".projet-card").length;
        animateCounter(
          document.getElementById("counter-projets"),
          nbProjets,
          1200,
        );
        observer.disconnect();
      }
    });
  },
  { threshold: 0.3 },
);
const statsEl = document.querySelector(".stats");
if (statsEl) observer.observe(statsEl);
