/* ── Lenis smooth scroll ── */
let lenis = null;

function initLenis() {
  if (typeof Lenis === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

/* ── Sidebar navigation ── */
const links = document.querySelectorAll(".sidebar a");
const sections = [...links].map((link) => document.querySelector(link.getAttribute("href")));
const sidebarIndicator = document.querySelector(".sidebar-indicator");

function updateActive() {
  let current = links[0];
  const offset = 140;

  for (let i = sections.length - 1; i >= 0; i--) {
    const section = sections[i];
    if (section && section.getBoundingClientRect().top <= offset) {
      current = links[i];
      break;
    }
  }

  links.forEach((link) => link.classList.remove("active"));
  current.classList.add("active");

  if (sidebarIndicator && current) {
    const nav = current.parentElement;
    const top = current.offsetTop - nav.offsetTop;
    sidebarIndicator.style.top = `${top}px`;
    sidebarIndicator.style.height = `${current.offsetHeight}px`;
  }
}

/* ── Scroll progress + back to top ── */
const progressBar = document.querySelector(".scroll-progress-bar");
const backTop = document.getElementById("back-top");

function onScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  if (progressBar) progressBar.style.width = `${progress}%`;
  if (backTop) {
    backTop.hidden = scrollTop < 400;
    backTop.classList.toggle("visible", scrollTop >= 400);
  }
  updateActive();
}

/* ── Reveal on scroll ── */
function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal, .reveal-section, .reveal-child").forEach((el) => {
      el.classList.add("visible");
    });
    return;
  }

  const heroReveals = document.querySelectorAll(".hero .reveal");
  heroReveals.forEach((el) => {
    setTimeout(() => el.classList.add("visible"), 80);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");

        if (entry.target.classList.contains("reveal-section")) {
          entry.target.querySelectorAll(".reveal-child").forEach((child, i) => {
            child.style.setProperty("--i", i);
            child.classList.add("visible");
          });
        }
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal-section").forEach((el) => observer.observe(el));
}

/* ── Count-up stats ── */
function formatNumber(n, decimals, sep) {
  const fixed = decimals > 0 ? n.toFixed(decimals) : String(Math.round(n));
  if (!sep) return fixed.replace(".", ",");
  const parts = fixed.split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return parts.join(",");
}

function initCountUp() {
  const cards = document.querySelectorAll("[data-count-to]");
  if (!cards.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.countTo);
        const decimals = parseInt(el.dataset.countDecimals || "0", 10);
        const sep = el.dataset.countSep || "";
        const duration = 1200;
        const start = performance.now();

        function tick(now) {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = target * eased;
          el.textContent = formatNumber(val, decimals, sep);
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  cards.forEach((el) => observer.observe(el));
}

/* ── Hero particles ── */
function initParticles() {
  const canvas = document.getElementById("hero-particles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let particles = [];

  function resize() {
    const cw = canvas.offsetWidth;
    const ch = canvas.offsetHeight;
    canvas.width = cw * devicePixelRatio;
    canvas.height = ch * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function createParticles(count) {
    particles = [];
    const cw = canvas.offsetWidth;
    const ch = canvas.offsetHeight;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3 - 0.15,
        alpha: Math.random() * 0.5 + 0.15,
        hue: Math.random() > 0.5 ? 280 : 30,
      });
    }
  }

  function draw() {
    const cw = canvas.offsetWidth;
    const ch = canvas.offsetHeight;
    ctx.clearRect(0, 0, cw, ch);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = cw;
      if (p.x > cw) p.x = 0;
      if (p.y < 0) p.y = ch;
      if (p.y > ch) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.hue === 280
        ? `rgba(199, 125, 255, ${p.alpha})`
        : `rgba(255, 179, 102, ${p.alpha * 0.6})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  resize();
  createParticles(Math.min(60, Math.floor(canvas.offsetWidth / 15)));
  draw();
  window.addEventListener("resize", () => {
    resize();
    createParticles(Math.min(60, Math.floor(canvas.offsetWidth / 15)));
  });
}

/* ── Autosmelt toggle ── */
function initAutosmelt() {
  const toggle = document.getElementById("autosmelt-toggle");
  if (!toggle) return;

  const effect = document.querySelector(".autosmelt-effect");
  let isActive = false;

  function setState(active) {
    isActive = active;
    toggle.classList.toggle("is-active", active);
    toggle.setAttribute("aria-pressed", String(active));
    effect?.classList.toggle("glow", active);
  }

  toggle.addEventListener("click", () => setState(!isActive));

  toggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setState(!isActive);
    }
  });
}

/* ── Claw damage simulator ── */
function calcBonus(hp) {
  const missing = 20 - hp;
  return Math.min(1 + missing * 0.35, 8);
}

function initClawSimulator() {
  const slider = document.getElementById("hp-slider");
  const simHp = document.getElementById("sim-hp");
  const simBonus = document.getElementById("sim-bonus");
  const simBar = document.getElementById("sim-bar-fill");
  const tableRows = document.querySelectorAll("#claw-table-body tr");

  if (!slider) return;

  function update(hp) {
    const bonus = calcBonus(hp);
    const locale = window.OnyxiumI18n?.getLang() === "en" ? "en-US" : "fr-FR";

    if (simHp) simHp.textContent = `${hp}/20`;
    if (simBonus) {
      simBonus.textContent = bonus.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 2 });
      simBonus.classList.remove("bump");
      void simBonus.offsetWidth;
      simBonus.classList.add("bump");
    }
    if (simBar) simBar.style.width = `${(hp / 20) * 100}%`;

    tableRows.forEach((row) => {
      const rowHp = parseInt(row.dataset.hp, 10);
      row.classList.toggle("row-active", rowHp === hp);
    });
  }

  slider.addEventListener("input", () => update(parseInt(slider.value, 10)));
  update(parseInt(slider.value, 10));
}

/* ── Copy to clipboard ── */
function initCopyButtons() {
  document.querySelectorAll(".copyable").forEach((box) => {
    const btn = box.querySelector(".copy-btn");
    const text = box.dataset.copy;
    if (!btn || !text) return;

    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text);
        const original = btn.querySelector("span")?.textContent;
        const copied = window.OnyxiumI18n?.t("ui.copied") || "Copié !";
        btn.classList.add("copied");
        if (btn.querySelector("span")) btn.querySelector("span").textContent = copied;
        setTimeout(() => {
          btn.classList.remove("copied");
          if (btn.querySelector("span") && original) btn.querySelector("span").textContent = original;
        }, 2000);
      } catch (_) { /* clipboard blocked */ }
    });
  });
}

/* ── Smooth anchor links ── */
function initAnchorLinks() {
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { offset: -100, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  backTop?.addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ── Init ── */
document.addEventListener("DOMContentLoaded", () => {
  initLenis();
  initReveal();
  initCountUp();
  initParticles();
  initAutosmelt();
  initClawSimulator();
  initCopyButtons();
  initAnchorLinks();

  if (lenis) {
    lenis.on("scroll", onScroll);
  } else {
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  onScroll();
});

document.addEventListener("langchange", () => {
  const slider = document.getElementById("hp-slider");
  if (slider) {
    const event = new Event("input");
    slider.dispatchEvent(event);
  }
});
