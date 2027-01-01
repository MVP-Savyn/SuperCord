/**
 * SuperCord Web — Catálogo Oficial 100% Automático (GitHub topic:supercord-plugin)
 * Descubre los repositorios dinámicamente por `topic:supercord-plugin`, enlaza cada
 * tarjeta entera a su GitHub Pages, muestra el icono propio de cada plugin principal
 * y usa las mismas descripciones resumidas de las tarjetas de Discord (ES/EN/PT/FR).
 */

import { getActiveLang, t } from "./i18n.js";

const CACHE_KEY = "supercord_web_catalog_v2";
const CACHE_TTL_MS = 30 * 60 * 1000;
const GITHUB_SEARCH_URL =
  "https://api.github.com/search/repositories?q=user:MVP-Savyn+topic:supercord-plugin&sort=updated&per_page=100";
const SNAPSHOT_URL = "./catalog-snapshot.json";

const ICONS = {
  discordp2p: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8Z"/></svg>`,
  screenshareenhanced: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M4 3C2.895 3 2 3.895 2 5v10c0 1.105.895 2 2 2h6.8v1.8H8a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2h-2.8V17H20c1.105 0 2-.895 2-2V5c0-1.105-.895-2-2-2H4Zm8.55 3.65a.65.65 0 0 1 1.1-.46l3.05 3.05a.65.65 0 0 1 0 .92l-3.05 3.05a.65.65 0 0 1-1.1-.46v-1.48c-2.3.14-3.85.94-4.95 2.48-.12.16-.38.07-.37-.14.12-3.02 2.02-5.1 5.32-5.48V6.65Z"/></svg>`,
  cinemacord: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="3"/><polygon points="10 9.2 15.8 12 10 14.8 10 9.2" fill="currentColor" stroke="none"/></svg>`,
  module: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M12 12 20 7.5M12 12v9M12 12 4 7.5"/></svg>`,
  external: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.3l-5.8 3.07 1.11-6.47-4.7-4.58 6.49-.94L12 2.5Z"/></svg>`
};

const DISCORD_CARD_SHORT_COPY = {
  cinemacord: {
    es: "Reproduce y comparte cualquier contenido en llamadas de voz: YouTube sin anuncios, archivos locales, Stremio y enlaces HLS/fMP4.",
    en: "Play and share any kind of content inside voice calls: ad-free YouTube, local files, Stremio, and HLS/fMP4 streams.",
    pt: "Reproduza e partilhe qualquer conteúdo em chamadas: YouTube sem anúncios, ficheiros locais, Stremio e HLS/fMP4.",
    fr: "Lisez et partagez tout type de contenu en appel : YouTube sans pub, fichiers locaux, Stremio et flux HLS/fMP4."
  },
  screenshareenhanced: {
    es: "Comparte pantalla a máxima calidad y hasta 120 fps, gastando muy pocos recursos y sin tocar las APIs de Discord.",
    en: "Share your screen at max quality up to 120 fps with minimal CPU/GPU usage and zero Discord streaming APIs.",
    pt: "Partilhe o ecrã em qualidade máxima até 120 fps, com baixíssimo consumo e sem usar as APIs do Discord.",
    fr: "Partage d'écran en qualité maximale jusqu'à 120 fps, très léger et sans utiliser les API de Discord."
  },
  discordp2p: {
    es: "Envía archivos pesados gratis (0 €) saltándote el límite de 10 MB de Discord, con reproductor web y Watch Together.",
    en: "Send huge files for free (0 €) bypassing Discord's 10 MB limit, with a built-in web player and Watch Together.",
    pt: "Envie ficheiros grandes grátis (0 €) sem o limite de 10 MB do Discord, com leitor web e Watch Together.",
    fr: "Envoyez de gros fichiers gratuitement (0 €) sans la limite de 10 Mo de Discord, avec lecteur web et Watch Together."
  }
};

function normPluginKey(raw) {
  return String(raw || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function pickPluginVisual(repoName) {
  const key = normPluginKey(repoName);
  if (key.includes("discordp2p")) return { svg: ICONS.discordp2p, tone: "aqua" };
  if (key.includes("screenshare")) return { svg: ICONS.screenshareenhanced, tone: "aqua" };
  if (key.includes("cinemacord")) return { svg: ICONS.cinemacord, tone: "purple" };
  return { svg: ICONS.module, tone: "aqua" };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidHttpsUrl(raw) {
  if (typeof raw !== "string" || !raw.trim()) return false;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function resolvePluginPagesUrl(repo) {
  if (isValidHttpsUrl(repo?.homepage)) {
    return repo.homepage.trim();
  }
  const owner = String(
    repo?.owner?.login || String(repo?.full_name || "").split("/")[0] || ""
  )
    .trim()
    .toLowerCase();
  const name = String(repo?.name || "").trim();
  if (owner && name && repo?.has_pages !== false) {
    return `https://${encodeURIComponent(owner)}.github.io/${encodeURIComponent(name)}/`;
  }
  return isValidHttpsUrl(repo?.html_url) ? repo.html_url.trim() : null;
}

function sanitizeI18nMap(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    const lk = String(k || "").trim().toLowerCase();
    if (!lk || !v || typeof v !== "object") continue;
    const short = typeof v.short === "string" ? v.short.trim() : "";
    const summary = typeof v.summary === "string" ? v.summary.trim() : "";
    if (short || summary) {
      out[lk] = { short, summary };
    }
  }
  return Object.keys(out).length ? out : null;
}

function pickLocalizedDesc(item, lang) {
  const norm = String(lang || "es").trim().toLowerCase();
  const base = norm.split("-")[0];

  if (item.i18n && typeof item.i18n === "object") {
    const exact = item.i18n[norm];
    if (exact?.short || exact?.summary) return exact.short || exact.summary;
    const prefix = item.i18n[base];
    if (prefix?.short || prefix?.summary) return prefix.short || prefix.summary;
  }

  const key = normPluginKey(item.name);
  const localMap = DISCORD_CARD_SHORT_COPY[key];
  if (localMap) {
    return localMap[norm] || localMap[base] || localMap.es;
  }

  return item.desc || item.fullName;
}

function sanitizeRawRepo(repo) {
  return {
    name: repo?.name,
    full_name: repo?.full_name,
    owner: repo?.owner?.login ? { login: repo.owner.login } : null,
    description: repo?.description,
    homepage: repo?.homepage,
    has_pages: repo?.has_pages,
    html_url: repo?.html_url,
    stargazers_count: repo?.stargazers_count,
    archived: Boolean(repo?.archived),
    disabled: Boolean(repo?.disabled),
    i18n: sanitizeI18nMap(repo?.i18n)
  };
}

function normalizeRepos(rawItems) {
  if (!Array.isArray(rawItems)) return [];
  const items = [];
  for (const repo of rawItems) {
    const name = String(repo?.name || "").trim();
    if (!name || name.toLowerCase() === "supercord") continue;
    if (repo?.archived || repo?.disabled) continue;
    const targetUrl = resolvePluginPagesUrl(repo);
    if (!isValidHttpsUrl(targetUrl)) continue;
    const starsNum = Number(repo?.stargazers_count);
    items.push({
      name: name.replaceAll("-", " "),
      desc: String(repo?.description || "").trim(),
      fullName: String(repo?.full_name || "").trim(),
      i18n: sanitizeI18nMap(repo?.i18n),
      targetUrl,
      stars: Number.isFinite(starsNum) && starsNum > 0 ? starsNum : 0
    });
  }
  return items;
}

function readCache() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(items) {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ updatedAt: Date.now(), items })
    );
  } catch {}
}

function syncMobileCatalogMirror(html) {
  const mobileBody = document.getElementById("mobileCatalogBody");
  if (mobileBody) mobileBody.innerHTML = html;
}

function renderLoading(containerEl, scene3Copy) {
  const skeletonCard = `
    <div class="catalog-card is-skeleton" aria-hidden="true">
      <div class="catalog-card-top">
        <span class="catalog-skeleton-icon"></span>
        <span class="catalog-skeleton-line title"></span>
      </div>
      <span class="catalog-skeleton-line body"></span>
      <span class="catalog-skeleton-line body short"></span>
    </div>`;
  const stripHtml = `<div class="catalog-strip">${skeletonCard}${skeletonCard}${skeletonCard}</div>`;
  containerEl.innerHTML = `
    <p class="catalog-label">${escapeHtml(scene3Copy.catalogLoading)}</p>
    ${stripHtml}`;
  syncMobileCatalogMirror(stripHtml);
}

function renderEmpty(containerEl, scene3Copy) {
  const emptyHtml = `<p class="catalog-empty">${escapeHtml(scene3Copy.catalogEmpty)}</p>`;
  containerEl.innerHTML = `
    <p class="catalog-label">${escapeHtml(scene3Copy.catalogLabel)}</p>
    ${emptyHtml}`;
  syncMobileCatalogMirror(emptyHtml);
}

function renderCatalog(containerEl, items, scene3Copy, lang = getActiveLang()) {
  if (!items.length) {
    renderEmpty(containerEl, scene3Copy);
    return;
  }

  const cardsHtml = items
    .map((item) => {
      const visual = pickPluginVisual(item.name);
      const starsBadge =
        item.stars > 0
          ? `<span class="catalog-stars tabular" aria-label="${item.stars} ★">${ICONS.star}<span>${item.stars}</span></span>`
          : "";
      const descText = pickLocalizedDesc(item, lang);
      const descHtml = descText
        ? `<p class="catalog-card-desc">${escapeHtml(descText)}</p>`
        : "";

      return `
        <a
          class="catalog-card"
          data-tone="${visual.tone}"
          href="${escapeHtml(item.targetUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeHtml(item.name)}"
        >
          <div class="catalog-card-top">
            <span class="catalog-icon-badge ${visual.tone}">${visual.svg}</span>
            <h2 class="catalog-card-name">${escapeHtml(item.name)}</h2>
            ${starsBadge}
            <span class="catalog-open-arrow" aria-hidden="true">${ICONS.external}</span>
          </div>
          ${descHtml}
        </a>`;
    })
    .join("");

  const stripHtml = `<div class="catalog-strip">${cardsHtml}</div>`;
  containerEl.innerHTML = `
    <p class="catalog-label">${escapeHtml(scene3Copy.catalogLabel)}</p>
    ${stripHtml}`;
  syncMobileCatalogMirror(stripHtml);

  const scene3El = containerEl.closest("#scene3");
  if (scene3El) {
    scene3El.classList.toggle("has-catalog-overflow", items.length > 3);
  }
  window.dispatchEvent(
    new CustomEvent("supercord:catalog-rendered", { detail: { count: items.length } })
  );
}

async function fetchJsonItems(url, headers = {}) {
  const res = await fetch(url, { headers });
  if (!res.ok) return null;
  const data = await res.json();
  return Array.isArray(data?.items) ? data.items : null;
}

function mergeI18nFromSnapshot(remoteItems, snapItems) {
  if (!Array.isArray(snapItems) || !snapItems.length) return remoteItems;
  const byFull = new Map();
  for (const s of snapItems) {
    const k = String(s?.full_name || s?.name || "").toLowerCase();
    if (k && s?.i18n) byFull.set(k, s.i18n);
  }
  return remoteItems.map((r) => {
    const k = String(r?.full_name || r?.name || "").toLowerCase();
    const i18n = r?.i18n || byFull.get(k) || null;
    return i18n ? { ...r, i18n } : r;
  });
}

export function initPluginCatalog(containerEl, copy) {
  if (!containerEl) return;
  let currentCopy = copy.scene3;
  let latestNormalized = [];

  window.addEventListener("supercord:lang-change", (e) => {
    const nextLang = e?.detail?.lang || getActiveLang();
    currentCopy = t(nextLang).scene3;
    if (latestNormalized.length) {
      renderCatalog(containerEl, latestNormalized, currentCopy, nextLang);
    }
  });

  const cached = readCache();
  const cachedItems = cached ? normalizeRepos(cached.items) : [];
  if (cachedItems.length) {
    latestNormalized = cachedItems;
    renderCatalog(containerEl, cachedItems, currentCopy, getActiveLang());
    if (Date.now() - (cached.updatedAt || 0) < CACHE_TTL_MS) {
      return;
    }
  } else {
    renderLoading(containerEl, currentCopy);
  }

  fetchJsonItems(GITHUB_SEARCH_URL, {
    Accept: "application/vnd.github+json"
  })
    .then(async (remoteItems) => {
      if (remoteItems) {
        const snapItems = await fetchJsonItems(SNAPSHOT_URL).catch(() => null);
        const enriched = mergeI18nFromSnapshot(remoteItems, snapItems).map(sanitizeRawRepo);
        const normalized = normalizeRepos(enriched);
        if (normalized.length) {
          latestNormalized = normalized;
          writeCache(enriched);
          renderCatalog(containerEl, normalized, currentCopy, getActiveLang());
          return;
        }
      }
      if (!cachedItems.length) {
        const snapItems = await fetchJsonItems(SNAPSHOT_URL).catch(() => null);
        const normalizedSnap = normalizeRepos(snapItems);
        if (normalizedSnap.length) {
          latestNormalized = normalizedSnap;
          writeCache(snapItems.map(sanitizeRawRepo));
          renderCatalog(containerEl, normalizedSnap, currentCopy, getActiveLang());
        } else {
          renderEmpty(containerEl, currentCopy);
        }
      }
    })
    .catch(async () => {
      if (cachedItems.length) return;
      const snapItems = await fetchJsonItems(SNAPSHOT_URL).catch(() => null);
      const normalizedSnap = normalizeRepos(snapItems);
      if (normalizedSnap.length) {
        latestNormalized = normalizedSnap;
        writeCache(snapItems.map(sanitizeRawRepo));
        renderCatalog(containerEl, normalizedSnap, currentCopy, getActiveLang());
      } else {
        renderEmpty(containerEl, currentCopy);
      }
    });
}
