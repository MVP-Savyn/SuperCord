/**
 * SuperCord Web — Plano de Fondo Submarino dentro de la Escena Three.js
 * Al vivir dentro de la misma THREE.Scene (z = -8), los materiales de agua
 * con `transmission: 0.93` y `ior: 1.333` refractan en tiempo real las cáusticas
 * y los rayos de luz del mar a través de las letras y del icono de Discord.
 */

import * as THREE from "three";

const VERT_SRC = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uPointer;
  uniform float uLowPower;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float causticLayer(vec2 uv, float t, float scale) {
    vec2 p = uv * scale;
    for (int i = 1; i <= 3; i++) {
      float fi = float(i);
      p.x += 0.34 / fi * sin(fi * 2.25 * p.y + t * 0.72 + 0.45 * fi);
      p.y += 0.34 / fi * cos(fi * 2.05 * p.x + t * 0.62 + 0.72 * fi);
    }
    float c = abs(sin(p.x * 2.05 + p.y * 2.05));
    return pow(clamp(1.0 - c, 0.0, 1.0), 4.2);
  }

  float causticLayerFast(vec2 uv, float t, float scale) {
    vec2 p = uv * scale;
    for (int i = 1; i <= 2; i++) {
      float fi = float(i);
      p.x += 0.36 / fi * sin(fi * 2.15 * p.y + t * 0.72 + 0.45 * fi);
      p.y += 0.36 / fi * cos(fi * 2.0 * p.x + t * 0.62 + 0.72 * fi);
    }
    float c = abs(sin(p.x * 2.05 + p.y * 2.05));
    return pow(clamp(1.0 - c, 0.0, 1.0), 4.0);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    vec2 parallax = (uPointer - 0.5) * vec2(0.032, 0.022);
    vec2 wUv = uv + parallax;

    // Gradiente azul submarino en espacio LINEAL (igual que el buffer de transmission)
    // para que el agua 3D refracte el fondo con el brillo y color exactos (sin velo cian).
    vec3 deepAbyss = vec3(0.0007, 0.0022, 0.0060);
    vec3 midOcean  = vec3(0.0018, 0.0125, 0.0460);
    vec3 topWater  = vec3(0.0040, 0.0520, 0.1850);

    float vCurve = smoothstep(-0.04, 1.04, wUv.y);
    vec3 col = mix(deepAbyss, midOcean, smoothstep(0.0, 0.58, vCurve));
    col = mix(col, topWater, pow(vCurve, 2.0));

    // Resplandor solar superior (lineal)
    float sunDist = length(vec2((wUv.x - 0.5) * aspect * 0.68, wUv.y - 1.05));
    float sunGlow = exp(-sunDist * 2.05);
    col += vec3(0.009, 0.095, 0.285) * sunGlow * 0.92;

    // Rayos solares volumétricos diagonales suaves
    float rayCoord = (p.x + (1.0 - uv.y) * 0.24) * 3.7;
    float r1 = sin(rayCoord * 1.65 + uTime * 0.26) * 0.5 + 0.5;
    float r2 = sin(rayCoord * 2.95 - uTime * 0.19 + 1.3) * 0.5 + 0.5;
    float rays = pow(r1 * r2, 2.2) * smoothstep(0.06, 1.0, uv.y);
    col += vec3(0.016, 0.165, 0.420) * rays * 0.38;

    // Cáusticas acuáticas (LOD automático para móviles poco potentes)
    vec2 cUv = vec2(p.x, p.y * 0.90 + uTime * 0.015) + parallax * 0.55;
    float c1 = 0.0;
    float caustics = 0.0;
    if (uLowPower > 0.5) {
      c1 = causticLayerFast(cUv, uTime * 0.80, 3.2);
      caustics = c1 * 1.05;
    } else {
      c1 = causticLayer(cUv, uTime * 0.80, 3.1);
      float c2 = causticLayer(cUv + vec2(0.41, -0.23), -uTime * 0.68, 4.7);
      caustics = c1 * 0.72 + c2 * 0.58;
    }

    float cMask = smoothstep(0.02, 0.92, uv.y) * (0.48 + 0.52 * sunGlow);
    vec3 cTint = mix(vec3(0.032, 0.350, 0.880), vec3(0.480, 0.880, 1.000), c1);
    col += cTint * caustics * cMask * 0.58;

    // Micro-burbujas marinas ascendentes muy espaciadas (1 capa en modo low-power)
    float motes = 0.0;
    int maxLayers = (uLowPower > 0.5) ? 1 : 2;
    for (int layer = 0; layer < 2; layer++) {
      if (layer >= maxLayers) break;
      float fl = float(layer);
      float scale = 15.0 + fl * 9.0;
      vec2 mUv = vec2(p.x * scale, (uv.y - uTime * (0.020 + fl * 0.011)) * scale);
      vec2 cell = floor(mUv);
      vec2 local = fract(mUv) - 0.5;
      float rnd = hash21(cell + fl * 41.0);
      if (rnd > 0.81) {
        vec2 jitter = vec2(
          sin(uTime * 0.75 + rnd * 23.0) * 0.22,
          cos(uTime * 0.58 + rnd * 19.0) * 0.22
        );
        float d = length(local - jitter);
        float radius = 0.032 + (rnd - 0.81) * 0.095;
        motes += smoothstep(radius, 0.0, d) * (0.30 + 0.36 * sin(uTime * 1.5 + rnd * 38.0));
      }
    }
    col += vec3(0.28, 0.78, 1.0) * motes * 0.30;

    // Viñeta abisal suave
    float vignette = smoothstep(1.36, 0.26, length(vec2(p.x * 0.80, p.y * 0.94)));
    col *= mix(0.62, 1.0, vignette);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createUnderwaterBackdrop(lowPower = false) {
  const uniforms = {
    uTime: { value: 0 },
    uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    uLowPower: { value: lowPower ? 1.0 : 0.0 }
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERT_SRC,
    fragmentShader: FRAG_SRC,
    depthWrite: false,
    depthTest: false
  });

  const geometry = new THREE.PlaneGeometry(1, 1);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(0, 0, -8);
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;

  function fitToCamera(camera, aspect, widthPx, heightPx) {
    const dist = Math.abs(camera.position.z - mesh.position.z);
    const visH = 2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
    // Pequeño margen (1.04) para que nunca asomen bordes al mover ligeramente la cámara
    mesh.scale.set(visH * aspect * 1.04, visH * 1.04, 1);
    uniforms.uRes.value.set(Math.max(1, widthPx), Math.max(1, heightPx));
  }

  function update(elapsed, pointerX, pointerY) {
    uniforms.uTime.value = elapsed;
    // Convertir pointer [-1, 1] a UV [0, 1]
    uniforms.uPointer.value.set(pointerX * 0.5 + 0.5, pointerY * 0.5 + 0.5);
  }

  function setQuality(level) {
    uniforms.uLowPower.value = level === 0 ? 1.0 : 0.0;
  }

  return { mesh, fitToCamera, update, setQuality };
}
