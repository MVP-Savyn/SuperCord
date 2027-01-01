/**
 * SuperCord Web — Motor 3D Unificado de Agua Marina Optimizado (Three.js)
 * - Un solo lienzo WebGL con el fondo de cáusticas submarinas dentro de la misma escena
 *   para que el agua (IOR 1.333–1.345) REFRACTE ópticamente el fondo en tiempo real.
 * - Icono oficial de Discord normal (Blurple #5865F2) que se transforma en agua marina
 *   oxigenada con relieve analítico de olas (4 ondas direccionales) y reflejos coherentes
 *   sobre las crestas, manteniendo la cara frontal plana (cero pliegues diagonales).
 * - Rastro sutil de micro-burbujas al mover el ratón/dedo que flotan lentamente hacia arriba
 *   y explotan en pequeños arcos radiales al final de su vida.
 * - Optimizado para móviles poco potentes: detección de tier + fallback de FPS en vivo,
 *   `transmissionResolutionScale`, solo 2 materiales físicos compartidos (icono + letras),
 *   geometría adaptable y pausa automática con pestaña oculta.
 */

import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { createUnderwaterBackdrop } from "./underwater-bg.js";

const DISCORD_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 96">
  <path fill-rule="evenodd" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
</svg>`;

function detectPerformanceTier() {
  const isCoarse = window.matchMedia("(pointer: coarse)").matches;
  const w = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  if ((isCoarse || w < 768) && (cores <= 4 || mem <= 4)) return "low";
  if (isCoarse || w < 900) return "medium";
  return "high";
}

const isGecko =
  /gecko\/\d/i.test(navigator.userAgent) && !/like gecko/i.test(navigator.userAgent);

function getTargetDpr(tier) {
  const raw = window.devicePixelRatio || 1;
  if (tier === "low") return Math.min(raw, 1.25);
  if (tier === "medium") return Math.min(raw, 1.5);
  // Suavizado muy ligero en escritorios no-Gecko con escala baja (sin penalizar móviles ni pantallas HiDPI)
  if (!isGecko && raw < 1.4) return Math.min(raw * 1.15, 1.5);
  return Math.min(raw, 2.0);
}

/**
 * Entorno PMREM submarino amplio y coherente:
 * reflectores superiores más anchos producen cintas fluidas de luz sobre las crestas
 * del relieve ondulante del agua en lugar de puntos aislados.
 */
function createOceanEnvironment(pmrem) {
  const envScene = new THREE.Scene();

  const domeGeom = new THREE.SphereGeometry(12, 20, 14);
  const domeMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vDir;
      void main() {
        float h = vDir.y * 0.5 + 0.5;
        vec3 deep = vec3(0.008, 0.028, 0.062);
        vec3 mid  = vec3(0.018, 0.088, 0.175);
        vec3 top  = vec3(0.095, 0.310, 0.520);
        vec3 col = mix(deep, mid, smoothstep(0.1, 0.55, h));
        col = mix(col, top, smoothstep(0.55, 1.0, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  envScene.add(new THREE.Mesh(domeGeom, domeMat));

  // Parche solar amplio y bandas de cielo marino para reflejos naturales en crestas
  const skyBrightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.85, 2.55, 3.1) });
  const skySoftMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.52, 1.32, 2.05) });
  const bounceMat = new THREE.MeshBasicMaterial({ color: 0x0e5c8e });

  const topDisc = new THREE.Mesh(new THREE.CircleGeometry(4.2, 24), skyBrightMat);
  topDisc.position.set(0.4, 6.0, 1.4);
  topDisc.rotation.x = Math.PI * 0.5;
  envScene.add(topDisc);

  const keyStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 8.0), skyBrightMat);
  keyStrip.position.set(-4.6, 2.6, 4.4);
  keyStrip.lookAt(0, 0, 0);
  envScene.add(keyStrip);

  const rimStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 7.0), skySoftMat);
  rimStrip.position.set(5.0, 1.5, 3.5);
  rimStrip.lookAt(0, 0, 0);
  envScene.add(rimStrip);

  const lowerBounce = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), bounceMat);
  lowerBounce.position.set(0, -6.0, 1.0);
  lowerBounce.rotation.x = -Math.PI * 0.5;
  envScene.add(lowerBounce);

  const rt = pmrem.fromScene(envScene, 0.045);

  domeGeom.dispose();
  domeMat.dispose();
  topDisc.geometry.dispose();
  keyStrip.geometry.dispose();
  rimStrip.geometry.dispose();
  lowerBounce.geometry.dispose();
  skyBrightMat.dispose();
  skySoftMat.dispose();
  bounceMat.dispose();

  return rt.texture;
}

const FILL_FRONT_GLSL = `
  // Frente de inundación ondulante entrando desde la esquina superior derecha del icono
  float computeDiscordFillFront(vec2 p, float t, float fillProg, out float distFromInlet) {
    vec2 inlet = vec2(0.78, 0.58);
    vec2 rel = p - inlet;
    // Alcance diagonal/radial ponderado por gravedad (0 arriba-derecha -> ~1.98 abajo-izquierda)
    distFromInlet = length(rel * vec2(0.82, 1.06));
    float waveAxis = p.x * 0.68 - p.y * 0.73;
    float slosh = sin(waveAxis * 5.6 - t * 8.4) * 0.11
                + sin(waveAxis * 10.8 + t * 11.6) * 0.048
                + cos(p.x * 4.4 + t * 6.8) * 0.045;
    float env = sin(clamp(fillProg, 0.0, 1.0) * 3.14159265);
    return mix(-0.10, 2.32, fillProg) + slosh * (0.30 + 0.70 * env);
  }
`;

/**
 * Crea un MeshPhysicalMaterial de agua marina con relieve analítico de 4 olas direccionales:
 * - Devuelve altura y gradiente exactos (`vec3(h, dHdx, dHdy)`), asegurando coherencia
 *   entre la forma del relieve ondulante, la refracción y los reflejos en las crestas.
 * - `uOxygen` añade cuerpo de agua oxigenada y brillo suave en crestas sin volverla opaca.
 * - `uFillProgress` controla la entrada progresiva del agua desde la esquina superior derecha.
 * - Mantiene `transformed.z` plano en vértices para evitar pliegues diagonales.
 */
function createWaterMaterial(extraOpts = {}, cacheKey = "supercord-sea-water-v9") {
  const uniforms = {
    uTime: { value: 0 },
    uFluidity: { value: extraOpts.initialFluidity ?? 1.0 },
    uSlosh: { value: extraOpts.initialSlosh ?? 0.0 },
    uWaveFreq: { value: extraOpts.waveFreq ?? 6.5 },
    uXyWobble: { value: extraOpts.xyWobble ?? 0.008 },
    uRippleStrength: { value: extraOpts.rippleStrength ?? 0.055 },
    uPresence: { value: extraOpts.presence ?? 0.92 },
    uOxygen: { value: extraOpts.oxygen ?? 0.0 },
    uFillProgress: { value: extraOpts.initialFill ?? 1.0 },
    uGoldMix: { value: extraOpts.initialGoldMix ?? 0.0 }
  };

  const mat = new THREE.MeshPhysicalMaterial({
    color: extraOpts.color ?? new THREE.Color(0xf4fbff),
    emissive: extraOpts.emissive ?? new THREE.Color(0x000000),
    transmission: extraOpts.transmission ?? 1.0,
    ior: extraOpts.ior ?? 1.333,
    thickness: extraOpts.thickness ?? 0.55,
    roughness: extraOpts.roughness ?? 0.015,
    metalness: 0.0,
    clearcoat: extraOpts.clearcoat ?? 1.0,
    clearcoatRoughness: extraOpts.clearcoatRoughness ?? 0.012,
    attenuationColor: extraOpts.attenuationColor ?? new THREE.Color(0x0ea5e9),
    attenuationDistance: extraOpts.attenuationDistance ?? 6.2,
    envMapIntensity: extraOpts.envMapIntensity ?? 1.05,
    specularIntensity: 1.0,
    specularColor: new THREE.Color(0xffffff),
    transparent: false,
    depthWrite: true
  });

  mat.userData.waterUniforms = uniforms;
  mat.customProgramCacheKey = () => cacheKey;

  const seaSurfaceFn = `
    // Altura + gradiente analítico de 4 olas direccionales no ortogonales (sin patrón de rejilla)
    vec3 seaSurfaceHeightAndGrad(vec2 p, float t, float freq) {
      vec2 q = p * freq;
      float h = 0.0;
      vec2 g = vec2(0.0);

      vec2 d1 = vec2(0.88, 0.47);
      float ph1 = dot(q, d1) * 1.15 + t * 1.65;
      h += 0.44 * sin(ph1);
      g += d1 * (0.44 * 1.15 * cos(ph1));

      vec2 d2 = vec2(-0.42, 0.91);
      float ph2 = dot(q, d2) * 1.48 - t * 1.32 + 1.1;
      h += 0.30 * sin(ph2);
      g += d2 * (0.30 * 1.48 * cos(ph2));

      vec2 d3 = vec2(0.65, -0.76);
      float ph3 = dot(q, d3) * 2.15 + t * 2.05 + 2.4;
      h += 0.17 * sin(ph3);
      g += d3 * (0.17 * 2.15 * cos(ph3));

      vec2 d4 = vec2(-0.92, -0.39);
      float ph4 = dot(q, d4) * 3.10 - t * 2.45 + 0.6;
      h += 0.09 * sin(ph4);
      g += d4 * (0.09 * 3.10 * cos(ph4));

      return vec3(h, g.x, g.y);
    }
  `;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uWaterTime = uniforms.uTime;
    shader.uniforms.uFluidity = uniforms.uFluidity;
    shader.uniforms.uSlosh = uniforms.uSlosh;
    shader.uniforms.uWaveFreq = uniforms.uWaveFreq;
    shader.uniforms.uXyWobble = uniforms.uXyWobble;
    shader.uniforms.uRippleStrength = uniforms.uRippleStrength;
    shader.uniforms.uPresence = uniforms.uPresence;
    shader.uniforms.uOxygen = uniforms.uOxygen;
    shader.uniforms.uFillProgress = uniforms.uFillProgress;
    shader.uniforms.uGoldMix = uniforms.uGoldMix;

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uWaterTime;
        uniform float uFluidity;
        uniform float uSlosh;
        uniform float uXyWobble;
        uniform float uFillProgress;
        varying vec3 vWaterLocalPos;
        `
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vWaterLocalPos = position;
        {
          // Alineación exacta 1:1 durante el llenado; la ondulación de silueta entra al final
          float wobbleGate = smoothstep(0.82, 1.0, uFillProgress);
          float wobbleAmp = uFluidity * wobbleGate * (uXyWobble + uSlosh * 0.042);
          transformed.x += sin(position.y * 2.05 + uWaterTime * 1.95) * wobbleAmp;
          transformed.y += cos(position.x * 1.95 - uWaterTime * 1.72) * wobbleAmp;
        }
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vWaterLocalPos;
        uniform float uWaterTime;
        uniform float uFluidity;
        uniform float uSlosh;
        uniform float uWaveFreq;
        uniform float uRippleStrength;
        uniform float uPresence;
        uniform float uOxygen;
        uniform float uFillProgress;
        uniform float uGoldMix;
        ${FILL_FRONT_GLSL}
        ${seaSurfaceFn}
        `
      )
      .replace(
        "#include <clipping_planes_fragment>",
        `#include <clipping_planes_fragment>
        float _scWaterMeniscus = 0.0;
        if (uFillProgress < 0.998) {
          float _distInlet;
          float _frontR = computeDiscordFillFront(vWaterLocalPos.xy, uWaterTime, uFillProgress, _distInlet);
          float _waterSigned = _frontR - _distInlet;
          if (_waterSigned < -0.015) discard;
          float _fillEnv = sin(clamp(uFillProgress, 0.0, 1.0) * 3.14159265);
          _scWaterMeniscus = exp(-max(0.0, _waterSigned) * 11.5) * _fillEnv;
        }
        `
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        {
          vec3 sg = seaSurfaceHeightAndGrad(vWaterLocalPos.xy, uWaterTime, uWaveFreq);
          float geoNormalDelta = length(fwidth(normal));
          float ripAA = 1.0 / (1.0 + geoNormalDelta * 2.8);
          float ripAmp = uFluidity * ripAA * (uRippleStrength + uSlosh * (uRippleStrength * 1.55)) * (1.0 + _scWaterMeniscus * 1.15);
          normal = normalize(normal + vec3(-sg.y, -sg.z, 0.0) * ripAmp);
        }
        `
      )
      .replace(
        "#include <clearcoat_normal_fragment_maps>",
        `#include <clearcoat_normal_fragment_maps>
        {
          vec3 csg = seaSurfaceHeightAndGrad(vWaterLocalPos.xy, uWaterTime, uWaveFreq);
          float ccNormalDelta = length(fwidth(clearcoatNormal));
          float cripAA = 1.0 / (1.0 + ccNormalDelta * 2.8);
          float cripAmp = uFluidity * cripAA * (uRippleStrength * 1.18 + uSlosh * (uRippleStrength * 1.75)) * (1.0 + _scWaterMeniscus * 1.15);
          clearcoatNormal = normalize(clearcoatNormal + vec3(-csg.y, -csg.z, 0.0) * cripAmp);
        }
        `
      )
      .replace(
        "#include <tonemapping_fragment>",
        `
        {
          vec3 oxSg = seaSurfaceHeightAndGrad(vWaterLocalPos.xy, uWaterTime, uWaveFreq);
          vec3 vwDir = normalize(vViewPosition);
          vec3 nrm = normalize(normal);
          float ndv = clamp(abs(dot(vwDir, nrm)), 0.0, 1.0);
          // Antialiasing analítico en espacio de pantalla + atenuación suave en el borde de silueta (evita dientes HDR)
          float rimDelta = length(fwidth(nrm));
          float rimAA = 1.0 / (1.0 + rimDelta * 3.4);
          float silRoll = smoothstep(0.0, 0.14, ndv);

          float fres = pow(1.0 - ndv, 2.8) * (0.35 + 0.65 * silRoll);
          float crispEdge = pow(1.0 - ndv, 4.4) * rimAA * silRoll;

          float crest = smoothstep(0.02, 0.84, oxSg.x);
          float slopeMag = clamp(length(oxSg.yz) * 0.42, 0.0, 1.0);

          // Cuerpo de agua oxigenada y brillo suave en crestas (valles quedan más profundos y claros)
          vec3 aeratedBody = vec3(0.09, 0.34, 0.56) * (0.10 + 0.14 * crest) * uOxygen;
          vec3 crestSheen  = vec3(0.58, 0.88, 1.0) * pow(crest, 2.0) * (0.08 + 0.14 * slopeMag) * uOxygen * rimAA;
          // Reflejos dorados suaves solo en las crestas (mantiene intacta la transparencia del agua)
          vec3 goldCrestSheen = vec3(1.0, 0.84, 0.30) * pow(crest, 2.0) * (0.12 + 0.16 * slopeMag) * uGoldMix * rimAA;
          // Espuma oxigenada en el frente ondulante que avanza rellenando el icono
          vec3 foamCrest   = vec3(0.72, 0.95, 1.0) * _scWaterMeniscus * 0.56;

          // Menisco Fresnel cristalino escalado por uPresence y con reflejo dorado en uGoldMix (en espacio lineal pre-tonemapping)
          vec3 rimTint = mix(vec3(0.28, 0.78, 1.0), vec3(1.0, 0.78, 0.24), uGoldMix);
          vec3 crispTint = mix(vec3(0.92, 0.99, 1.0), vec3(1.0, 0.95, 0.76), uGoldMix);
          vec3 waterRim = rimTint * fres * (0.28 * uPresence)
            + crispTint * crispEdge * (0.52 * uPresence);

          gl_FragColor.rgb += (aeratedBody + crestSheen + goldCrestSheen + waterRim + foamCrest) * uFluidity;
        }
        #include <tonemapping_fragment>
        `
      );
  };

  return mat;
}

/**
 * Limpia puntos duplicados o micro-retrocesos en la costura M/Z de SVGLoader
 * para que el biselado de ExtrudeGeometry no genere muescas invertidas.
 */
function cleanContourPoints(rawPts, minDist = 0.22) {
  const out = [];
  for (const pt of rawPts) {
    if (out.length === 0 || pt.distanceTo(out[out.length - 1]) >= minDist) {
      out.push(pt.clone());
    }
  }
  while (out.length > 2 && out[out.length - 1].distanceTo(out[0]) < minDist) {
    out.pop();
  }
  let changed = true;
  let guard = 0;
  while (changed && guard++ < 6 && out.length > 4) {
    changed = false;
    for (let i = 0; i < out.length; i++) {
      const prev = out[(i - 1 + out.length) % out.length];
      const curr = out[i];
      const next = out[(i + 1) % out.length];
      const v1 = new THREE.Vector2().subVectors(curr, prev);
      const v2 = new THREE.Vector2().subVectors(next, curr);
      const l1 = v1.length();
      const l2 = v2.length();
      if (l1 < 0.001 || l2 < 0.001) {
        out.splice(i, 1);
        changed = true;
        break;
      }
      const dot = v1.dot(v2) / (l1 * l2);
      if (dot < -0.92 && Math.min(l1, l2) < 3.0) {
        out.splice(i, 1);
        changed = true;
        break;
      }
    }
  }
  return out;
}

function buildDiscordGeometry(targetSize, curveSegs, bevelSegs) {
  const loader = new SVGLoader();
  const parsed = loader.parse(DISCORD_SVG);
  const rawShapes = [];
  for (const p of parsed.paths) {
    rawShapes.push(...SVGLoader.createShapes(p));
  }

  const cleanShapes = rawShapes.map((rs) => {
    const outer = cleanContourPoints(rs.getPoints(curveSegs), 0.25);
    const s = new THREE.Shape(outer);
    s.holes = rs.holes.map((h) => {
      const holePts = cleanContourPoints(h.getPoints(Math.max(16, Math.round(curveSegs * 0.78))), 0.22);
      return new THREE.Path(holePts);
    });
    return s;
  });

  const geom = new THREE.ExtrudeGeometry(cleanShapes, {
    depth: 16,
    bevelEnabled: true,
    bevelThickness: 2.6,
    bevelSize: 1.55,
    bevelSegments: bevelSegs,
    curveSegments: curveSegs
  });
  geom.rotateX(Math.PI);
  geom.computeBoundingBox();
  geom.center();

  const b = geom.boundingBox;
  const maxDim = Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z) || 1;
  const s = targetSize / maxDim;
  geom.scale(s, s, s);
  geom.computeVertexNormals();
  return geom;
}

function buildSingleGlyph(font, ch, fontSize, penX, curveSegs, bevelSegs) {
  const shapes = font.generateShapes(ch, fontSize);
  const geom = new THREE.ExtrudeGeometry(shapes, {
    depth: 0.145,
    bevelEnabled: true,
    bevelThickness: 0.036,
    bevelSize: 0.022,
    bevelSegments: bevelSegs,
    curveSegments: curveSegs
  });
  geom.computeBoundingBox();
  const bb = geom.boundingBox;
  const centerX = (bb.min.x + bb.max.x) * 0.5;
  const centerY = (bb.min.y + bb.max.y) * 0.5;
  geom.translate(-centerX, -centerY, -0.0725);
  geom.computeVertexNormals();

  const glyphData = font.data.glyphs[ch];
  const ha = glyphData ? glyphData.ha * (fontSize / font.data.resolution) : fontSize * 0.55;
  return {
    ch,
    geom,
    advance: ha,
    centerOffsetX: penX + centerX,
    centerOffsetY: centerY
  };
}

function layoutWordGlyphs(font, word, fontSize, trackingEm, curveSegs, bevelSegs) {
  const tracking = trackingEm * fontSize;
  const items = [];
  let penX = 0;
  let minX = Infinity;
  let maxX = -Infinity;

  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const g = buildSingleGlyph(font, ch, fontSize, penX, curveSegs, bevelSegs);
    g.geom.computeBoundingBox();
    const halfW = (g.geom.boundingBox.max.x - g.geom.boundingBox.min.x) * 0.5;
    minX = Math.min(minX, g.centerOffsetX - halfW);
    maxX = Math.max(maxX, g.centerOffsetX + halfW);
    items.push(g);
    penX += g.advance + tracking;
  }

  const wordCenter = (minX + maxX) * 0.5;
  for (const item of items) {
    item.targetX = item.centerOffsetX - wordCenter;
  }
  return items;
}

export async function createAquaticStage(canvas) {
  // Iniciar la descarga de la fuente ligera (5 KB) en paralelo con WebGL/PMREM
  const fontJsonPromise = fetch("./assets/outfit-bold-3d.json").then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status} al cargar outfit-bold-3d.json`);
    return res.json();
  });

  let tier = detectPerformanceTier();
  let currentDpr = getTargetDpr(tier);

  const state = {
    running: false,
    wordY: -0.05,
    wordScale: 1.0,
    wordCustomScale: 1.0,
    goldMorph: 0.0,
    discordFitScale: 1.0,
    discordCustomScale: 1.0,
    sReveal: 0,
    sShiftProgress: 0,
    sSlosh: 0,
    sPulse: 0,
    savynProgress: [0, 0, 0, 0],
    supercordProgress: [0, 0, 0, 0, 0, 0, 0, 0],
    discordReveal: 0,
    discordWaterMorph: 0,
    discordSlosh: 0,
    discordY: 0.48,
    exitFade: 0
  };

  const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Colores especulares pre-alocados para reflejos dorados sin perder transparencia
  const SPEC_WHITE_COL = new THREE.Color(0xffffff);
  const SPEC_GOLD_COL = new THREE.Color(0xffe588);

  // =========================================================================
  // 1. ESCENA UNIFICADA THREE.JS (OPTIMIZADA POR TIER)
  // =========================================================================
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: false,
    antialias: tier !== "low",
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(currentDpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.transmissionResolutionScale = tier === "low" ? 0.65 : 0.85;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
  camera.position.set(0, 0, 6.2);

  // Post-proceso SMAA (Subpixel Morphological AA) SOLO en Gecko (Firefox / Zen Browser)
  // Se carga en segundo plano tras el primer fotograma para no retrasar el arranque en Zen/Firefox
  let geckoComposer = null;
  let geckoSmaaPass = null;
  let geckoAaScheduled = false;
  function scheduleGeckoAa() {
    if (!isGecko || tier === "low" || geckoAaScheduled) return;
    geckoAaScheduled = true;
    Promise.all([
      import("three/addons/postprocessing/EffectComposer.js"),
      import("three/addons/postprocessing/RenderPass.js"),
      import("three/addons/postprocessing/OutputPass.js"),
      import("three/addons/postprocessing/SMAAPass.js")
    ])
      .then(([{ EffectComposer }, { RenderPass }, { OutputPass }, { SMAAPass }]) => {
        if (!state.running) return;
        const w = Math.max(1, Math.round(canvas.clientWidth || window.innerWidth));
        const h = Math.max(1, Math.round(canvas.clientHeight || window.innerHeight));
        const composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new OutputPass());
        const smaaPass = new SMAAPass(1, 1);
        composer.addPass(smaaPass);
        composer.setPixelRatio(currentDpr);
        composer.setSize(w, h);
        geckoComposer = composer;
        geckoSmaaPass = smaaPass;
      })
      .catch(() => {
        geckoComposer = null;
        geckoSmaaPass = null;
      });
  }

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = createOceanEnvironment(pmrem);
  pmrem.dispose();

  const oceanBackdrop = createUnderwaterBackdrop(tier === "low");
  scene.add(oceanBackdrop.mesh);

  scene.add(new THREE.AmbientLight(0x88c8f5, 0.28));

  const sunKey = new THREE.DirectionalLight(0xf0fbff, 2.15);
  sunKey.position.set(2.2, 5.2, 4.4);
  scene.add(sunKey);

  const aquaBounce = new THREE.PointLight(0x0ea5e9, 1.45, 16);
  aquaBounce.position.set(-2.8, -3.2, 2.5);
  scene.add(aquaBounce);

  const mouseSpecLight = new THREE.PointLight(0xeefaff, 1.35, 14);
  mouseSpecLight.position.set(0, 0.8, 5.6);
  scene.add(mouseSpecLight);

  // =========================================================================
  // 2. ICONO 3D DE DISCORD (CONSTRUCCIÓN DIFERIDA TRAS EL FRAME 1)
  // =========================================================================
  const discordCurveSegs = tier === "low" ? 18 : 32;
  const discordBevelSegs = tier === "low" ? 3 : 5;

  const discordGroup = new THREE.Group();
  discordGroup.position.set(0, state.discordY, 0.05);
  discordGroup.visible = false;
  scene.add(discordGroup);

  const discordSolidUniforms = {
    uFillProgress: { value: 0.0 },
    uWaterTime: { value: 0.0 }
  };
  let discordBuilt = false;
  let discordSolidMat = null;
  let discordSolidMesh = null;
  let discordWaterMat = null;
  let discordWaterMesh = null;

  function ensureDiscordBuilt() {
    if (discordBuilt) return;
    discordBuilt = true;
    const discordGeom = buildDiscordGeometry(2.12, discordCurveSegs, discordBevelSegs);

    discordSolidMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x5865f2),
      roughness: 0.34,
      metalness: 0.04,
      envMapIntensity: 0.55,
      transparent: true,
      opacity: 1.0,
      depthWrite: true
    });
    discordSolidMat.customProgramCacheKey = () => "supercord-discord-solid-clip-v7";
    discordSolidMat.onBeforeCompile = (shader) => {
      shader.uniforms.uFillProgress = discordSolidUniforms.uFillProgress;
      shader.uniforms.uWaterTime = discordSolidUniforms.uWaterTime;

      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
          varying vec3 vSolidLocalPos;
          `
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
          vSolidLocalPos = position;
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
          varying vec3 vSolidLocalPos;
          uniform float uFillProgress;
          uniform float uWaterTime;
          ${FILL_FRONT_GLSL}
          `
        )
        .replace(
          "#include <dithering_fragment>",
          `
          if (uFillProgress > 0.001) {
            float _sDistInlet;
            float _sFrontR = computeDiscordFillFront(vSolidLocalPos.xy, uWaterTime, uFillProgress, _sDistInlet);
            float _sSigned = _sDistInlet - _sFrontR;
            if (_sSigned < -0.022) discard;
            float _edgeAlpha = smoothstep(-0.022, 0.022, _sSigned);
            float _wetLip = smoothstep(0.055, 0.0, abs(_sSigned)) * sin(clamp(uFillProgress, 0.0, 1.0) * 3.14159265);
            gl_FragColor.rgb += vec3(0.55, 0.90, 1.0) * _wetLip * 0.42;
            gl_FragColor.a *= _edgeAlpha;
          }
          #include <dithering_fragment>
          `
        );
    };
    discordSolidMesh = new THREE.Mesh(discordGeom, discordSolidMat);
    discordSolidMesh.renderOrder = 2;
    discordGroup.add(discordSolidMesh);

    discordWaterMat = createWaterMaterial(
      {
        color: new THREE.Color(0xdcf4ff),
        transmission: 0.90,
        ior: 1.345,
        thickness: 1.1,
        roughness: 0.055,
        clearcoat: 1.0,
        clearcoatRoughness: 0.042,
        attenuationColor: new THREE.Color(0x38bdf8),
        attenuationDistance: 2.9,
        envMapIntensity: 1.28,
        waveFreq: 3.1,
        xyWobble: 0.012,
        rippleStrength: 0.145,
        presence: 1.32,
        oxygen: 1.0,
        initialFill: 0.0
      },
      "supercord-discord-sea-water-v9"
    );
    discordWaterMesh = new THREE.Mesh(discordGeom, discordWaterMat);
    discordWaterMesh.renderOrder = 1;
    discordGroup.add(discordWaterMesh);
  }

  // =========================================================================
  // 3. LETRA "S" Y "Savyn" DE INICIO ("uperCord" DIFERIDO TRAS FRAME 1)
  // =========================================================================
  const fontLoader = new FontLoader();
  const fontJson = await fontJsonPromise;
  const font = fontLoader.parse(fontJson);

  const glyphCurveSegs = tier === "low" ? 7 : 12;
  const glyphBevelSegs = tier === "low" ? 2 : 3;
  const FONT_SIZE = 0.41;
  const savynLayout = layoutWordGlyphs(font, "Savyn", FONT_SIZE, -0.012, glyphCurveSegs, glyphBevelSegs);

  const wordGroup = new THREE.Group();
  wordGroup.position.set(0, state.wordY, 0.25);
  scene.add(wordGroup);

  const letterWaterMat = createWaterMaterial(
    {
      color: new THREE.Color(0xf4fbff),
      transmission: 1.0,
      ior: 1.333,
      thickness: 0.50,
      roughness: 0.048,
      clearcoat: 1.0,
      clearcoatRoughness: 0.038,
      attenuationColor: new THREE.Color(0x0ea5e9),
      attenuationDistance: 6.2,
      envMapIntensity: 1.04,
      waveFreq: 7.4,
      xyWobble: 0.008,
      rippleStrength: 0.055,
      presence: 0.92,
      oxygen: 0.0,
      initialGoldMix: 0.0
    },
    "supercord-letters-shared-v9"
  );

  const sMesh = new THREE.Mesh(savynLayout[0].geom, letterWaterMat);
  const sBaseY = savynLayout[0].centerOffsetY;
  wordGroup.add(sMesh);

  const textBaselineY = FONT_SIZE * 0.36;

  const savynMeshes = [];
  for (let i = 1; i < savynLayout.length; i++) {
    const info = savynLayout[i];
    const mesh = new THREE.Mesh(info.geom, letterWaterMat);
    mesh.visible = false;
    mesh.userData = {
      targetX: info.targetX,
      targetY: info.centerOffsetY - textBaselineY,
      prevP: 0,
      arcSign: i % 2 === 0 ? 1 : -1,
      phase: i * 0.95
    };
    wordGroup.add(mesh);
    savynMeshes.push(mesh);
  }

  const sSavynX = savynLayout[0].targetX;
  let sSupercordX = -1.04;
  const sRelY = sBaseY - textBaselineY;

  let supercordBuilt = false;
  const supercordMeshes = [];
  function ensureSupercordBuilt() {
    if (supercordBuilt) return;
    supercordBuilt = true;
    const supercordLayout = layoutWordGlyphs(font, "SuperCord", FONT_SIZE, -0.015, glyphCurveSegs, glyphBevelSegs);
    sSupercordX = supercordLayout[0].targetX;
    for (let i = 1; i < supercordLayout.length; i++) {
      const info = supercordLayout[i];
      const mesh = new THREE.Mesh(info.geom, letterWaterMat);
      mesh.visible = false;
      mesh.userData = {
        targetX: info.targetX,
        targetY: info.centerOffsetY - textBaselineY,
        prevP: 0,
        arcSign: i % 2 === 0 ? 1 : -1,
        phase: i * 0.72
      };
      wordGroup.add(mesh);
      supercordMeshes.push(mesh);
    }
  }

  function ensureDeferredReady() {
    ensureSupercordBuilt();
    ensureDiscordBuilt();
  }

  // =========================================================================
  // 3B. PARTÍCULAS DORADAS CENTELLEANTES SOBRE "SuperCord" (1 DRAW CALL)
  // =========================================================================
  const SPARKLE_COUNT = tier === "low" ? 24 : 38;
  const spPositions = new Float32Array(SPARKLE_COUNT * 3);
  const spSizes = new Float32Array(SPARKLE_COUNT);
  const spPhases = new Float32Array(SPARKLE_COUNT);
  const spSpeeds = new Float32Array(SPARKLE_COUNT);

  for (let i = 0; i < SPARKLE_COUNT; i++) {
    const tNorm = SPARKLE_COUNT > 1 ? i / (SPARKLE_COUNT - 1) : 0.5;
    spPositions[i * 3] = (tNorm - 0.5) * 2.38 + (Math.random() - 0.5) * 0.22;
    spPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.46 + 0.01;
    spPositions[i * 3 + 2] = 0.10 + Math.random() * 0.15;
    spSizes[i] = 11.0 + Math.random() * 13.0;
    spPhases[i] = Math.random() * Math.PI * 2;
    spSpeeds[i] = 0.65 + Math.random() * 0.85;
  }

  const goldSparklesGeom = new THREE.BufferGeometry();
  goldSparklesGeom.setAttribute("position", new THREE.BufferAttribute(spPositions, 3));
  goldSparklesGeom.setAttribute("aSize", new THREE.BufferAttribute(spSizes, 1));
  goldSparklesGeom.setAttribute("aPhase", new THREE.BufferAttribute(spPhases, 1));
  goldSparklesGeom.setAttribute("aSpeed", new THREE.BufferAttribute(spSpeeds, 1));

  const goldSparklesMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: currentDpr },
      uIntensity: { value: 0 },
      uDeployMaxX: { value: -1.5 },
      uScale: { value: 1.0 },
      uReducedMotion: { value: reducedMotionMq.matches ? 1.0 : 0.0 }
    },
    vertexShader: `
      attribute float aSize;
      attribute float aPhase;
      attribute float aSpeed;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uIntensity;
      uniform float uDeployMaxX;
      uniform float uScale;
      uniform float uReducedMotion;
      varying float vTwinkle;
      varying float vAlphaMask;
      void main() {
        float motion = 1.0 - uReducedMotion;
        vec3 pos = position;
        pos.y += sin(uTime * (0.9 + aSpeed * 0.45) + aPhase) * 0.032 * motion;
        pos.x += cos(uTime * (0.7 + aSpeed * 0.35) + aPhase * 1.3) * 0.022 * motion;

        float twinkle = uReducedMotion > 0.5
          ? 0.65
          : pow(0.5 + 0.5 * sin(uTime * (2.3 + aSpeed * 2.3) + aPhase), 2.5);
        vTwinkle = twinkle;

        float deployMask = 1.0 - smoothstep(uDeployMaxX + 0.02, uDeployMaxX + 0.18, position.x);
        vAlphaMask = uIntensity * deployMask;

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPos;

        if (uIntensity < 0.01 || position.x > uDeployMaxX + 0.16) {
          gl_PointSize = 0.0;
        } else {
          float sizePx = aSize * uPixelRatio * (0.65 + 0.55 * twinkle) * clamp(uScale, 0.55, 1.2);
          gl_PointSize = sizePx * (5.9 / max(1.0, -mvPos.z));
        }
      }
    `,
    fragmentShader: `
      varying float vTwinkle;
      varying float vAlphaMask;
      void main() {
        if (vAlphaMask < 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 46.0);
        float halo = exp(-d * d * 7.5);
        float star = exp(-abs(uv.x) * 26.0) * exp(-abs(uv.y) * 3.6)
                   + exp(-abs(uv.y) * 26.0) * exp(-abs(uv.x) * 3.6);

        vec3 col = mix(vec3(1.0, 0.78, 0.22), vec3(1.0, 0.98, 0.86), clamp(core + star * 0.65, 0.0, 1.0));
        float alpha = (core * 1.0 + halo * 0.48 + star * 0.78) * vAlphaMask * (0.22 + 0.88 * vTwinkle);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending
  });

  const goldSparklesPoints = new THREE.Points(goldSparklesGeom, goldSparklesMat);
  goldSparklesPoints.renderOrder = 6;
  goldSparklesPoints.frustumCulled = false;
  goldSparklesPoints.visible = false;
  wordGroup.add(goldSparklesPoints);

  // =========================================================================
  // 4. GOTITAS DE SALPICADURA 3D (1 SOLA INSTANCEDMESH, FÍSICA PARABÓLICA)
  // =========================================================================
  const DROP_COUNT = 28;
  const dropSegs = tier === "low" ? 8 : 10;
  const dropGeom = new THREE.SphereGeometry(1, dropSegs, dropSegs);
  const dropMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8f9ff,
    emissive: 0x0c4a6e,
    emissiveIntensity: 0.22,
    roughness: 0.04,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.85,
    transparent: true,
    opacity: 0.88,
    depthWrite: false
  });
  const dropMesh = new THREE.InstancedMesh(dropGeom, dropMat, DROP_COUNT);
  dropMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  dropMesh.frustumCulled = false;
  dropMesh.renderOrder = 4;
  scene.add(dropMesh);

  const dummyObj = new THREE.Object3D();
  const droplets = [];
  for (let i = 0; i < DROP_COUNT; i++) {
    dummyObj.position.set(0, -50, 0);
    dummyObj.scale.setScalar(0.0001);
    dummyObj.updateMatrix();
    dropMesh.setMatrixAt(i, dummyObj.matrix);
    droplets.push({
      active: false,
      x: 0,
      y: -50,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      life: 0,
      maxLife: 1,
      baseScale: 0.03
    });
  }
  dropMesh.instanceMatrix.needsUpdate = true;

  let dropCursor = 0;
  let lastFrontEmitMs = 0;
  function spawnSplash(originX, originY, originZ, count = 8, spreadX = 1.6, speedY = 0.95) {
    const capped = Math.min(count, DROP_COUNT);
    for (let i = 0; i < capped; i++) {
      const d = droplets[dropCursor % DROP_COUNT];
      dropCursor++;
      const angle = (Math.random() - 0.5) * Math.PI * 1.45;
      const spd = 0.55 + Math.random() * 0.95;
      d.active = true;
      d.x = originX + (Math.random() - 0.5) * 0.20;
      d.y = originY + (Math.random() - 0.5) * 0.16;
      d.z = originZ + (Math.random() - 0.5) * 0.18;
      d.vx = Math.cos(angle) * spreadX * spd * 0.52 + (Math.random() - 0.5) * 0.45;
      d.vy = Math.abs(Math.sin(angle)) * speedY * spd + 0.55;
      d.vz = (Math.random() - 0.5) * 0.55;
      d.life = 0;
      d.maxLife = 0.85 + Math.random() * 0.75;
      d.baseScale = 0.024 + Math.random() * 0.036;
    }
  }

  // =========================================================================
  // 5. RASTRO SUTIL DE MICRO-BURBUJAS DEL CURSOR (1 DRAW CALL, POP LENTO)
  // =========================================================================
  const MAX_CURSOR_BUBBLES = 44;
  const cbPositions = new Float32Array(MAX_CURSOR_BUBBLES * 3);
  const cbSizes = new Float32Array(MAX_CURSOR_BUBBLES);
  const cbLifeRatio = new Float32Array(MAX_CURSOR_BUBBLES);
  const cbSeeds = new Float32Array(MAX_CURSOR_BUBBLES);
  const cbData = [];

  for (let i = 0; i < MAX_CURSOR_BUBBLES; i++) {
    cbPositions[i * 3 + 2] = -50;
    cbSizes[i] = 10;
    cbLifeRatio[i] = 1.0;
    cbSeeds[i] = Math.random() * Math.PI * 2;
    cbData.push({
      active: false,
      x: 0,
      y: 0,
      z: 0.35,
      baseX: 0,
      vy: 0.16,
      life: 0,
      maxLife: 4.0,
      swayAmp: 0.03,
      phase: cbSeeds[i]
    });
  }

  const cursorBubblesGeom = new THREE.BufferGeometry();
  cursorBubblesGeom.setAttribute("position", new THREE.BufferAttribute(cbPositions, 3));
  cursorBubblesGeom.setAttribute("aSize", new THREE.BufferAttribute(cbSizes, 1));
  cursorBubblesGeom.setAttribute("aLifeRatio", new THREE.BufferAttribute(cbLifeRatio, 1));
  cursorBubblesGeom.setAttribute("aSeed", new THREE.BufferAttribute(cbSeeds, 1));

  const cursorBubblesMat = new THREE.ShaderMaterial({
    uniforms: {
      uPixelRatio: { value: currentDpr }
    },
    vertexShader: `
      attribute float aSize;
      attribute float aLifeRatio;
      attribute float aSeed;
      uniform float uPixelRatio;
      varying float vLifeRatio;
      varying float vSeed;
      void main() {
        vLifeRatio = aLifeRatio;
        vSeed = aSeed;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPos;
        float popScale = aLifeRatio >= 0.88
          ? mix(1.0, 1.55, smoothstep(0.88, 1.0, aLifeRatio))
          : 1.0;
        float appear = smoothstep(0.0, 0.08, aLifeRatio);
        float sizePx = aSize * uPixelRatio * (0.45 + 0.55 * appear) * popScale;
        gl_PointSize = aLifeRatio >= 0.999 ? 0.0 : sizePx * (5.8 / max(1.0, -mvPos.z));
      }
    `,
    fragmentShader: `
      varying float vLifeRatio;
      varying float vSeed;
      void main() {
        if (vLifeRatio >= 0.999) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv) * 2.0; // 0 centro, 1 borde
        if (d > 1.0) discard;

        float fadeIn = smoothstep(0.0, 0.10, vLifeRatio);
        float alpha = 0.0;
        vec3 col = vec3(0.76, 0.94, 1.0);

        if (vLifeRatio < 0.88) {
          // Burbuja intacta delicada: interior claro + aro Fresnel fino + brillo superior izquierdo
          float rim = smoothstep(0.62, 0.88, d) * (1.0 - smoothstep(0.90, 1.0, d));
          float innerMist = (1.0 - smoothstep(0.0, 0.92, d)) * 0.09;
          vec2 specPos = uv - vec2(-0.18, 0.18);
          float spec = exp(-dot(specPos, specPos) * 58.0);
          col = mix(vec3(0.54, 0.87, 1.0), vec3(0.98, 1.0, 1.0), spec * 0.92 + rim * 0.45);
          alpha = (innerMist + rim * 0.62 + spec * 0.78) * 0.58 * fadeIn;
        } else {
          // Fase de explosión suave: aro expandiéndose dividido en 6 micro-arcos radiales
          float p = (vLifeRatio - 0.88) / 0.12;
          float ang = atan(uv.y, uv.x) + vSeed;
          float burstMask = smoothstep(0.25, 0.85, 0.5 + 0.5 * cos(ang * 6.0));
          float ringPos = mix(0.68, 0.92, p);
          float ringW = mix(0.18, 0.07, p);
          float ring = 1.0 - smoothstep(0.0, ringW, abs(d - ringPos));
          col = vec3(0.86, 0.97, 1.0);
          alpha = ring * burstMask * (1.0 - p) * 0.55;
        }

        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.NormalBlending
  });

  const cursorBubblesPoints = new THREE.Points(cursorBubblesGeom, cursorBubblesMat);
  cursorBubblesPoints.renderOrder = 5;
  cursorBubblesPoints.frustumCulled = false;
  scene.add(cursorBubblesPoints);

  let cbCursor = 0;
  function spawnCursorBubble(wx, wy, smallCompanion = false) {
    const idx = cbCursor % MAX_CURSOR_BUBBLES;
    cbCursor++;
    const b = cbData[idx];
    b.active = true;
    const jitter = smallCompanion ? 0.08 : 0.05;
    b.baseX = wx + (Math.random() - 0.5) * jitter;
    b.x = b.baseX;
    b.y = wy + (Math.random() - 0.5) * jitter;
    b.z = 0.35;
    b.vy = 0.13 + Math.random() * 0.10;
    b.life = 0;
    b.maxLife = 3.2 + Math.random() * 2.0;
    b.swayAmp = 0.025 + Math.random() * 0.025;
    b.phase = Math.random() * Math.PI * 2;
    cbSizes[idx] = smallCompanion ? 5.5 + Math.random() * 3.5 : 7.5 + Math.random() * 6.5;
    cbLifeRatio[idx] = 0.001;
    cursorBubblesGeom.attributes.aSize.needsUpdate = true;
  }

  // =========================================================================
  // 6. RESIZE, CURSOR, VISIBILIDAD Y WATCHDOG DE FPS
  // =========================================================================
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, hasMoved: false };
  const ndcVec = new THREE.Vector3();
  const rayDir = new THREE.Vector3();
  const cursorWorld = new THREE.Vector3();
  const lastSpawnWorld = new THREE.Vector3();
  let hasLastSpawn = false;
  let lastSpawnTimeMs = 0;

  function projectPointerToPlane(planeZ, out) {
    ndcVec.set(pointer.tx, pointer.ty, 0.5).unproject(camera);
    rayDir.copy(ndcVec).sub(camera.position).normalize();
    const t = Math.abs(rayDir.z) > 0.0001 ? (planeZ - camera.position.z) / rayDir.z : 0;
    out.copy(camera.position).addScaledVector(rayDir, t);
    return out;
  }

  function resize() {
    const w = Math.max(1, Math.round(canvas.clientWidth || window.innerWidth));
    const h = Math.max(1, Math.round(canvas.clientHeight || window.innerHeight));
    currentDpr = getTargetDpr(tier);
    renderer.setPixelRatio(currentDpr);
    renderer.setSize(w, h, false);
    if (geckoComposer && geckoSmaaPass) {
      geckoComposer.setPixelRatio(currentDpr);
      geckoComposer.setSize(w, h);
    }
    const aspect = w / h;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    oceanBackdrop.fitToCamera(camera, aspect, w * currentDpr, h * currentDpr);
    cursorBubblesMat.uniforms.uPixelRatio.value = currentDpr;
    goldSparklesMat.uniforms.uPixelRatio.value = currentDpr;

    if (w < 520) state.wordScale = 0.58;
    else if (w < 780) state.wordScale = 0.78;
    else state.wordScale = 1.0;

    // Ajustar escala del icono de Discord para que nunca toque ni recorte los bordes en móvil estrecho
    const visW = 2 * Math.abs(camera.position.z) * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * aspect;
    state.discordFitScale = Math.min(1.0, (visW * 0.80) / 2.12);
  }

  function onPointerMove(e) {
    pointer.tx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    pointer.ty = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    pointer.hasMoved = true;

    const nowMs = performance.now();
    projectPointerToPlane(0.35, cursorWorld);
    if (!hasLastSpawn) {
      lastSpawnWorld.copy(cursorWorld);
      hasLastSpawn = true;
      lastSpawnTimeMs = nowMs;
      return;
    }
    const dist = Math.hypot(cursorWorld.x - lastSpawnWorld.x, cursorWorld.y - lastSpawnWorld.y);
    if (dist >= 0.11 && nowMs - lastSpawnTimeMs >= 65) {
      spawnCursorBubble(cursorWorld.x, cursorWorld.y, false);
      if (Math.random() < 0.25) {
        spawnCursorBubble(cursorWorld.x, cursorWorld.y, true);
      }
      lastSpawnWorld.copy(cursorWorld);
      lastSpawnTimeMs = nowMs;
    }
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  const viewportResizeObs =
    typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
  viewportResizeObs?.observe(document.documentElement);
  resize();

  renderer.compile(scene, camera);

  const clock = new THREE.Clock();
  let lastElapsed = 0;
  let rafId = 0;
  let pausedByVisibility = false;

  // Watchdog de rendimiento SOLO en táctil/móvil para no degradar antialiasing al redimensionar en escritorio
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  let fpsChecked = !isCoarsePointer || tier === "low";
  let fpsFrames = 0;
  let fpsDtSum = 0;

  function onVisibilityChange() {
    if (document.hidden) {
      pausedByVisibility = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else if (pausedByVisibility && state.running) {
      pausedByVisibility = false;
      lastElapsed = clock.getElapsedTime();
      rafId = requestAnimationFrame(tick);
    }
  }
  document.addEventListener("visibilitychange", onVisibilityChange);

  function updateSuffixMeshes(meshes, progresses, sLocalX, sTargetX, elapsed) {
    let peakVel = 0;
    for (let i = 0; i < meshes.length; i++) {
      const m = meshes[i];
      const u = m.userData;
      const p = progresses[i];
      const vel = Math.abs(p - u.prevP) * 60;
      u.prevP = p;
      if (p > 0.015 && vel > peakVel) peakVel = vel;

      if (p <= 0.015) {
        m.visible = false;
        continue;
      }

      m.visible = true;
      const relX = Math.max(0, (u.targetX - sTargetX) * p);
      const x = sLocalX + relX;
      const clampedP = Math.max(0, Math.min(1, p));
      const arcY = Math.sin(clampedP * Math.PI) * 0.09 * u.arcSign;
      const idleBob = Math.sin(elapsed * 1.6 + u.phase) * 0.008 * clampedP;
      const idleTilt = Math.cos(elapsed * 1.2 + u.phase) * 0.025 * clampedP;

      m.position.set(x, u.targetY + arcY + idleBob, Math.sin(clampedP * Math.PI) * 0.18);
      m.rotation.z = idleTilt + (1 - clampedP) * 0.18 * u.arcSign;
      m.rotation.y = (1 - clampedP) * -0.45;

      const baseGrow = Math.min(1, Math.pow(clampedP, 0.72) * 1.12);
      const stretchX = Math.min(1.38, 1 + vel * 0.055);
      const squashY = Math.max(0.78, 1 - vel * 0.032);
      m.scale.set(
        Math.max(0.01, baseGrow * stretchX),
        Math.max(0.01, baseGrow * squashY),
        Math.max(0.01, baseGrow)
      );
    }
    return peakVel;
  }

  function renderOnce(elapsed, dt) {
    oceanBackdrop.update(elapsed, pointer.x, pointer.y);

    mouseSpecLight.position.x = pointer.x * 2.4;
    mouseSpecLight.position.y = 0.75 + pointer.y * 1.7;

    if (state.sShiftProgress > 0.001 || state.supercordProgress[0] > 0.001) {
      ensureSupercordBuilt();
    }

    let sLocalX = 0;
    if (state.sShiftProgress < 0) {
      sLocalX = THREE.MathUtils.lerp(0, sSavynX, -state.sShiftProgress);
    } else if (state.sShiftProgress > 0) {
      sLocalX = THREE.MathUtils.lerp(0, sSupercordX, state.sShiftProgress);
    }

    const scrollVis = 1 - THREE.MathUtils.clamp(state.exitFade, 0, 1);

    wordGroup.position.y = state.wordY;
    const totalWordScale = state.wordScale * state.wordCustomScale * scrollVis;
    wordGroup.visible = scrollVis > 0.02;
    wordGroup.scale.setScalar(Math.max(0.001, totalWordScale));

    const sr = state.sReveal;
    sMesh.visible = sr > 0.015;
    sMesh.position.set(sLocalX, sRelY + Math.sin(elapsed * 1.4) * 0.006, 0);
    sMesh.rotation.y = (1 - sr) * -1.2 + Math.sin(elapsed * 0.9) * 0.035 + pointer.x * 0.06;
    sMesh.rotation.x = Math.cos(elapsed * 0.8) * 0.025 - pointer.y * 0.04;
    const sScaleBase = Math.max(0.01, sr * (1 + state.sPulse * 0.14));
    sMesh.scale.set(
      sScaleBase * (1 + state.sPulse * 0.06),
      sScaleBase * (1 - state.sPulse * 0.05),
      sScaleBase
    );

    const v1 = updateSuffixMeshes(savynMeshes, state.savynProgress, sLocalX, sSavynX, elapsed);
    const v2 = updateSuffixMeshes(supercordMeshes, state.supercordProgress, sLocalX, sSupercordX, elapsed);
    const peakVel = Math.max(v1, v2);
    const gm = THREE.MathUtils.clamp(state.goldMorph, 0, 1);

    // Mantener transparencia y refracción cristalina original; solo añadir reflejos dorados
    letterWaterMat.specularColor.lerpColors(SPEC_WHITE_COL, SPEC_GOLD_COL, gm);
    letterWaterMat.userData.waterUniforms.uTime.value = elapsed;
    letterWaterMat.userData.waterUniforms.uSlosh.value = Math.min(1.2, 0.06 + peakVel * 0.14 + state.sSlosh * 0.45);
    letterWaterMat.userData.waterUniforms.uGoldMix.value = gm;

    let deployMaxX = sLocalX + 0.18;
    for (let i = 0; i < supercordMeshes.length; i++) {
      const m = supercordMeshes[i];
      if (m.visible && state.supercordProgress[i] > 0.08 && m.position.x > deployMaxX) {
        deployMaxX = m.position.x;
      }
    }
    const sparkleIntensity = gm * THREE.MathUtils.clamp(sr, 0, 1) * scrollVis;
    goldSparklesPoints.visible = gm > 0.01 && sr > 0.015 && scrollVis > 0.02;
    goldSparklesMat.uniforms.uTime.value = elapsed;
    goldSparklesMat.uniforms.uIntensity.value = sparkleIntensity;
    goldSparklesMat.uniforms.uDeployMaxX.value = deployMaxX;
    goldSparklesMat.uniforms.uScale.value = totalWordScale;
    goldSparklesMat.uniforms.uReducedMotion.value = reducedMotionMq.matches ? 1.0 : 0.0;

    // Icono 3D de Discord (Blurple -> agua marina oxigenada con relieve de olas)
    const dr = state.discordReveal;
    const wm = THREE.MathUtils.clamp(state.discordWaterMorph, 0, 1);
    const showDiscord = dr > 0.015 && scrollVis > 0.02;
    if (showDiscord) {
      ensureDiscordBuilt();
    }
    discordGroup.visible = showDiscord && discordBuilt;

    if (discordBuilt) {
      const bobD = Math.sin(elapsed * 1.05) * 0.018;
      discordGroup.position.y = state.discordY + bobD;
      const dScale = Math.max(
        0.01,
        dr * state.discordFitScale * state.discordCustomScale * scrollVis * (1 + Math.sin(wm * Math.PI) * 0.055)
      );
      const breathX = 1 + Math.sin(elapsed * 2.0) * 0.006 * wm;
      const breathY = 1 - Math.sin(elapsed * 2.0) * 0.006 * wm;
      discordGroup.scale.set(dScale * breathX, dScale * breathY, dScale);
      discordGroup.rotation.y = (1 - dr) * -0.5 + Math.sin(elapsed * 0.65) * 0.045 + pointer.x * 0.10;
      discordGroup.rotation.x = Math.cos(elapsed * 0.72) * 0.020 - pointer.y * 0.075;

      // Recorte ondulante desde la esquina superior derecha (sin desvanecer ni cambiar color del Blurple)
      discordSolidMesh.visible = showDiscord && wm < 0.998;
      discordSolidMat.opacity = 1.0;
      discordSolidMat.depthWrite = true;
      discordSolidUniforms.uFillProgress.value = wm;
      discordSolidUniforms.uWaterTime.value = elapsed;

      discordWaterMesh.visible = showDiscord && wm > 0.002;
      discordWaterMesh.scale.setScalar(1.0);
      discordWaterMat.userData.waterUniforms.uTime.value = elapsed;
      discordWaterMat.userData.waterUniforms.uFluidity.value = 1.0;
      discordWaterMat.userData.waterUniforms.uSlosh.value = state.discordSlosh;
      discordWaterMat.userData.waterUniforms.uFillProgress.value = wm;

      // Salpicadura continua a lo largo del frente ondulante mientras se rellena el icono
      if (showDiscord && wm > 0.03 && wm < 0.95) {
        const nowMs = performance.now();
        if (nowMs - lastFrontEmitMs >= 72) {
          lastFrontEmitMs = nowMs;
          const fit = state.discordFitScale;
          const cx = THREE.MathUtils.lerp(0.74, -0.66, wm) * fit;
          const cy = state.discordY + bobD + THREE.MathUtils.lerp(0.52, -0.46, wm) * fit;
          const emitCount = 2 + (Math.random() < 0.5 ? 1 : 0);
          for (let k = 0; k < emitCount; k++) {
            const scatter = (Math.random() - 0.5) * 0.85 * fit;
            const ox = cx - 0.68 * scatter;
            const oy = cy + 0.73 * scatter;
            spawnSplash(ox, oy, 0.20, 1, 1.35, 1.15);
          }
        }
      }
    }

    // Burbujas sutiles del cursor (subida lenta + pop suave)
    let cbDirty = false;
    for (let i = 0; i < MAX_CURSOR_BUBBLES; i++) {
      const b = cbData[i];
      if (!b.active) continue;
      cbDirty = true;
      b.life += dt;
      if (b.life >= b.maxLife) {
        b.active = false;
        cbLifeRatio[i] = 1.0;
        cbPositions[i * 3 + 2] = -50;
        continue;
      }
      const ratio = b.life / b.maxLife;
      b.y += b.vy * dt;
      b.x = b.baseX + Math.sin(elapsed * 1.35 + b.phase) * b.swayAmp;
      cbPositions[i * 3] = b.x;
      cbPositions[i * 3 + 1] = b.y;
      cbPositions[i * 3 + 2] = b.z;
      cbLifeRatio[i] = ratio;
    }
    if (cbDirty) {
      cursorBubblesGeom.attributes.position.needsUpdate = true;
      cursorBubblesGeom.attributes.aLifeRatio.needsUpdate = true;
    }

    // Gotitas 3D de salpicadura con gravedad (1 sola InstancedMesh)
    let dropsDirty = false;
    for (let i = 0; i < DROP_COUNT; i++) {
      const d = droplets[i];
      if (!d.active) continue;
      dropsDirty = true;
      d.life += dt;
      if (d.life >= d.maxLife) {
        d.active = false;
        dummyObj.position.set(0, -50, 0);
        dummyObj.scale.setScalar(0.0001);
        dummyObj.updateMatrix();
        dropMesh.setMatrixAt(i, dummyObj.matrix);
        continue;
      }
      const lifeRatio = d.life / d.maxLife;
      d.vx *= 0.985;
      d.vz *= 0.985;
      d.vy -= 1.85 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;
      const s = d.baseScale * Math.sin(Math.min(1, lifeRatio) * Math.PI);
      dummyObj.position.set(d.x, d.y, d.z);
      dummyObj.scale.setScalar(Math.max(0.0001, s));
      dummyObj.updateMatrix();
      dropMesh.setMatrixAt(i, dummyObj.matrix);
    }
    if (dropsDirty) {
      dropMesh.instanceMatrix.needsUpdate = true;
    }

    if (geckoComposer) {
      geckoComposer.render();
    } else {
      renderer.render(scene, camera);
    }
  }

  function tick() {
    if (!state.running || pausedByVisibility) return;
    rafId = requestAnimationFrame(tick);
    const elapsed = clock.getElapsedTime();
    const dt = Math.min(0.05, Math.max(0.001, elapsed - lastElapsed));
    lastElapsed = elapsed;
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    renderOnce(elapsed, dt);

    if (!fpsChecked && elapsed > 1.0) {
      fpsDtSum += dt;
      fpsFrames++;
      if (fpsFrames >= 50) {
        fpsChecked = true;
        const avgFps = fpsFrames / Math.max(fpsDtSum, 0.001);
        if (avgFps < 34) {
          tier = "low";
          renderer.transmissionResolutionScale = 0.7;
          oceanBackdrop.setQuality(0);
          resize();
        }
      }
    }
  }

  let deferredTimer1 = 0;
  let deferredTimer2 = 0;

  return {
    state,
    spawnSplash,
    ensureDeferredReady,
    start() {
      if (state.running) return;
      state.running = true;
      pausedByVisibility = document.hidden;
      resize();
      clock.start();
      lastElapsed = 0;
      if (!pausedByVisibility) tick();
      if (!supercordBuilt) {
        deferredTimer1 = setTimeout(() => {
          if (state.running) ensureSupercordBuilt();
        }, 16);
      }
      if (!discordBuilt) {
        deferredTimer2 = setTimeout(() => {
          if (state.running) ensureDiscordBuilt();
        }, 48);
      }
      scheduleGeckoAa();
    },
    renderStatic() {
      ensureDeferredReady();
      resize();
      renderOnce(1.8, 0.016);
    },
    stop() {
      state.running = false;
      if (deferredTimer1) clearTimeout(deferredTimer1);
      if (deferredTimer2) clearTimeout(deferredTimer2);
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      viewportResizeObs?.disconnect();
    }
  };
}
