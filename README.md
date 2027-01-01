<div align="center">

# SuperCord

**Las mejoras que Discord necesita para ser perfecto.**

Cargador ligero, no destructivo y gratuito sobre **Vencord** y **Equicord** que desbloquea los límites principales de Discord sin abusar de sus APIs, con gestión de plugins en 1 clic desde la propia pestaña de Ajustes.

<p>
  <a href="https://mvp-savyn.github.io/SuperCord/">
    <img src="https://img.shields.io/badge/WEB_OFICIAL-0ea5e9?style=for-the-badge&logo=googlechrome&logoColor=ffffff" alt="Web Oficial" />
  </a>
  <a href="https://github.com/MVP-Savyn/SuperCord/releases/latest">
    <img src="https://img.shields.io/badge/DESCARGAR-0b2a4a?style=for-the-badge&logo=github&logoColor=7dd3fc" alt="Descargar última versión" />
  </a>
  <a href="./PLUGIN_PACKAGING.md">
    <img src="https://img.shields.io/badge/CREAR_PLUGINS-102a48?style=for-the-badge&logo=readthedocs&logoColor=bae6fd" alt="Contrato de Plugins" />
  </a>
  <a href="https://ko-fi.com/t0xic4rea">
    <img src="https://img.shields.io/badge/APOYAR_EN_KO--FI-143356?style=for-the-badge&logo=kofi&logoColor=fde68a" alt="Apoyar en Ko-fi" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Plataformas-Windows%20%7C%20macOS%20%7C%20Linux-0c2d52?style=flat-square" alt="Plataformas" />
  <img src="https://img.shields.io/badge/Compatible-Vencord%20%26%20Equicord-0c2d52?style=flat-square" alt="Vencord y Equicord" />
  <img src="https://img.shields.io/badge/Licencia-GPL--3.0-0c2d52?style=flat-square" alt="Licencia GPL-3.0" />
</p>

<br />

<a href="https://mvp-savyn.github.io/SuperCord/">
  <img src="./docs/assets/og-preview.jpg" alt="SuperCord — Las mejoras que Discord necesita para ser perfecto" width="100%" />
</a>

</div>

---

## Qué es SuperCord

SuperCord actúa como un gestor modular que se integra de forma nativa dentro de **Ajustes > Plugins** en Discord (sobre Vencord o Equicord). Su objetivo es ofrecer funciones avanzadas de forma completamente gratuita —envío de archivos sin límite, transmisión de pantalla por GPU a alta tasa de cuadros y cine sincronizado en llamada— manteniendo tu cliente limpio, estable y protegido frente a actualizaciones.

---

## Ecosistema de plugins oficiales

SuperCord descubre automáticamente todos los plugins publicados con el topic `supercord-plugin` y permite instalarlos, actualizarlos o eliminarlos con un solo clic desde Discord.

| Plugin | Función principal | Enlaces |
| :--- | :--- | :--- |
| **DiscordP2P** | Envía archivos pesados gratis (0 EUR) saltándote el límite de 10 MB de Discord, con reproductor web y Watch Together. | [Web](https://mvp-savyn.github.io/DiscordP2P/) · [Repositorio](https://github.com/MVP-Savyn/DiscordP2P) |
| **ScreenShare Enhanced** | Comparte pantalla a máxima calidad hasta 4K 120 FPS por GPU, gastando muy pocos recursos y sin tocar las APIs de streaming de Discord. | [Web](https://mvp-savyn.github.io/ScreenShare-Enhanced/) · [Repositorio](https://github.com/MVP-Savyn/ScreenShare-Enhanced) |
| **CinemaCord** | Reproduce y comparte cualquier contenido en llamadas de voz: YouTube sin anuncios, archivos locales, Stremio y enlaces HLS/fMP4. | [Web](https://mvp-savyn.github.io/CinemaCord/) · [Repositorio](https://github.com/MVP-Savyn/CinemaCord) |

---

## Características principales

- **Integración nativa en Discord:** agrega una sección dedicada **SuperCord** justo encima del resto de plugins en `Ajustes > Plugins`, respetando el tema, las variables CSS y los menús de configuración nativos de Vencord/Equicord.
- **Bienvenida interactiva y activación rápida:** la primera vez que arranca SuperCord muestra una pantalla de bienvenida acuática offline donde puedes explorar, previsualizar (si existe `demo.webm`) e instalar o activar los plugins principales antes de entrar en ajustes.
- **Icono de Discord personalizable:** permite sustituir en vivo el icono superior izquierdo de Discord por variantes de SuperCord (agua, dorado, magia oscura, cristal u océano) con opción de animación.
- **Descubrimiento automático desde GitHub:** detecta nuevos plugins y versiones mediante el topic `supercord-plugin` con caché local (6 h) y soporte multiidioma (ES, EN, PT, FR).
- **Instalación y actualización atómica en 1 clic:** descarga por HTTPS el paquete exacto para tu sistema y arquitectura, valida la integridad CRC-32 del archivo `.zip`, protege contra Zip-Slip y realiza rollback automático si algo falla.
- **Safe Mode anticrash:** si Discord se cierra dos veces seguidas en menos de 15 segundos, SuperCord desactiva temporalmente los plugins externos para permitir arrancar Vencord/Equicord sin bloqueos.
- **Blindaje ante actualizaciones de Discord:** `ensureDiscordShimsCurrent()` detecta automáticamente nuevas carpetas `app-*` creadas al actualizar Discord (Stable, PTB o Canary) y vuelve a encadenar el cargador sin intervención manual.
- **Instaladores cero rastro:** no deja entradas innecesarias en Programas ni modifica archivos del sistema; incluye autodetección de instalaciones existentes y desinstalación limpia completa.

---

## Instalación

Descarga el instalador para tu sistema operativo desde la [Web Oficial](https://mvp-savyn.github.io/SuperCord/) o desde la sección de [Releases](https://github.com/MVP-Savyn/SuperCord/releases/latest):

| Sistema | Método recomendado | Detalles |
| :--- | :--- | :--- |
| **Windows** | [`SuperCord-Installer.exe`](https://github.com/MVP-Savyn/SuperCord/releases/latest/download/SuperCord-Installer.exe) | 4 modos: Vencord oficial, Equicord, solo añadir SuperCord o desinstalar por completo. Sin rastro en Windows. |
| **macOS** | [`SuperCord-macOS-Installer.pkg`](https://github.com/MVP-Savyn/SuperCord/releases/latest/download/SuperCord-macOS-Installer.pkg) | Instalador universal que preserva la firma de `Discord.app` (compatibilidad intacta con Krisp). |
| **Linux** | Comando universal (`curl`) o paquetes `.deb` / `.rpm` | Compatible con todas las distribuciones habituales e instalaciones Flatpak. |

**Instalación rápida en Linux (todas las distribuciones):**

```bash
curl -fsSL https://mvp-savyn.github.io/SuperCord/install.sh | bash
```

---

## Arquitectura y detalles técnicos

<details>
<summary><strong>Estructura del repositorio</strong></summary>

```text
SuperCord/
├── supercord-loader.js                # Chain-loader multi-plugin y auto-reparación app-*
├── manager/
│   ├── main.cjs                       # IPC, descubrimiento GitHub y actualizador HTTPS atómico
│   ├── zip.cjs                        # Validador/extractor ZIP puro Node (anti-Zip-Slip + CRC-32)
│   ├── preload.js                     # Puente contextBridge mínimo (window.SuperCordNative)
│   ├── renderer.js                    # Sección nativa "SuperCord" dentro de Settings > Plugins
│   ├── renderer.css                   # Estilos con variables nativas de Discord/Vencord
│   └── welcome/welcome-bundle.js      # Motor 3D offline de la pantalla de bienvenida
├── installer/                         # Instaladores multiplataforma cero rastro
│   ├── SuperCord.iss                  # Inno Setup 6 (Windows, 4 modos)
│   ├── windows/install-supercord.ps1  # Autodetección + migración transparente desde CinemaCord
│   ├── macos/postinstall              # Preserva la firma de Discord.app (Krisp)
│   ├── macos/build-macos-pkg.sh
│   └── linux/install.sh               # Instalador para distros nativas y Flatpak
├── docs/                              # Web oficial publicada en GitHub Pages
├── PLUGIN_PACKAGING.md                # Contrato estándar para empaquetar plugins compatibles
└── scripts/
    └── smoke-test.mjs                 # Pruebas rápidas en Node (ZIP, anti-Zip-Slip, blindaje, loader)
```

</details>

<details>
<summary><strong>Rutas en disco en tiempo de ejecución</strong></summary>

- **Windows:** `%LOCALAPPDATA%\SuperCord\`
- **macOS:** `~/Library/Application Support/SuperCord/`
- **Linux:** `~/.local/share/SuperCord/`

```text
SuperCord/
├── target.json                        # Ruta al patcher/asar de Vencord o Equicord
├── state.json                         # Estado de plugins instalados y contador Safe Mode
├── catalog-cache.json                 # Caché local (6 h) de repos con topic supercord-plugin
└── plugins/
    └── <PluginName>/
        └── <version>/
            ├── manifest.json
            ├── addon-native.cjs
            ├── addon-renderer.js
            ├── addon-renderer.css
            ├── addon-preload.js
            └── bin/
```

</details>

<details>
<summary><strong>Verificación local y desarrollo</strong></summary>

Requisitos: Node.js `>= 18`.

```powershell
npm run check
npm test
```

Para crear o empaquetar un plugin compatible con el topic `supercord-plugin`, consulta el contrato completo en [PLUGIN_PACKAGING.md](./PLUGIN_PACKAGING.md).

</details>

---

## Créditos y licencia

SuperCord está construido sobre tecnología abierta y funciona gracias al trabajo de las comunidades de [Vencord](https://vencord.dev/), [Equicord](https://equicord.org/), [Cloudflare Tunnels](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/), [Rust / str0m](https://github.com/algesten/str0m) y [Stremio / OpenSubtitles](https://www.stremio.com/).

Nota de desarrollo: Este proyecto ha sido creado mediante *vibecoding* asistido por IA (Google Antigravity), aplicando conocimientos informáticos y criterio de ingeniería para cuidar la arquitectura, la seguridad y el buen rendimiento de todas sus funciones.

Distribuido bajo licencia **[GPL-3.0](./LICENSE)**. Creado por [Savyn (@MVP-Savyn)](https://github.com/MVP-Savyn).

> SuperCord es un proyecto independiente y gratuito, sin afiliación ni respaldo de Discord Inc., Vencord ni Equicord. Las donaciones son voluntarias para apoyar el desarrollo.
