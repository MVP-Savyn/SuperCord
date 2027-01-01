/**
 * SuperCord Web — Reproductor silencioso de vistas previas en vídeo
 * Preparado para reproducir múltiples vídeos por característica/plugin en bucle,
 * 100% sin sonido y sin errores de consola ni peticiones 404 mientras aún no existan archivos.
 *
 * Cuando tengas los vídeos listos, colócalos en `docs/assets/videos/` y añádelos
 * como lista de objetos en CARD_VIDEO_SOURCES:
 *   { id: "clip-1", label: "Nombre de la función", src: "assets/videos/..." }
 * Los botones inferiores solo aparecen automáticamente cuando una vista tiene > 1 vídeo.
 */

import { t } from "./i18n.js";
import { renderCardIllustration } from "./illustrations.js";

export const CARD_VIDEO_SOURCES = {
  "unlimited-files": [],
  "screenshare-4k": [],
  "watch-together": [],
  "local-cinema": [],
  "stremio-connect": []
};

const CLOSE_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
const PLAY_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5L8 5.5Z"/></svg>`;
const PAUSE_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1"/><rect x="13.5" y="5" width="4.5" height="14" rx="1"/></svg>`;

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getCardClips(cardId) {
  const raw = CARD_VIDEO_SOURCES[cardId];
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry) => entry && typeof entry.src === "string" && entry.src.trim().length > 0)
    .map((entry, idx) => ({
      id: String(entry.id || `clip-${idx + 1}`),
      label: String(entry.label || `Vídeo ${idx + 1}`),
      src: entry.src.trim()
    }));
}

export function initDiscordSimulator() {
  const dialog = document.getElementById("discordSimModal");
  if (!dialog) {
    return { open: () => {}, close: () => {} };
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeCardId = "unlimited-files";
  let activeClipIndex = 0;
  let activeVideoEl = null;

  function disposeActiveVideo() {
    if (!activeVideoEl) return;
    try {
      activeVideoEl.pause();
      activeVideoEl.removeAttribute("src");
      activeVideoEl.load();
    } catch {}
    activeVideoEl = null;
  }

  function showPlaceholder(stageEl, card, videoCopy) {
    stageEl.innerHTML = `
      <div class="video-placeholder">
        <div class="video-placeholder-icon">${renderCardIllustration(card.id)}</div>
        <p class="video-placeholder-title">${escapeHtml(videoCopy.pendingTitle)}</p>
        <p class="video-placeholder-sub">${escapeHtml(videoCopy.pendingSub)}</p>
      </div>`;
  }

  function mountSilentVideo(stageEl, clip, card, videoCopy) {
    const videoEl = document.createElement("video");
    videoEl.className = "preview-silent-video";
    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.volume = 0;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.preload = "metadata";
    videoEl.setAttribute("muted", "");
    videoEl.setAttribute("loop", "");
    videoEl.setAttribute("playsinline", "");
    videoEl.setAttribute("disablepictureinpicture", "");
    videoEl.setAttribute("disableremoteplayback", "");
    videoEl.setAttribute("aria-label", `${card.title} — ${clip.label}`);

    videoEl.addEventListener("volumechange", () => {
      if (!videoEl.muted || videoEl.volume !== 0) {
        videoEl.muted = true;
        videoEl.volume = 0;
      }
    });

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "video-play-toggle";
    const syncToggle = () => {
      const paused = videoEl.paused;
      toggleBtn.innerHTML = paused ? PLAY_ICON : PAUSE_ICON;
      toggleBtn.setAttribute("aria-label", paused ? "Reproducir vídeo" : "Pausar vídeo");
    };
    toggleBtn.addEventListener("click", () => {
      if (videoEl.paused) {
        videoEl.muted = true;
        videoEl.volume = 0;
        videoEl.play()?.catch(() => {});
      } else {
        videoEl.pause();
      }
      syncToggle();
    });
    videoEl.addEventListener("play", syncToggle);
    videoEl.addEventListener("pause", syncToggle);

    videoEl.addEventListener(
      "error",
      () => {
        disposeActiveVideo();
        showPlaceholder(stageEl, card, videoCopy);
      },
      { once: true }
    );

    videoEl.addEventListener(
      "loadeddata",
      () => {
        if (videoEl !== activeVideoEl) return;
        videoEl.muted = true;
        videoEl.volume = 0;
        if (!reducedMotion.matches) {
          videoEl.play()?.catch(() => {});
        }
        syncToggle();
      },
      { once: true }
    );

    stageEl.innerHTML = "";
    stageEl.appendChild(videoEl);
    if (reducedMotion.matches) {
      stageEl.appendChild(toggleBtn);
      syncToggle();
    }
    activeVideoEl = videoEl;
    videoEl.src = clip.src;
  }

  function render(cardId, clipIndex = 0) {
    disposeActiveVideo();
    const copy = t();
    const cards = copy.scene2.cards;
    const card = cards.find((c) => c.id === cardId) || cards[0];
    const videoCopy = copy.videoModal;
    const clips = getCardClips(card.id);
    const safeIndex = clips.length ? Math.max(0, Math.min(clipIndex, clips.length - 1)) : 0;

    activeCardId = card.id;
    activeClipIndex = safeIndex;
    dialog.dataset.accent = card.accent === "purple" ? "purple" : "aqua";

    const clipTabsHtml =
      clips.length > 1
        ? `
        <nav class="video-modal-tabs" aria-label="Seleccionar vídeo de demostración">
          ${clips
            .map(
              (clip, idx) => `
              <button
                type="button"
                class="video-modal-tab${idx === safeIndex ? " active" : ""}${card.accent === "purple" ? " is-purple" : ""}"
                data-action="switch-clip"
                data-clip-index="${idx}"
                aria-pressed="${idx === safeIndex}"
              >${escapeHtml(clip.label)}</button>`
            )
            .join("")}
        </nav>`
        : "";

    dialog.innerHTML = `
      <div class="video-modal-shell">
        <header class="video-modal-header">
          <div class="video-modal-title-group">
            <h1 id="simWindowTitle" class="video-modal-title">${escapeHtml(card.title)}</h1>
            <span class="video-modal-plugin">${escapeHtml(card.plugin)}</span>
          </div>
          <button type="button" class="video-modal-close" data-action="close" aria-label="${escapeHtml(videoCopy.closeLabel)}" autofocus>
            ${CLOSE_ICON}
          </button>
        </header>

        <div class="video-stage-frame" id="videoStageFrame"></div>
        ${clipTabsHtml}
      </div>`;

    const stageEl = dialog.querySelector("#videoStageFrame");
    const activeClip = clips[safeIndex];
    if (!activeClip) {
      showPlaceholder(stageEl, card, videoCopy);
      return;
    }
    mountSilentVideo(stageEl, activeClip, card, videoCopy);
  }

  function closeModal() {
    if (!dialog.open) return;
    disposeActiveVideo();
    dialog.close();
  }

  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
    disposeActiveVideo();
  });

  // Fallback obligatorio de Modern Web Guidance para closedby="any"
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) {
        pressedOutside = false;
        closeModal();
      }
    });
  }

  dialog.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === "close") {
      closeModal();
    } else if (action === "switch-clip") {
      const nextIdx = Number(btn.dataset.clipIndex);
      if (Number.isInteger(nextIdx) && nextIdx !== activeClipIndex) {
        render(activeCardId, nextIdx);
      }
    }
  });

  return {
    open(cardId = "unlimited-files", clipIndex = 0) {
      render(cardId, clipIndex);
      if (!dialog.open) {
        dialog.showModal();
      }
    },
    close() {
      closeModal();
    }
  };
}
