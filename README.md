# SuperCord

Cargador ligero y no destructivo sobre **Vencord** y **Equicord** que añade una sección dedicada **«SuperCord»** dentro de la propia pestaña **`Plugins`**, con descubrimiento automático desde GitHub (topic `supercord-plugin`), carga aislada por plugin, **Safe Mode** anticrash y migración transparente desde instalaciones previas de `CinemaCord`.

## Estructura

```text
SuperCord/
├── supercord-loader.js      # Chain-loader multi-plugin (Fase 1)
├── manager/
│   ├── main.cjs             # IPC + descubrimiento GitHub + actualizador HTTPS atómico (Fase 3)
│   ├── zip.cjs              # Validador/extractor ZIP puro Node (anti-Zip-Slip + CRC-32)
│   ├── preload.js           # Puente contextBridge mínimo (window.SuperCordNative)
│   ├── renderer.js          # Sección nativa «SuperCord» dentro de Settings → Plugins (Fase 2)
│   └── renderer.css         # Estilos mínimos con variables CSS de Discord/Vencord
├── installer/               # Instaladores multiplataforma cero rastro (Fase 4)
│   ├── SuperCord.iss        # Inno Setup 6 (Windows, 4 modos, sin rastro en Aplicaciones)
│   ├── windows/install-supercord.ps1  # UTF-8 sin BOM, autodetección + migración CinemaCord
│   ├── macos/postinstall    # Preserva firma de Discord.app (Krisp)
│   ├── macos/build-macos-pkg.sh
│   └── linux/install.sh     # Distros + Flatpak
└── scripts/
    └── smoke-test.mjs       # Pruebas rápidas en Node (ZIP, anti-Zip-Slip, blindaje, loader)
```

## Estructura en disco en tiempo de ejecución

- Windows: `%LOCALAPPDATA%\SuperCord\`
- macOS: `~/Library/Application Support/SuperCord/`
- Linux: `~/.local/share/SuperCord/`

```text
SuperCord/
├── target.json              # Ruta al patcher/asar de Vencord o Equicord
├── state.json               # Estado de plugins instalados y contador Safe Mode
├── catalog-cache.json       # Caché local (6 h) de repos con topic `supercord-plugin`
└── plugins/
    └── CinemaCord/
        └── 0.4.0/
            ├── manifest.json
            ├── addon-native.cjs
            ├── addon-renderer.js
            ├── addon-renderer.css
            ├── addon-preload.js
            └── bin/
```

## Verificación

```powershell
npm run check
npm test
```

## Blindaje ante actualizaciones

- **Resolución dinámica del patcher:** ignora stubs legacy (`migrateLegacyToAsar`) y evita ciclos con `DiscordP2P` / `CinemaCord` antiguo.
- **Auto-reparación `app-*`:** `ensureDiscordShimsCurrent()` detecta nuevas carpetas `app-*` creadas por updates de Discord y re-encadena `supercord-loader.js` automáticamente.
- **Anclajes resilientes:** múltiples patrones para `PluginMeta` (con fallback runtime en `Vencord.Plugins.plugins`) y anclaje DOM por texto/estructura (sin clases hasheadas).
- **Safe Mode anticrash:** tras 2 cierres rápidos (`< 15 s`), omite plugins externos y deja arrancar Vencord/Equicord puro.
