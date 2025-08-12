// Typed effect
(function () {
  const el = document.getElementById("typed");
  const phrases = ["that feel fast.", "that convert.", "with polished UI."];
  let pi = 0,
    ci = 0;

  function tick() {
    const p = phrases[pi];
    if (!p) return;
    el.textContent = p.slice(0, ci);
    ci++;
    if (ci > p.length) {
      setTimeout(() => {
        ci = 0;
        pi = (pi + 1) % phrases.length;
        tick();
      }, 900);
    } else {
      setTimeout(tick, 60);
    }
  }
  tick();
})();

// IntersectionObserver reveal
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("show");
    });
  },
  { threshold: 0.12 }
);
reveals.forEach((r) => io.observe(r));

// Skill bars animation on view
document.querySelectorAll(".bar").forEach((bar) => {
  const val = bar.dataset.value || 80;
  const inner = bar.querySelector("i");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          inner.style.width = val + "%";
          obs.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );
  obs.observe(bar);
});

// Project click: simple modal
document.querySelectorAll(".project").forEach((p) => {
  p.addEventListener("click", (ev) => {
    ev.preventDefault();
    const title = p.dataset.title || "Project";
    const desc = p.dataset.desc || "";
    const modal = document.createElement("div");
    modal.style.position = "fixed";
    modal.style.inset = 0;
    modal.style.display = "grid";
    modal.style.placeItems = "center";
    modal.style.background = "rgba(2,6,23,0.6)";
    modal.innerHTML = `
      <div style="max-width:820px; width:92%; background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); padding:20px; border-radius:12px;">
        <h3 style='margin-top:0'>${title}</h3>
        <p class='muted'>${desc}</p>
        <div style='display:flex; gap:8px; justify-content:flex-end; margin-top:18px'>
          <button id='closeBtn' class='btn'>Close</button>
        </div>
      </div>`;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) document.body.removeChild(modal);
    });
    modal
      .querySelector("#closeBtn")
      .addEventListener("click", () => document.body.removeChild(modal));
    document.body.appendChild(modal);
  });
});

// Contact form placeholder behaviour
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const msg = document.getElementById("formMsg");
  msg.textContent = "Sending...";
  setTimeout(() => {
    msg.textContent = "Thanks — I will get back to you within 48 hours.";
  }, 900);
});

// Lazy loading images
document.querySelectorAll(".project img").forEach((img) => {
  img.loading = "lazy";
});

// Respect reduced motion
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("*").forEach((n) => (n.style.transition = "none"));
}
