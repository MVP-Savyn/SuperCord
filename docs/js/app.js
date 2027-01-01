/**
 * SuperCord Web — Coreografía Fase 1 + Fase 2
 * Escena 1:
 *   0.0s - 2.1s: Foto de Savyn grande centrada + "creador:" + S líquida -> "avyn"
 *   2.2s - 3.1s: Desaparece foto, "avyn" vuelve a S y entra Discord NORMAL (#5865F2)
 *   3.1s - 4.8s: El agua irrumpe desde la esquina superior derecha rellenando Discord
 *                con olas y salpicaduras mientras salen las letras de "SuperCord"
 *   4.8s - 5.3s: Aparece el botón cristal de agua "Ver características principales"
 *
 * Escena 2:
 *   Baraja 3D: Tarjeta 1 aparece sola en el centro dando una vuelta completa en 3D;
 *   asoman detrás los bordes superiores del resto como una baraja; la Tarjeta 1
 *   se desliza a su posición y las otras 4 se reparten rápido.
 */

import gsap from "gsap";
import { t, I18N, AVAILABLE_LANGS, getActiveLang, setActiveLang } from "./i18n.js";
import { createAquaticStage } from "./intro3d.js";
import { renderCardIllustration, renderCardBackEmblem } from "./illustrations.js";
import { initDiscordSimulator } from "./simulators.js";
import { initPluginCatalog } from "./catalog.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const FLAG_SVGS = {
  es: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#c60b1e"/><rect y="4" width="24" height="8" fill="#ffc400"/></svg>`,
  en: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#012169"/><path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="3"/><path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" stroke-width="1.4"/><path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="5"/><path d="M12 0v16M0 8h24" stroke="#c8102e" stroke-width="2.6"/></svg>`,
  pt: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="9.6" height="16" fill="#006600"/><rect x="9.6" width="14.4" height="16" fill="#ff0000"/><circle cx="9.6" cy="8" r="3.4" fill="#ffcc00"/></svg>`,
  fr: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="8" height="16" fill="#0055a4"/><rect x="8" width="8" height="16" fill="#ffffff"/><rect x="16" width="8" height="16" fill="#ef4135"/></svg>`
};

async function bootSuperCord() {
  const initialLang = getActiveLang();
  let copy = t(initialLang);
  document.documentElement.lang = initialLang;
  const metaDescEl = document.querySelector('meta[name="description"]');

  // Selector de idioma
  const langSwitcher = document.getElementById("langSwitcher");
  const btnLangSwitcher = document.getElementById("btnLangSwitcher");
  const activeLangCode = document.getElementById("activeLangCode");
  const langSwitcherMenu = document.getElementById("langSwitcherMenu");

  // Escena 1
  const canvas = document.getElementById("stage3dCanvas");
  const scene1 = document.getElementById("scene1");
  const savynTopBadge = document.getElementById("savynTopBadge");
  const savynDeLabel = document.getElementById("savynDeLabel");
  const introCtaWrap = document.getElementById("introCtaWrap");
  const ctaFeaturesLabel = document.getElementById("ctaFeaturesLabel");
  const btnToFeatures = document.getElementById("btnToFeatures");
  const btnSkipToDownload = document.getElementById("btnSkipToDownload");
  const skipDownloadLabel = document.getElementById("skipDownloadLabel");
  const phaseToast = document.getElementById("phaseToast");

  // Textos mínimos de Escena 1 antes de inicializar WebGL (arranque instantáneo)
  if (activeLangCode) activeLangCode.textContent = copy.langCode;
  btnLangSwitcher?.setAttribute("aria-label", copy.langSwitcherAria);
  if (savynDeLabel) savynDeLabel.textContent = copy.scene1.creatorLabel;
  if (ctaFeaturesLabel) ctaFeaturesLabel.textContent = copy.scene1.ctaFeatures;
  if (skipDownloadLabel) skipDownloadLabel.textContent = copy.scene1.skipToDownload;
  btnSkipToDownload?.setAttribute("aria-label", copy.scene1.skipToDownload);

  // Escena 2
  const scene2 = document.getElementById("scene2");
  const cardsDeckGrid = document.getElementById("cardsDeckGrid");
  const scene2Nav = document.getElementById("scene2Nav");
  const btnBackToIntro = document.getElementById("btnBackToIntro");
  const backToIntroLabel = document.getElementById("backToIntroLabel");
  const btnToMain = document.getElementById("btnToMain");
  const toMainLabel = document.getElementById("toMainLabel");
  const scene2Toast = document.getElementById("scene2Toast");
  const simulator = initDiscordSimulator();

  // Escena 3
  const scene3 = document.getElementById("scene3");
  const btnBackToFeatures = document.getElementById("btnBackToFeatures");
  const backToFeaturesLabel = document.getElementById("backToFeaturesLabel");
  const btnToCatalog = document.getElementById("btnToCatalog");
  const toCatalogTopLabel = document.getElementById("toCatalogTopLabel");
  const btnOpenDonate = document.getElementById("btnOpenDonate");
  const donateBtnLabel = document.getElementById("donateBtnLabel");
  const scene3IconSpacer = document.getElementById("scene3IconSpacer");
  const scene3Title = document.getElementById("scene3Title");
  const scene3Tagline = document.getElementById("scene3Tagline");
  const primaryDownloadBtn = document.getElementById("primaryDownloadBtn");
  const primaryDownloadIcon = document.getElementById("primaryDownloadIcon");
  const primaryDownloadLabel = document.getElementById("primaryDownloadLabel");
  const repoGithubBtn = document.getElementById("repoGithubBtn");
  const repoStarsCount = document.getElementById("repoStarsCount");
  const bubbleCascadeCta = document.getElementById("bubbleCascadeCta");
  const bubbleSubTray = document.getElementById("bubbleSubTray");
  const savynFinalAvatar = document.getElementById("savynFinalAvatar");
  const savynAuthorName = document.getElementById("savynAuthorName");
  const savynAuthorHandle = document.getElementById("savynAuthorHandle");
  const savynManifestoGhost = document.getElementById("savynManifestoGhost");
  const savynManifestoLive = document.getElementById("savynManifestoLive");
  const creditsLeadLabel = document.getElementById("creditsLeadLabel");
  const creditsLinksWrap = document.getElementById("creditsLinksWrap");
  const creditsLegalNote = document.getElementById("creditsLegalNote");
  const donateLegalNote = document.getElementById("donateLegalNote");

  // Escena 4 (Catálogo dedicado)
  const scene4 = document.getElementById("scene4");
  const btnBackFromCatalog = document.getElementById("btnBackFromCatalog");
  const backFromCatalogLabel = document.getElementById("backFromCatalogLabel");
  const scene4CatalogTitle = document.getElementById("scene4CatalogTitle");
  const scene4CatalogSubtitle = document.getElementById("scene4CatalogSubtitle");
  const pluginCatalogDock = document.getElementById("pluginCatalogDock");

  // Modales nativos de Linux y Donaciones
  const linuxInstallModal = document.getElementById("linuxInstallModal");
  const linuxCurlCode = document.getElementById("linuxCurlCode");
  const btnCopyLinuxCmd = document.getElementById("btnCopyLinuxCmd");
  const linuxDebLabel = document.getElementById("linuxDebLabel");
  const linuxRpmLabel = document.getElementById("linuxRpmLabel");

  const donateModal = document.getElementById("donateModal");
  const btnCloseDonateModal = document.getElementById("btnCloseDonateModal");
  const donateModalTitle = document.getElementById("donateModalTitle");
  const donateModalDesc = document.getElementById("donateModalDesc");
  const donateKofiLink = document.getElementById("donateKofiLink");
  const donateKofiLabel = document.getElementById("donateKofiLabel");
  const donatePaypalLink = document.getElementById("donatePaypalLink");
  const donatePaypalLabel = document.getElementById("donatePaypalLabel");

  const RELEASE_BASE = "https://github.com/MVP-Savyn/SuperCord/releases/latest/download";

  const OS_ICONS = {
    windows: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0 3.449 9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.901-1.798"/></svg>`,
    macos: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.62.71-1.16 1.86-1.01 2.96 1.07.08 2.16-.54 2.83-1.34"/></svg>`,
    linux: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.5 2C10.1 2 8.7 3.8 8.7 6.5c0 1.4.2 2.4-.5 3.7-.9 1.6-2.4 3.2-2.6 5.4-.1 1.1.3 2.2 1.1 2.9-.5.5-.9 1.1-.8 1.8.2.9 1.4 1.2 2.7 1.2 1.1 0 2.1-.2 2.8-.6.4.1.8.1 1.2.1s.8 0 1.2-.1c.7.4 1.7.6 2.8.6 1.3 0 2.5-.3 2.7-1.2.1-.7-.3-1.3-.8-1.8.8-.7 1.2-1.8 1.1-2.9-.2-2.2-1.7-3.8-2.6-5.4-.7-1.3-.5-2.3-.5-3.7C16.5 3.8 14.9 2 12.5 2zm-1.4 4.2a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zm2.8 0a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zM12.5 8c1 0 1.8.4 1.8.9s-.8.9-1.8.9-1.8-.4-1.8-.9.8-.9 1.8-.9zm0 3.2c1.8 0 3.3 1.7 3.3 4.2 0 1.7-.7 3.1-1.8 3.7-.4-.2-.9-.3-1.5-.3s-1.1.1-1.5.3c-1.1-.6-1.8-2-1.8-3.7 0-2.5 1.5-4.2 3.3-4.2z"/></svg>`
  };

  const PLATFORMS = {
    windows: {
      id: "windows",
      label: copy.scene3.downloadWindows,
      shortLabel: copy.scene3.shortWindows,
      href: `${RELEASE_BASE}/SuperCord-Installer.exe`,
      icon: OS_ICONS.windows,
      isLinuxModal: false
    },
    macos: {
      id: "macos",
      label: copy.scene3.downloadMac,
      shortLabel: copy.scene3.shortMac,
      href: `${RELEASE_BASE}/SuperCord-macOS-Installer.pkg`,
      icon: OS_ICONS.macos,
      isLinuxModal: false
    },
    linux: {
      id: "linux",
      label: copy.scene3.downloadLinux,
      shortLabel: copy.scene3.shortLinux,
      href: "#linuxInstallModal",
      icon: OS_ICONS.linux,
      isLinuxModal: true
    }
  };

  function detectVisitorOsId() {
    const ua = String(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "").toLowerCase();
    if (ua.includes("mac")) return "macos";
    if (ua.includes("linux") && !ua.includes("android")) return "linux";
    return "windows";
  }

  function wireDialogLightDismissFallback(dialogEl) {
    if (!dialogEl || "closedBy" in HTMLDialogElement.prototype) return;
    dialogEl.addEventListener("click", (event) => {
      if (event.target !== dialogEl) return;
      const rect = dialogEl.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isDialogContent) dialogEl.close();
    });
  }

  function openLinuxModal() {
    if (!linuxInstallModal) return;
    if (!linuxInstallModal.open) linuxInstallModal.showModal();
  }

  function openDonateModal() {
    if (!donateModal) return;
    if (!donateModal.open) donateModal.showModal();
  }

  // Poblar Escena 3 y modales desde i18n
  backToFeaturesLabel.textContent = copy.scene3.backToFeatures;
  donateBtnLabel.textContent = copy.scene3.donateBtn;
  scene3Title.textContent = copy.scene3.brandTitle;
  scene3Tagline.textContent = copy.scene3.tagline;
  savynAuthorName.textContent = copy.scene3.authorName;
  savynAuthorHandle.textContent = copy.scene3.authorHandle;
  savynManifestoGhost.textContent = copy.scene3.authorManifesto;
  creditsLeadLabel.textContent = copy.scene3.creditsLead;
  if (creditsLegalNote) creditsLegalNote.textContent = copy.scene3.legalNotice;
  if (donateLegalNote) donateLegalNote.textContent = copy.scene3.legalNotice;

  linuxInstallModal?.setAttribute("aria-label", copy.linuxModal.title);
  linuxCurlCode.textContent = copy.linuxModal.cmd;
  btnCopyLinuxCmd.setAttribute("aria-label", copy.linuxModal.copyLabel);
  linuxDebLabel.textContent = copy.linuxModal.debLabel;
  linuxRpmLabel.textContent = copy.linuxModal.rpmLabel;

  donateModalTitle.textContent = copy.donateModal.title;
  donateModalDesc.textContent = copy.donateModal.desc;
  donateKofiLink.href = copy.donateModal.kofiUrl;
  donateKofiLabel.textContent = copy.donateModal.kofiLabel;
  donatePaypalLink.href = copy.donateModal.paypalUrl;
  donatePaypalLabel.textContent = copy.donateModal.paypalLabel;
  btnCloseDonateModal.setAttribute("aria-label", copy.donateModal.closeLabel);

  wireDialogLightDismissFallback(linuxInstallModal);
  wireDialogLightDismissFallback(donateModal);

  btnOpenDonate?.addEventListener("click", openDonateModal);
  btnCloseDonateModal?.addEventListener("click", () => donateModal?.close());

  // Copiar comando de Linux siguiendo Modern Web Guidance (Invoker Commands + fallback)
  const copyTimers = new WeakMap();
  let lastCopyMessage = "";

  function legacyCopy(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement("textarea"), { value: text });
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }

  function reportCopy(button, ok) {
    const tip = button.nextElementSibling;
    if (!tip) return;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    let message = ok ? copy.linuxModal.copiedTip : copy.linuxModal.copyFailTip;
    if (message === lastCopyMessage) message += "\u00A0";
    lastCopyMessage = message;
    tip.textContent = "";
    void button.offsetWidth;
    button.setAttribute(ok ? "data-copied" : "data-failed", "");
    requestAnimationFrame(() => {
      tip.textContent = message;
    });
    copyTimers.set(
      button,
      setTimeout(() => {
        button.removeAttribute("data-copied");
        button.removeAttribute("data-failed");
        tip.textContent = "";
      }, 2000)
    );
  }

  async function copyFromTarget(button, target) {
    const text = target.matches("input, textarea")
      ? target.value
      : target.innerText.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      reportCopy(button, true);
    } catch {
      reportCopy(button, legacyCopy(text));
    }
  }

  if ("CommandEvent" in window) {
    document.addEventListener(
      "command",
      (event) => {
        if (event.command === "--copy" && event.source && event.target) {
          copyFromTarget(event.source, event.target);
        }
      },
      true
    );
  } else {
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command^="--copy"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute("commandfor"));
      if (target) copyFromTarget(button, target);
    });
  }

  function renderDownloadPlatformButtons(currentCopy) {
    const detectedOsId = detectVisitorOsId();
    const map = {
      windows: { label: currentCopy.scene3.downloadWindows, shortLabel: currentCopy.scene3.shortWindows },
      macos: { label: currentCopy.scene3.downloadMac, shortLabel: currentCopy.scene3.shortMac },
      linux: { label: currentCopy.scene3.downloadLinux, shortLabel: currentCopy.scene3.shortLinux }
    };
    const primaryPlatform = { ...PLATFORMS[detectedOsId], ...map[detectedOsId] };
    primaryDownloadBtn.href = primaryPlatform.href;
    primaryDownloadIcon.innerHTML = primaryPlatform.icon;
    primaryDownloadLabel.textContent = primaryPlatform.label;
    if (primaryPlatform.isLinuxModal) {
      primaryDownloadBtn.removeAttribute("target");
      primaryDownloadBtn.removeAttribute("rel");
      primaryDownloadBtn.onclick = (e) => {
        e.preventDefault();
        openLinuxModal();
      };
    } else {
      primaryDownloadBtn.setAttribute("target", "_blank");
      primaryDownloadBtn.setAttribute("rel", "noopener noreferrer");
      primaryDownloadBtn.onclick = null;
    }

    const secondaryOrder = ["windows", "macos", "linux"].filter((id) => id !== detectedOsId);
    bubbleSubTray.innerHTML = secondaryOrder
      .map((id, idx) => {
        const p = { ...PLATFORMS[id], ...map[id] };
        const cls = `bubble-sub bubble-sub-${idx + 1}`;
        if (p.isLinuxModal) {
          return `<button type="button" class="${cls}" data-os="linux">${p.icon}<span>${p.shortLabel}</span></button>`;
        }
        return `<a class="${cls}" data-os="${p.id}" href="${p.href}" target="_blank" rel="noopener noreferrer">${p.icon}<span>${p.shortLabel}</span></a>`;
      })
      .join("");
  }

  bubbleSubTray.addEventListener("click", (e) => {
    const linuxBtn = e.target.closest('button[data-os="linux"]');
    if (linuxBtn) {
      e.preventDefault();
      openLinuxModal();
    }
  });

  function renderLangMenu(activeLang) {
    if (!langSwitcherMenu) return;
    langSwitcherMenu.innerHTML = AVAILABLE_LANGS.map((code) => {
      const entry = I18N[code];
      const selected = code === activeLang;
      return `<button type="button" class="lang-option-btn" role="option" data-lang="${code}" aria-selected="${selected}">
        <span class="lang-flag-slot" aria-hidden="true">${FLAG_SVGS[code] || ""}</span>
        <span>${entry.langLabel}</span>
      </button>`;
    }).join("");
  }

  function formatStarCount(count) {
    if (count >= 1000) return `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    return String(count);
  }

  function applyRepoStars(count) {
    if (!repoGithubBtn || !repoStarsCount) return;
    const num = Number(count);
    if (Number.isFinite(num) && num >= 100) {
      repoStarsCount.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.3l-5.8 3.07 1.11-6.47-4.7-4.58 6.49-.94L12 2.5Z"/></svg><span>${formatStarCount(num)}</span>`;
      repoStarsCount.hidden = false;
      repoGithubBtn.classList.add("has-stars");
    } else {
      repoStarsCount.hidden = true;
      repoGithubBtn.classList.remove("has-stars");
    }
  }

  function initRepoStars() {
    const STARS_CACHE_KEY = "supercord_repo_stars_v1";
    const STARS_TTL = 30 * 60 * 1000;
    try {
      const raw = window.localStorage.getItem(STARS_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.stars === "number") {
          applyRepoStars(parsed.stars);
          if (Date.now() - (parsed.updatedAt || 0) < STARS_TTL) return;
        }
      }
    } catch {}

    fetch("https://api.github.com/repos/MVP-Savyn/SuperCord", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data.stargazers_count !== "number") return;
        applyRepoStars(data.stargazers_count);
        try {
          window.localStorage.setItem(
            STARS_CACHE_KEY,
            JSON.stringify({ stars: data.stargazers_count, updatedAt: Date.now() })
          );
        } catch {}
      })
      .catch(() => {});
  }

  let repoStarsInitialized = false;
  let catalogInitialized = false;
  let deferredHydrated = false;
  let cardEls = [];
  let cardInners = [];

  function syncReducedMotionSvg() {
    if (!cardsDeckGrid) return;
    const fileGroup = cardsDeckGrid.querySelector(".inf-file");
    const motions = cardsDeckGrid.querySelectorAll("animateMotion");
    motions.forEach((m) => {
      if (reducedMotion.matches) {
        m.setAttribute("repeatCount", "0");
        m.setAttribute("begin", "indefinite");
      } else {
        m.setAttribute("repeatCount", "indefinite");
        m.setAttribute("begin", "0s");
      }
    });
    if (fileGroup) {
      if (reducedMotion.matches) {
        fileGroup.setAttribute("transform", "translate(84, 26)");
      } else {
        fileGroup.removeAttribute("transform");
      }
    }
  }

  function applyLanguage(lang) {
    copy = t(lang);
    document.documentElement.lang = lang;
    document.title = copy.meta.title;
    if (metaDescEl) metaDescEl.setAttribute("content", copy.meta.description);

    if (activeLangCode) activeLangCode.textContent = copy.langCode;
    btnLangSwitcher?.setAttribute("aria-label", copy.langSwitcherAria);
    renderLangMenu(lang);

    savynDeLabel.textContent = copy.scene1.creatorLabel;
    ctaFeaturesLabel.textContent = copy.scene1.ctaFeatures;
    if (skipDownloadLabel) skipDownloadLabel.textContent = copy.scene1.skipToDownload;
    btnSkipToDownload?.setAttribute("aria-label", copy.scene1.skipToDownload);
    backToIntroLabel.textContent = copy.scene2.backBtn;
    toMainLabel.textContent = copy.scene2.nextBtn;

    backToFeaturesLabel.textContent = copy.scene3.backToFeatures;
    if (toCatalogTopLabel) toCatalogTopLabel.textContent = copy.scene3.topCatalogBtn;
    donateBtnLabel.textContent = copy.scene3.donateBtn;
    scene3Title.textContent = copy.scene3.brandTitle;
    scene3Tagline.textContent = copy.scene3.tagline;
    if (backFromCatalogLabel) backFromCatalogLabel.textContent = copy.scene3.catalogBackBtn;
    if (scene4CatalogTitle) scene4CatalogTitle.textContent = copy.scene3.catalogTitle;
    if (scene4CatalogSubtitle) scene4CatalogSubtitle.textContent = copy.scene3.catalogLabel;
    repoGithubBtn?.setAttribute("aria-label", copy.scene3.repoAria);
    savynAuthorName.textContent = copy.scene3.authorName;
    savynAuthorHandle.textContent = copy.scene3.authorHandle;
    savynManifestoGhost.textContent = copy.scene3.authorManifesto;
    if (!scene3.hidden) {
      stopTypewriter();
      savynManifestoLive.textContent = copy.scene3.authorManifesto;
    }
    creditsLeadLabel.textContent = copy.scene3.creditsLead;
    if (creditsLegalNote) creditsLegalNote.textContent = copy.scene3.legalNotice;
    if (donateLegalNote) donateLegalNote.textContent = copy.scene3.legalNotice;

    linuxInstallModal?.setAttribute("aria-label", copy.linuxModal.title);
    linuxCurlCode.textContent = copy.linuxModal.cmd;
    btnCopyLinuxCmd.setAttribute("aria-label", copy.linuxModal.copyLabel);
    linuxDebLabel.textContent = copy.linuxModal.debLabel;
    linuxRpmLabel.textContent = copy.linuxModal.rpmLabel;

    donateModalTitle.textContent = copy.donateModal.title;
    donateModalDesc.textContent = copy.donateModal.desc;
    donateKofiLink.href = copy.donateModal.kofiUrl;
    donateKofiLabel.textContent = copy.donateModal.kofiLabel;
    donatePaypalLink.href = copy.donateModal.paypalUrl;
    donatePaypalLabel.textContent = copy.donateModal.paypalLabel;
    btnCloseDonateModal.setAttribute("aria-label", copy.donateModal.closeLabel);

    renderDownloadPlatformButtons(copy);

    creditsLinksWrap.innerHTML = copy.scene3.credits
      .map(
        (c) =>
          `<a class="credit-link" href="${c.url}" target="_blank" rel="noopener noreferrer">${c.name}</a>`
      )
      .join("");

    // Actualizar textos de las 5 tarjetas de Escena 2 sin reiniciar animaciones ni perder referencias
    copy.scene2.cards.forEach((card) => {
      const cardEl = cardsDeckGrid.querySelector(`.feature-card[data-card-id="${card.id}"]`);
      if (!cardEl) return;
      const titleEl = cardEl.querySelector(".card-title");
      const subEl = cardEl.querySelector(".card-subtitle");
      const btnEl = cardEl.querySelector(".card-view-btn");
      if (titleEl) titleEl.textContent = card.title;
      if (btnEl) {
        btnEl.textContent = copy.scene2.viewBtn;
        btnEl.dataset.plugin = card.plugin;
      }
      if (card.subtitle) {
        if (subEl) {
          subEl.textContent = card.subtitle;
        } else {
          const p = document.createElement("p");
          p.className = "card-subtitle";
          p.textContent = card.subtitle;
          cardEl.querySelector(".card-copy")?.appendChild(p);
        }
      } else if (subEl) {
        subEl.remove();
      }
    });
  }

  function ensureHydrated() {
    if (deferredHydrated) return;
    deferredHydrated = true;

    const backEmblemHtml = renderCardBackEmblem();
    cardsDeckGrid.innerHTML = copy.scene2.cards
      .map((card, idx) => {
        const subtitleHtml = card.subtitle
          ? `<p class="card-subtitle">${card.subtitle}</p>`
          : "";
        const backFaceHtml =
          idx === 0
            ? `<div class="card-face card-back" aria-hidden="true">${backEmblemHtml}</div>`
            : "";
        return `
          <article class="feature-card" data-card-id="${card.id}" data-accent="${card.accent}">
            <div class="card-3d-inner">
              <div class="card-face card-front">
                <div class="card-icon-wrap">${renderCardIllustration(card.id)}</div>
                <div class="card-copy">
                  <h2 class="card-title">${card.title}</h2>
                  ${subtitleHtml}
                </div>
                <button type="button" class="card-view-btn" data-card-id="${card.id}" data-plugin="${card.plugin}">
                  ${copy.scene2.viewBtn}
                </button>
              </div>
              ${backFaceHtml}
            </div>
          </article>`;
      })
      .join("");

    cardEls = Array.from(cardsDeckGrid.querySelectorAll(".feature-card"));
    cardInners = cardEls.map((el) => el.querySelector(".card-3d-inner"));
    syncReducedMotionSvg();
    applyLanguage(getActiveLang());

    if (!repoStarsInitialized) {
      repoStarsInitialized = true;
      initRepoStars();
    }
    if (!catalogInitialized) {
      catalogInitialized = true;
      initPluginCatalog(pluginCatalogDock, copy);
    }
  }

  function closeLangMenu() {
    if (!langSwitcherMenu || langSwitcherMenu.hidden) return;
    langSwitcherMenu.hidden = true;
    btnLangSwitcher?.setAttribute("aria-expanded", "false");
  }

  btnLangSwitcher?.addEventListener("click", (e) => {
    e.stopPropagation();
    ensureHydrated();
    const willOpen = langSwitcherMenu.hidden;
    langSwitcherMenu.hidden = !willOpen;
    btnLangSwitcher.setAttribute("aria-expanded", String(willOpen));
  });

  langSwitcherMenu?.addEventListener("click", (e) => {
    const opt = e.target.closest(".lang-option-btn");
    if (!opt) return;
    const chosen = opt.dataset.lang;
    closeLangMenu();
    if (chosen) {
      ensureHydrated();
      setActiveLang(chosen);
      applyLanguage(chosen);
    }
  });

  document.addEventListener("click", (e) => {
    if (langSwitcher && !langSwitcher.contains(e.target)) {
      closeLangMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLangMenu();
  });

  reducedMotion.addEventListener?.("change", syncReducedMotionSvg);

  let stage;
  try {
    stage = await createAquaticStage(canvas);
  } catch (err) {
    console.error("[SuperCord] No se pudo iniciar la escena 3D de agua:", err);
    return;
  }

  let tl = null;
  let scene2Tl = null;
  let scene3Tl = null;
  let typewriterTimer = null;
  let toastTimer = null;
  let scene2ToastTimer = null;
  let isTransitioning = false;

  function stopTypewriter() {
    if (typewriterTimer !== null) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
    savynManifestoLive?.classList.remove("is-typing");
  }

  function startTypewriter(fullText) {
    stopTypewriter();
    if (!savynManifestoLive) return;
    if (reducedMotion.matches) {
      savynManifestoLive.textContent = fullText;
      return;
    }
    savynManifestoLive.textContent = "";
    savynManifestoLive.classList.add("is-typing");
    let i = 0;
    typewriterTimer = setInterval(() => {
      i += 1;
      savynManifestoLive.textContent = fullText.slice(0, i);
      if (i >= fullText.length) {
        stopTypewriter();
      }
    }, 18);
  }

  function syncScene3Layout() {
    if (!scene3 || scene3.hidden || !scene3IconSpacer) return;
    const vh = Math.max(window.innerHeight, 1);
    const rect = scene3IconSpacer.getBoundingClientRect();
    if (rect.height <= 0) return;

    stage.state.exitFade = 0;

    const pxToWorldY = (py, halfVisH) => (1 - (2 * py) / vh) * halfVisH;

    // Icono 3D en z = 0.05 (halfVisH = 1.99825): siempre dentro del 6%..54% del spacer
    const pyIcon = rect.top + rect.height * 0.30;
    const iconWorldH = ((rect.height * 0.48) / vh) * 3.9965;
    stage.state.discordY = pxToWorldY(pyIcon, 1.99825);
    stage.state.discordCustomScale = Math.min(
      0.52,
      iconWorldH / (1.59 * Math.max(stage.state.discordFitScale, 0.2))
    );

    // Letras 3D en z = 0.25 (halfVisH = 1.93327): siempre dentro del 66%..90% del spacer
    const pyWord = rect.top + rect.height * 0.78;
    const wordWorldH = ((rect.height * 0.24) / vh) * 3.8665;
    stage.state.wordY = pxToWorldY(pyWord, 1.93327);
    stage.state.wordCustomScale = Math.min(
      0.86,
      wordWorldH / (0.46 * Math.max(stage.state.wordScale, 0.2))
    );

    if (reducedMotion.matches) stage.renderStatic();
  }

  window.addEventListener("resize", () => requestAnimationFrame(syncScene3Layout));
  if (typeof ResizeObserver !== "undefined" && scene3IconSpacer) {
    const spacerObs = new ResizeObserver(() => requestAnimationFrame(syncScene3Layout));
    spacerObs.observe(scene3IconSpacer);
  }
  document.fonts?.ready?.then(() => requestAnimationFrame(syncScene3Layout));

  function showScene2Toast(message) {
    scene2Toast.textContent = message;
    scene2Toast.hidden = false;
    if (scene2ToastTimer) clearTimeout(scene2ToastTimer);
    scene2ToastTimer = setTimeout(() => {
      scene2Toast.hidden = true;
    }, 3400);
  }

  function playIntro() {
    if (tl) tl.kill();
    if (scene2Tl) scene2Tl.kill();
    if (scene3Tl) scene3Tl.kill();
    stopTypewriter();
    phaseToast.hidden = true;
    scene2Toast.hidden = true;
    scene2.hidden = true;
    scene3.hidden = true;
    if (scene4) scene4.hidden = true;
    scene1.hidden = false;
    introCtaWrap.classList.remove("is-ready");
    if (btnSkipToDownload) {
      btnSkipToDownload.style.pointerEvents = "auto";
      gsap.set(btnSkipToDownload, { opacity: 1 });
    }

    const s = stage.state;
    s.exitFade = 0;
    s.discordCustomScale = 1.0;
    s.wordCustomScale = 1.0;

    if (reducedMotion.matches) {
      s.sReveal = 1;
      s.sShiftProgress = 1;
      s.sSlosh = 0.08;
      s.sPulse = 0;
      s.goldMorph = 1;
      s.wordY = -0.78;
      s.savynProgress.fill(0);
      s.supercordProgress.fill(1);
      s.discordReveal = 1;
      s.discordWaterMorph = 1;
      s.discordSlosh = 0.08;
      s.discordY = 0.48;
      stage.renderStatic();

      gsap.set(savynTopBadge, { opacity: 0, xPercent: -50, y: 0 });
      gsap.set(introCtaWrap, { opacity: 1, xPercent: -50, y: 0 });
      introCtaWrap.classList.add("is-ready");
      return;
    }

    stage.start();

    s.wordY = -0.68;
    s.goldMorph = 0;
    s.sReveal = 0;
    s.sShiftProgress = 0;
    s.sSlosh = 0.45;
    s.sPulse = 0;
    s.savynProgress.fill(0);
    s.supercordProgress.fill(0);
    s.discordReveal = 0;
    s.discordWaterMorph = 0;
    s.discordSlosh = 0;
    s.discordY = 0.48;

    gsap.set(savynTopBadge, { opacity: 0, xPercent: -50, y: 16, scale: 0.88 });
    gsap.set(introCtaWrap, { opacity: 0, xPercent: -50, y: 14 });

    tl = gsap.timeline();

    // PASO A (0.0s -> 2.1s): Foto de Savyn grande centrada + "creador:" + "Savyn"
    tl.to(
      savynTopBadge,
      { opacity: 1, y: 0, scale: 1, duration: 0.58, ease: "power3.out" },
      0.08
    )
      .to(s, { sReveal: 1, duration: 0.65, ease: "back.out(1.45)" }, 0.14)
      .to(s, { sSlosh: 0.12, duration: 0.7, ease: "power2.out" }, 0.42)
      .add(() => stage.spawnSplash(0, -0.68, 0.25, 8, 1.15, 0.62), 0.48)
      .to(
        s,
        { sShiftProgress: -1, sPulse: 0.8, sSlosh: 0.75, duration: 0.72, ease: "power3.out" },
        0.48
      )
      .to(s, { sPulse: 0, sSlosh: 0.1, duration: 0.5, ease: "power2.out" }, 0.9);

    s.savynProgress.forEach((_, idx) => {
      tl.to(
        s.savynProgress,
        { [idx]: 1, duration: 0.76, ease: "back.out(1.45)" },
        0.5 + idx * 0.068
      );
    });

    // PASO B (1.95s -> 3.0s): Desaparece foto, "avyn" vuelve a S y entra Discord NORMAL
    tl.to(
      savynTopBadge,
      { opacity: 0, y: -18, scale: 0.9, duration: 0.46, ease: "power2.inOut" },
      1.95
    );

    for (let i = s.savynProgress.length - 1; i >= 0; i--) {
      tl.to(
        s.savynProgress,
        { [i]: 0, duration: 0.34, ease: "power2.in" },
        1.98 + (s.savynProgress.length - 1 - i) * 0.04
      );
    }

    tl.to(
      s,
      {
        sShiftProgress: 0,
        wordY: -0.78,
        sPulse: 0.95,
        sSlosh: 0.88,
        duration: 0.68,
        ease: "power3.inOut"
      },
      2.1
    )
      .to(s, { sPulse: 0, sSlosh: 0.1, duration: 0.48, ease: "power2.out" }, 2.6)
      .to(s, { discordReveal: 1, duration: 0.62, ease: "back.out(1.25)" }, 2.34);

    // PASO C (3.12s -> 4.77s): El agua irrumpe desde la esquina superior derecha
    // rellenando Discord con olas y salpicaduras mientras salen las letras
    tl.add(() => stage.spawnSplash(0.72, 0.48 + 0.50, 0.18, 12, 1.9, 1.25), 3.12)
      .to(
        s,
        {
          discordWaterMorph: 1,
          discordSlosh: 1.15,
          duration: 1.65,
          ease: "sine.inOut"
        },
        3.12
      )
      .to(s, { discordSlosh: 0.14, duration: 1.0, ease: "power2.out" }, 4.35)
      .to(s, { goldMorph: 1, duration: 1.05, ease: "power2.inOut" }, 3.18)
      .add(() => stage.spawnSplash(0, -0.78, 0.25, 10, 1.65, 0.82), 3.25)
      .to(
        s,
        {
          sShiftProgress: 1,
          sPulse: 0.9,
          sSlosh: 0.9,
          duration: 0.78,
          ease: "power3.out"
        },
        3.22
      )
      .to(s, { sPulse: 0, sSlosh: 0.1, duration: 0.55, ease: "power2.out" }, 3.82);

    s.supercordProgress.forEach((_, idx) => {
      tl.to(
        s.supercordProgress,
        { [idx]: 1, duration: 0.74, ease: "back.out(1.42)" },
        3.24 + idx * 0.052
      );
    });

    // PASO D (4.82s): Botón cristal de agua "Ver características principales"
    tl.to(
      introCtaWrap,
      {
        opacity: 1,
        y: 0,
        duration: 0.52,
        ease: "power3.out",
        onStart: () => {
          introCtaWrap.classList.add("is-ready");
        }
      },
      4.82
    );
  }

  function playDeckDeal() {
    if (scene2Tl) scene2Tl.kill();
    scene2Toast.hidden = true;
    scene2.hidden = false;
    scene2.scrollTop = 0;

    // Limpiar transformaciones previas para medir las posiciones reales del grid
    gsap.set(cardEls, { clearProps: "transform,opacity,zIndex" });
    gsap.set(cardInners, { clearProps: "transform" });
    gsap.set(scene2Nav, { clearProps: "transform,opacity" });

    if (reducedMotion.matches) {
      cardsDeckGrid.classList.remove("is-dealing");
      gsap.fromTo(
        cardEls,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, stagger: 0.04, ease: "power2.out" }
      );
      gsap.fromTo(
        scene2Nav,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: "power2.out", onComplete: () => { isTransitioning = false; } }
      );
      return;
    }

    cardsDeckGrid.classList.add("is-dealing");

    const isNarrow = window.innerWidth < 640;
    const cx = window.innerWidth * 0.5;
    const cy = isNarrow
      ? Math.min(window.innerHeight * 0.44, 320)
      : Math.min(window.innerHeight * 0.46, 390);

    const offsets = cardEls.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        dx: cx - (r.left + r.width * 0.5),
        dy: cy - (r.top + r.height * 0.5)
      };
    });

    // Colocar las 5 cartas en el centro (Carta 1 delante, 2..5 detrás como baraja)
    const backCardContents = cardEls
      .slice(1)
      .flatMap((el) => Array.from(el.querySelectorAll(".card-icon-wrap, .card-copy, .card-view-btn")));
    gsap.set(backCardContents, { opacity: 0 });

    cardEls.forEach((el, idx) => {
      const { dx, dy } = offsets[idx];
      gsap.set(el, {
        x: dx,
        y: idx === 0 ? dy + 20 : dy,
        scale: idx === 0 ? 0.76 : 1.05,
        opacity: 0,
        zIndex: 20 - idx
      });
    });
    gsap.set(cardInners[0], { rotateY: -360, rotateX: 8 });
    gsap.set(scene2Nav, { opacity: 0, y: 14 });

    scene2Tl = gsap.timeline({
      onComplete: () => {
        cardsDeckGrid.classList.remove("is-dealing");
        gsap.set(cardEls, { clearProps: "zIndex,transform" });
        gsap.set(cardInners, { clearProps: "transform" });
        gsap.set(backCardContents, { clearProps: "opacity" });
        isTransitioning = false;
      }
    });

    // Beat 1 (0.00s -> 0.90s): Tarjeta 1 ampliada en el centro dando una vuelta completa en 3D
    scene2Tl
      .to(
        cardEls[0],
        {
          x: offsets[0].dx,
          y: offsets[0].dy,
          scale: isNarrow ? 1.02 : 1.15,
          opacity: 1,
          duration: 0.90,
          ease: "power3.out"
        },
        0.0
      )
      .to(
        cardInners[0],
        {
          rotateY: 0,
          rotateX: 0,
          duration: 0.90,
          ease: "power3.out"
        },
        0.0
      );

    // Beat 2 (0.86s -> 1.30s): Asoman por arriba los bordes de las tarjetas 2..5 como baraja
    for (let idx = 1; idx < cardEls.length; idx++) {
      scene2Tl.to(
        cardEls[idx],
        {
          x: offsets[idx].dx,
          y: offsets[idx].dy - idx * (isNarrow ? 10 : 14),
          scale: (isNarrow ? 1.02 : 1.15) - idx * 0.032,
          opacity: 1,
          duration: 0.28,
          ease: "back.out(1.5)"
        },
        0.86 + (idx - 1) * 0.04
      );
    }

    // Beat 3 (1.34s -> 1.84s): Tarjeta 1 se desliza primero a su posición en el grid
    scene2Tl.to(
      cardEls[0],
      {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.50,
        ease: "power3.inOut"
      },
      1.34
    );

    // Beat 4 (1.62s -> 2.12s): Las otras 4 se reparten rápido a sus posiciones + aparece contenido + nav
    scene2Tl
      .to(
        cardEls.slice(1),
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.36,
          stagger: 0.055,
          ease: "power3.out"
        },
        1.62
      )
      .to(
        backCardContents,
        {
          opacity: 1,
          duration: 0.24,
          ease: "power2.out"
        },
        1.68
      )
      .to(
        scene2Nav,
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
          ease: "power3.out"
        },
        1.88
      );
  }

  function goToScene2() {
    ensureHydrated();
    if (isTransitioning || !scene2.hidden) return;
    isTransitioning = true;
    if (tl) tl.kill();
    phaseToast.hidden = true;
    introCtaWrap.classList.remove("is-ready");
    if (btnSkipToDownload) btnSkipToDownload.style.pointerEvents = "none";

    const s = stage.state;
    s.exitFade = 0;

    if (reducedMotion.matches) {
      s.discordReveal = 0;
      s.sReveal = 0;
      s.supercordProgress.fill(0);
      stage.renderStatic();
      scene1.hidden = true;
      playDeckDeal();
      return;
    }

    stage.spawnSplash(0, 0.25, 0.2, 10, 1.7, 1.0);

    const exitTl = gsap.timeline({
      onComplete: () => {
        scene1.hidden = true;
        playDeckDeal();
      }
    });

    exitTl
      .to([introCtaWrap, btnSkipToDownload], { opacity: 0, duration: 0.32, ease: "power2.in" }, 0)
      .to(
        s,
        {
          discordReveal: 0,
          sReveal: 0,
          duration: 0.46,
          ease: "power2.in"
        },
        0
      )
      .to(
        s.supercordProgress,
        {
          endArray: s.supercordProgress.map(() => 0),
          duration: 0.38,
          ease: "power2.in"
        },
        0
      );
  }

  function backToScene1() {
    if (isTransitioning || scene2.hidden) return;
    isTransitioning = true;
    if (scene2Tl) scene2Tl.kill();
    if (scene3Tl) scene3Tl.kill();
    stopTypewriter();
    cardsDeckGrid.classList.remove("is-dealing");
    scene2Toast.hidden = true;
    scene3.hidden = true;

    const s = stage.state;
    s.exitFade = 0;
    s.discordCustomScale = 1.0;
    s.wordCustomScale = 1.0;
    s.goldMorph = 1;

    const leaveTl = gsap.timeline({
      onComplete: () => {
        scene2.hidden = true;
        scene1.hidden = false;
        if (btnSkipToDownload) btnSkipToDownload.style.pointerEvents = "auto";
        gsap.set(savynTopBadge, { opacity: 0, xPercent: -50, y: 0 });
        if (reducedMotion.matches) {
          s.discordReveal = 1;
          s.discordWaterMorph = 1;
          s.sReveal = 1;
          s.sShiftProgress = 1;
          s.wordY = -0.78;
          s.supercordProgress.fill(1);
          stage.renderStatic();
          gsap.set([introCtaWrap, btnSkipToDownload], { opacity: 1 });
          gsap.set(introCtaWrap, { xPercent: -50, y: 0 });
          introCtaWrap.classList.add("is-ready");
          isTransitioning = false;
          return;
        }
        stage.start();
        s.wordY = -0.78;
        s.sShiftProgress = 1;
        s.discordWaterMorph = 1;
        s.discordSlosh = 0.25;
        s.discordY = 0.48;
        s.savynProgress.fill(0);
        const restoreTl = gsap.timeline({
          onComplete: () => {
            introCtaWrap.classList.add("is-ready");
            isTransitioning = false;
          }
        });
        restoreTl
          .to(s, { discordReveal: 1, sReveal: 1, duration: 0.55, ease: "back.out(1.25)" }, 0)
          .to(
            s.supercordProgress,
            {
              endArray: s.supercordProgress.map(() => 1),
              duration: 0.48,
              ease: "power3.out"
            },
            0.06
          )
          .to(s, { discordSlosh: 0.14, duration: 0.55, ease: "power2.out" }, 0.15)
          .fromTo(
            introCtaWrap,
            { opacity: 0, xPercent: -50, y: 14 },
            { opacity: 1, xPercent: -50, y: 0, duration: 0.42, ease: "power3.out" },
            0.18
          )
          .to(btnSkipToDownload, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0.22);
      }
    });

    leaveTl.to([cardEls, scene2Nav], { opacity: 0, duration: 0.26, ease: "power2.in" }, 0);
  }

  function enterScene3Now() {
    ensureHydrated();
    stage.ensureDeferredReady();
    scene1.hidden = true;
    scene2.hidden = true;
    if (scene4) scene4.hidden = true;
    scene3.hidden = false;
    scene3.scrollTop = 0;

    const s = stage.state;
    s.exitFade = 0;
    s.goldMorph = 1;
    s.sShiftProgress = 1;
    s.savynProgress.fill(0);
    s.discordWaterMorph = 1;
    s.discordSlosh = 0.22;
    syncScene3Layout();
    requestAnimationFrame(syncScene3Layout);

    const heroEls = scene3.querySelectorAll(".scene3-topbar, .scene3-hero, #scene3Credits");
    const sigCopy = scene3.querySelector(".savyn-signature-copy");

    bubbleCascadeCta?.classList.remove("is-expanded");
    gsap.set([heroEls, sigCopy, savynFinalAvatar], { clearProps: "transform,opacity" });

    if (reducedMotion.matches) {
      s.discordReveal = 1;
      s.sReveal = 1;
      s.supercordProgress.fill(1);
      stage.renderStatic();
      savynManifestoLive.textContent = copy.scene3.authorManifesto;
      bubbleCascadeCta?.classList.add("is-expanded");
      isTransitioning = false;
      return;
    }

    stage.start();
    s.discordReveal = 0;
    s.sReveal = 0;
    s.supercordProgress.fill(0);
    savynManifestoLive.textContent = "";

    gsap.set(heroEls, { opacity: 0, y: 14 });
    gsap.set(sigCopy, { opacity: 0, x: -10 });
    gsap.set(savynFinalAvatar, { opacity: 0, scale: 0.94, x: 0, y: 0 });

    scene3Tl = gsap.timeline({
      onComplete: () => {
        gsap.set(scene3.querySelector(".scene3-hero"), { clearProps: "transform,opacity" });
        syncScene3Layout();
        isTransitioning = false;
      }
    });

    scene3Tl
      .to(s, { discordReveal: 1, duration: 0.68, ease: "back.out(1.25)" }, 0.04)
      .to(s, { sReveal: 1, duration: 0.56, ease: "back.out(1.35)" }, 0.12)
      .to(s, { discordSlosh: 0.12, duration: 0.72, ease: "power2.out" }, 0.18);

    s.supercordProgress.forEach((_, idx) => {
      scene3Tl.to(
        s.supercordProgress,
        { [idx]: 1, duration: 0.56, ease: "back.out(1.35)" },
        0.15 + idx * 0.04
      );
    });

    scene3Tl
      .to(
        heroEls,
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.08,
          ease: "power3.out"
        },
        0.12
      )
      .to(
        savynFinalAvatar,
        { opacity: 1, scale: 1, duration: 0.42, ease: "power2.out" },
        0.26
      )
      .to(
        sigCopy,
        {
          opacity: 1,
          x: 0,
          duration: 0.34,
          ease: "power2.out"
        },
        0.38
      )
      .add(() => bubbleCascadeCta?.classList.add("is-expanded"), 0.56)
      .add(() => startTypewriter(copy.scene3.authorManifesto), 0.46);
  }

  function goDirectToScene3() {
    ensureHydrated();
    if (isTransitioning || !scene3.hidden) return;
    isTransitioning = true;
    if (tl) tl.kill();
    if (scene2Tl) scene2Tl.kill();
    if (scene3Tl) scene3Tl.kill();
    stopTypewriter();
    phaseToast.hidden = true;
    introCtaWrap.classList.remove("is-ready");
    if (btnSkipToDownload) btnSkipToDownload.style.pointerEvents = "none";

    if (reducedMotion.matches) {
      enterScene3Now();
      return;
    }

    const s = stage.state;
    const exitS1 = gsap.timeline({
      onComplete: enterScene3Now
    });

    exitS1
      .to([savynTopBadge, introCtaWrap, btnSkipToDownload], { opacity: 0, duration: 0.24, ease: "power2.in" }, 0)
      .to(s, { discordReveal: 0, sReveal: 0, duration: 0.28, ease: "power2.in" }, 0)
      .to(
        s.supercordProgress,
        { endArray: s.supercordProgress.map(() => 0), duration: 0.22, ease: "power2.in" },
        0
      )
      .to(
        s.savynProgress,
        { endArray: s.savynProgress.map(() => 0), duration: 0.22, ease: "power2.in" },
        0
      );
  }

  function goToScene3() {
    ensureHydrated();
    if (isTransitioning || !scene3.hidden) return;
    isTransitioning = true;
    if (scene2Tl) scene2Tl.kill();
    if (scene3Tl) scene3Tl.kill();
    stopTypewriter();
    scene2Toast.hidden = true;
    cardsDeckGrid.classList.remove("is-dealing");

    const exitS2 = gsap.timeline({
      onComplete: enterScene3Now
    });

    exitS2.to([cardEls, scene2Nav], { opacity: 0, duration: 0.26, ease: "power2.in" }, 0);
  }

  function goToScene4() {
    ensureHydrated();
    if (isTransitioning || !scene4 || !scene4.hidden) return;
    isTransitioning = true;
    if (scene3Tl) scene3Tl.kill();
    stopTypewriter();

    const s = stage.state;
    const leaveS3 = gsap.timeline({
      onComplete: () => {
        scene3.hidden = true;
        scene4.hidden = false;
        scene4.scrollTop = 0;
        s.discordReveal = 0;
        s.sReveal = 0;
        s.supercordProgress.fill(0);
        s.exitFade = 0;

        if (reducedMotion.matches) {
          stage.renderStatic();
          isTransitioning = false;
          return;
        }
        gsap.fromTo(
          scene4.querySelector(".scene4-inner"),
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            ease: "power3.out",
            onComplete: () => {
              gsap.set(scene4.querySelector(".scene4-inner"), { clearProps: "transform,opacity" });
              isTransitioning = false;
            }
          }
        );
      }
    });

    leaveS3
      .to(scene3.querySelector(".scene3-inner"), { opacity: 0, duration: 0.22, ease: "power2.in" }, 0)
      .to(s, { discordReveal: 0, sReveal: 0, duration: 0.26, ease: "power2.in" }, 0)
      .to(
        s.supercordProgress,
        { endArray: s.supercordProgress.map(() => 0), duration: 0.22, ease: "power2.in" },
        0
      )
      .set(scene3.querySelector(".scene3-inner"), { clearProps: "opacity" });
  }

  function backFromCatalogToScene3() {
    if (isTransitioning || !scene4 || scene4.hidden) return;
    isTransitioning = true;

    const leaveS4 = gsap.timeline({
      onComplete: enterScene3Now
    });

    leaveS4
      .to(scene4.querySelector(".scene4-inner"), { opacity: 0, y: 12, duration: 0.22, ease: "power2.in" }, 0)
      .set(scene4.querySelector(".scene4-inner"), { clearProps: "transform,opacity" });
  }

  function backToScene2() {
    ensureHydrated();
    if (isTransitioning || scene3.hidden) return;
    isTransitioning = true;
    if (scene3Tl) scene3Tl.kill();
    stopTypewriter();

    const s = stage.state;
    const leaveS3 = gsap.timeline({
      onComplete: () => {
        scene3.hidden = true;
        bubbleCascadeCta?.classList.remove("is-expanded");
        s.exitFade = 0;
        s.discordCustomScale = 1.0;
        s.wordCustomScale = 1.0;
        s.wordY = -0.78;
        s.discordY = 0.48;
        s.discordReveal = 0;
        s.sReveal = 0;
        s.supercordProgress.fill(0);
        scene2.hidden = false;
        scene2.scrollTop = 0;
        gsap.set(cardEls, { clearProps: "transform,opacity,zIndex" });
        gsap.set(cardInners, { clearProps: "transform" });
        gsap.set(scene2Nav, { clearProps: "transform,opacity" });
        if (reducedMotion.matches) {
          stage.renderStatic();
          isTransitioning = false;
          return;
        }
        gsap.fromTo(
          [cardEls, scene2Nav],
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.04,
            ease: "power3.out",
            onComplete: () => {
              gsap.set([cardEls, scene2Nav], { clearProps: "transform,opacity" });
              isTransitioning = false;
            }
          }
        );
      }
    });

    leaveS3
      .to(scene3.querySelector(".scene3-inner"), { opacity: 0, duration: 0.24, ease: "power2.in" }, 0)
      .to(s, { discordReveal: 0, sReveal: 0, duration: 0.28, ease: "power2.in" }, 0)
      .to(
        s.supercordProgress,
        {
          endArray: s.supercordProgress.map(() => 0),
          duration: 0.24,
          ease: "power2.in"
        },
        0
      )
      .set(scene3.querySelector(".scene3-inner"), { clearProps: "opacity" });
  }

  btnToFeatures?.addEventListener("click", goToScene2);
  btnSkipToDownload?.addEventListener("click", goDirectToScene3);
  btnBackToIntro?.addEventListener("click", backToScene1);
  btnToMain?.addEventListener("click", goToScene3);
  btnBackToFeatures?.addEventListener("click", backToScene2);
  btnToCatalog?.addEventListener("click", goToScene4);
  btnBackFromCatalog?.addEventListener("click", backFromCatalogToScene3);

  cardsDeckGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".card-view-btn");
    if (!btn) return;
    const cardId = btn.dataset.cardId;
    const plugin = btn.dataset.plugin;
    window.dispatchEvent(
      new CustomEvent("supercord:open-simulator", { detail: { cardId, plugin } })
    );
    simulator.open(cardId);
  });

  window.addEventListener("supercord:open-simulator", (e) => {
    const cardId = e.detail?.cardId;
    if (cardId && !e.defaultPrevented && !document.getElementById("discordSimModal")?.open) {
      simulator.open(cardId);
    }
  });

  // Arrancar la intro 3D al instante y preparar Escena 2, estrellas y catálogo en segundo plano
  playIntro();
  if (typeof requestIdleCallback === "function") {
    requestIdleCallback(() => ensureHydrated(), { timeout: 600 });
  } else {
    requestAnimationFrame(() => setTimeout(ensureHydrated, 80));
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootSuperCord);
} else {
  bootSuperCord();
}
