/**
 * SuperCord Web — Iconografía lineal pura animada (Fase 2)
 * Trazo fino uniforme (1.75), sin textos ni números dentro del dibujo,
 * respetando prefers-reduced-motion.
 */

const INFINITY_PATH_D =
  "M 60 36 C 68 22, 92 18, 98 29 C 103 38, 97 50, 84 50 C 72 50, 65 42, 60 36 C 55 30, 48 22, 36 22 C 23 22, 17 34, 22 43 C 28 54, 52 50, 60 36 Z";

export function renderCardIllustration(cardId) {
  switch (cardId) {
    case "unlimited-files":
      return `
        <svg viewBox="0 0 120 72" fill="none" aria-hidden="true" class="card-illus card-illus--unlimited-files">
          <defs>
            <path id="scInfPath" d="${INFINITY_PATH_D}" />
          </defs>
          <path class="illus-inf-track" d="${INFINITY_PATH_D}" stroke="rgba(168, 212, 245, 0.28)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
          <path class="illus-inf-pulse" d="${INFINITY_PATH_D}" stroke="#bae6fd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <g class="inf-file">
            <rect x="-7" y="-8.5" width="14" height="17" rx="2.4" fill="#071d38" stroke="#e0f2fe" stroke-width="1.75" stroke-linejoin="round" />
            <path d="M 2.5 -8.5 V -4.5 H 7" stroke="#e0f2fe" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M -3.5 0 H 3.5 M -3.5 4 H 1.5" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round" />
            <animateMotion class="inf-file-motion" dur="4.6s" repeatCount="indefinite" rotate="0">
              <mpath href="#scInfPath" />
            </animateMotion>
          </g>
        </svg>`;

    case "screenshare-4k":
      return `
        <svg viewBox="0 0 120 72" fill="none" aria-hidden="true" class="card-illus card-illus--screenshare-4k">
          <rect class="illus-sse-halo" x="27" y="7" width="66" height="46" rx="9" stroke="rgba(125, 211, 252, 0.34)" stroke-width="1.25" />
          <rect x="31" y="11" width="58" height="38" rx="6.5" fill="rgba(14, 58, 102, 0.34)" stroke="#bae6fd" stroke-width="1.9" />
          <path class="illus-sse-arrow" d="M 61.5 21.5 L 70.5 29.5 L 61.5 37.5 V 32.7 C 55.2 33.1 51.3 35.1 48.4 39.1 C 48.8 30.8 53.7 25.5 61.5 24.5 Z" fill="#e0f2fe" stroke="#bae6fd" stroke-width="0.9" stroke-linejoin="round" />
          <path d="M 60 49 V 56.5" stroke="#bae6fd" stroke-width="2.1" stroke-linecap="round" />
          <path d="M 47 56.5 H 73" stroke="#bae6fd" stroke-width="2.4" stroke-linecap="round" />
        </svg>`;

    case "watch-together":
      return `
        <svg viewBox="0 0 120 72" fill="none" aria-hidden="true" class="card-illus card-illus--watch-together">
          <defs>
            <clipPath id="scYtClip">
              <path d="M 60 16 C 73.5 16, 83.2 16.8, 85.6 19.2 C 88 21.6, 88.6 27.2, 88.6 36 C 88.6 44.8, 88 50.4, 85.6 52.8 C 83.2 55.2, 73.5 56, 60 56 C 46.5 56, 36.8 55.2, 34.4 52.8 C 32 50.4, 31.4 44.8, 31.4 36 C 31.4 27.2, 32 21.6, 34.4 19.2 C 36.8 16.8, 46.5 16, 60 16 Z" />
            </clipPath>
          </defs>
          <path class="illus-yt-ripple" d="M 60 11 C 76.2 11, 87.2 12, 90.2 15 C 93.2 18, 93.8 25.4, 93.8 36 C 93.8 46.6, 93.2 54, 90.2 57 C 87.2 60, 76.2 61, 60 61 C 43.8 61, 32.8 60, 29.8 57 C 26.8 54, 26.2 46.6, 26.2 36 C 26.2 25.4, 26.8 18, 29.8 15 C 32.8 12, 43.8 11, 60 11 Z" stroke="rgba(125, 211, 252, 0.36)" stroke-width="1.35" />
          <path d="M 60 16 C 73.5 16, 83.2 16.8, 85.6 19.2 C 88 21.6, 88.6 27.2, 88.6 36 C 88.6 44.8, 88 50.4, 85.6 52.8 C 83.2 55.2, 73.5 56, 60 56 C 46.5 56, 36.8 55.2, 34.4 52.8 C 32 50.4, 31.4 44.8, 31.4 36 C 31.4 27.2, 32 21.6, 34.4 19.2 C 36.8 16.8, 46.5 16, 60 16 Z" fill="rgba(14, 78, 128, 0.32)" stroke="#bae6fd" stroke-width="1.85" />
          <g clip-path="url(#scYtClip)">
            <path class="illus-wave-track illus-wave-track--back" d="M 0 47 Q 7.5 42.5, 15 47 T 30 47 T 45 47 T 60 47 T 75 47 T 90 47 T 105 47 T 120 47 T 135 47 T 150 47 V 64 H 0 Z" fill="rgba(56, 189, 248, 0.16)" />
            <path class="illus-wave-track illus-wave-track--front" d="M 0 48.5 Q 7.5 44, 15 48.5 T 30 48.5 T 45 48.5 T 60 48.5 T 75 48.5 T 90 48.5 T 105 48.5 T 120 48.5 T 135 48.5 T 150 48.5" stroke="rgba(186, 230, 253, 0.56)" stroke-width="1.3" stroke-linecap="round" />
            <path d="M 38 20.5 C 49 18.5, 68 18.5, 79 20.5" stroke="rgba(224, 247, 255, 0.34)" stroke-width="1.4" stroke-linecap="round" />
          </g>
          <path d="M 55 28.2 L 69.2 36 L 55 43.8 Z" fill="rgba(224, 242, 254, 0.88)" stroke="#e0f2fe" stroke-width="1.4" stroke-linejoin="round" />
          <circle class="illus-yt-bubble illus-yt-bubble--1" cx="94" cy="20" r="2.1" stroke="rgba(186, 230, 253, 0.72)" stroke-width="1.15" />
          <circle class="illus-yt-bubble illus-yt-bubble--2" cx="25.5" cy="23.5" r="1.6" stroke="rgba(125, 211, 252, 0.65)" stroke-width="1.1" />
        </svg>`;

    case "local-cinema":
      return `
        <svg viewBox="0 0 120 72" fill="none" aria-hidden="true" class="card-illus card-illus--local-cinema">
          <path class="illus-arc illus-arc--1" d="M 51 21.5 A 11 11 0 0 1 69 21.5" stroke="#e0f2fe" stroke-width="1.75" stroke-linecap="round" />
          <path class="illus-arc illus-arc--2" d="M 45 16 A 18 18 0 0 1 75 16" stroke="#bae6fd" stroke-width="1.75" stroke-linecap="round" />
          <path class="illus-arc illus-arc--3" d="M 39 10.5 A 25 25 0 0 1 81 10.5" stroke="#7dd3fc" stroke-width="1.75" stroke-linecap="round" />
          <path d="M 36 30 A 3.2 3.2 0 0 1 39.2 26.8 H 51 L 55 31.2 H 80.8 A 3.2 3.2 0 0 1 84 34.4 V 56.8 A 3.2 3.2 0 0 1 80.8 60 H 39.2 A 3.2 3.2 0 0 1 36 56.8 Z" stroke="#bae6fd" stroke-width="1.8" stroke-linejoin="round" fill="rgba(10, 40, 74, 0.48)" />
          <path d="M 36 37 H 84" stroke="rgba(168, 212, 245, 0.42)" stroke-width="1.45" stroke-linecap="round" />
        </svg>`;

    case "stremio-connect":
      return `
        <svg viewBox="0 0 120 72" fill="none" aria-hidden="true" class="card-illus card-illus--stremio-connect">
          <path class="illus-prism-glow" d="M 60 6 L 92 36 L 60 66 L 28 36 Z" stroke="rgba(192, 132, 252, 0.34)" stroke-width="1.4" stroke-linejoin="round" />
          <path d="M 60 11 L 87 36 L 60 61 L 33 36 Z" stroke="#d8b4fe" stroke-width="1.75" stroke-linejoin="round" fill="rgba(76, 29, 149, 0.24)" />
          <path d="M 60 17 L 80 36 L 60 55 L 40 36 Z" stroke="rgba(216, 180, 254, 0.32)" stroke-width="1.25" stroke-linejoin="round" />
          <path d="M 55.5 28.5 L 69 36 L 55.5 43.5 Z" stroke="#f3e8ff" stroke-width="1.75" stroke-linejoin="round" fill="rgba(192, 132, 252, 0.28)" />
        </svg>`;

    default:
      return "";
  }
}

export function renderCardBackEmblem() {
  return `
    <svg viewBox="0 0 64 48" width="44" height="34" fill="none" aria-hidden="true" class="card-back-emblem">
      <path d="M53.85 4.04A52.6 52.6 0 0 0 40.74 0a36 36 0 0 0-1.68 3.42 48.8 48.8 0 0 0-14.56 0A36 36 0 0 0 22.82 0 53 53 0 0 0 9.7 4.05C1.4 16.33-.86 28.3.27 40.1a52.9 52.9 0 0 0 16.09 8.08 38.9 38.9 0 0 0 3.44-5.56 34.2 34.2 0 0 1-5.42-2.59c.45-.33.9-.67 1.33-1a37.8 37.8 0 0 0 32.16 0c.44.35.88.7 1.33 1a34.3 34.3 0 0 1-5.44 2.6 38.5 38.5 0 0 0 3.45 5.55 52.6 52.6 0 0 0 16.08-8.08C64.62 26.42 61.05 14.56 53.85 4.04Z" stroke="rgba(168, 212, 245, 0.34)" stroke-width="1.6" stroke-linejoin="round" />
      <circle cx="22.8" cy="26.5" r="4.2" stroke="rgba(168, 212, 245, 0.3)" stroke-width="1.5" />
      <circle cx="41.2" cy="26.5" r="4.2" stroke="rgba(168, 212, 245, 0.3)" stroke-width="1.5" />
    </svg>`;
}
