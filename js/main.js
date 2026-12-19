/*
 * Configuração dos downloads. Quando houver instaladores, preencha `url`
 * (e `size`, opcional) e os botões passam de "Em breve" a links reais.
 * Os nomes seguem o que o `tauri build` produz por omissão.
 */
const RELEASE = {
  version: "0.1.0",
  downloads: {
    windows: {
      url: null, // ex.: "https://downloads.pedalpattern.com/PedalPattern_0.1.0_x64_en-US.msi"
      label: "Descarregar para Windows",
      file: "Instalador .msi",
      size: null, // ex.: "8 MB"
    },
    macos: {
      url: null, // ex.: "https://downloads.pedalpattern.com/PedalPattern_0.1.0_universal.dmg"
      label: "Descarregar para macOS",
      file: "Imagem de disco .dmg",
      size: null,
    },
  },
};

function detectOs() {
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  const ua = navigator.userAgent || "";
  if (/win/i.test(platform) || /Windows/.test(ua)) return "windows";
  if (/mac/i.test(platform) || /Mac OS X/.test(ua)) {
    // iPad em modo "desktop" também diz Mac; a aplicação não corre lá.
    return navigator.maxTouchPoints > 1 ? null : "macos";
  }
  return null;
}

function setup() {
  document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = RELEASE.version));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = String(new Date().getFullYear())));

  for (const [os, info] of Object.entries(RELEASE.downloads)) {
    const button = document.querySelector(`[data-download="${os}"]`);
    const fileInfo = document.querySelector(`[data-file-info="${os}"]`);
    if (!button) continue;
    if (info.url) {
      button.href = info.url;
      button.textContent = info.label;
      button.removeAttribute("aria-disabled");
      button.setAttribute("download", "");
    } else {
      button.addEventListener("click", (event) => event.preventDefault());
    }
    if (fileInfo) fileInfo.textContent = [info.file, info.size].filter(Boolean).join(" · ");
  }

  const os = detectOs();
  if (!os) return;
  const card = document.querySelector(`.download[data-os="${os}"]`);
  if (card) {
    card.classList.add("is-recommended");
    card.querySelector(".recommended")?.removeAttribute("hidden");
    // Mostrar primeiro o sistema deste computador.
    card.parentElement?.prepend(card);
  }
  const heroLabel = document.querySelector("[data-hero-label]");
  const info = RELEASE.downloads[os];
  if (heroLabel && info) heroLabel.textContent = info.label;
}

function setupScrollEffects() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible", "is-done"));
    return;
  }

  // Mostra cada bloco quando entra no ecrã (uma vez só).
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
  );
  items.forEach((el) => {
    observer.observe(el);
    el.addEventListener("transitionend", (event) => {
      if (event.target === el && event.propertyName === "opacity") el.classList.add("is-done");
    });
  });

  // Barra de progresso no topo da página.
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.setProperty("--progress", max > 0 ? String(window.scrollY / max) : "0");
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  setup();
  setupScrollEffects();
});
