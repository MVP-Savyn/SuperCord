# Estandar de empaquetado de plugins para SuperCord

Este documento define las normas obligatorias para que cualquier plugin nuevo sea descubierto, descargado, validado, instalado, actualizado, ejecutado y desinstalado automaticamente por SuperCord sin añadir excepciones en el nucleo de SuperCord.

## 1. Requisitos del repositorio en GitHub

- El repositorio debe ser publico y pertenecer al owner configurado en SuperCord (por defecto `MVP-Savyn`).
- Debe tener el topic `supercord-plugin`.
- Las versiones deben publicarse como GitHub Releases con tags semver (por ejemplo `v1.0.0`, `v1.3.0`).
- SuperCord detecta la ultima version mediante redirect `HEAD` a `releases/latest`.
- No subas instaladores (`.exe`, `.msi`, `.pkg`, `.dmg`, `.deb`, `.rpm`, `.AppImage`) ni bundles completos de cliente (`*-Bundle.zip`, `*-Installer.zip`, `*-Standalone.zip`) a los repos de plugins. Sube unicamente el paquete del plugin en formato `.zip`.
- Opcional en la raiz del repositorio: `demo.webm`. Si existe en la rama por defecto, SuperCord lo muestra en bucle dentro de la tarjeta informativa del plugin.
- Si el repositorio tiene GitHub Pages activo o campo `homepage` HTTPS, SuperCord enlaza a esa pagina desde la tarjeta del plugin.

## 2. Nombres de archivo `.zip` en GitHub Releases

SuperCord selecciona automaticamente el asset correcto leyendo solo los nombres de archivo, sin usar `SHA256SUMS.txt` ni archivos de hashes externos. La integridad se verifica mediante validacion ZIP32, CRC-32 y proteccion anti-Zip-Slip.

### Prioridad de seleccion

`<Plugin>` puede ser el nombre exacto del repositorio (`ScreenShare-Enhanced`) o su forma compacta sin guiones (`ScreenShareEnhanced`).

1. **Paquete por sistema operativo y arquitectura (prioridad maxima):**
   - Windows: `<Plugin>-win-x64.zip`, `<Plugin>-win-arm64.zip`
   - Linux: `<Plugin>-linux-x64.zip`, `<Plugin>-linux-arm64.zip`
   - macOS: `<Plugin>-macos-universal.zip` (preferente), `<Plugin>-macos-arm64.zip`, `<Plugin>-macos-x64.zip`
   - En macOS Apple Silicon (`arm64`), si no existe `universal` ni `arm64`, se permite fallback a `macos-x64` (Rosetta).
   - En Windows y Linux no se permite fallback entre arquitecturas ni entre sistemas operativos.
2. **Paquete puro JS/CSS multiplataforma (solo si no hay zip de plataforma):**
   - `<Plugin>-universal.zip`
3. **Paquete puro JS/CSS heredado (ultimo fallback valido):**
   - `<Plugin>-Addon.zip`
4. **Si no coincide ninguno:** SuperCord cancela la instalacion con error claro y nunca descarga un zip de otro sistema operativo ni un archivo no permitido.

### Archivos ignorados siempre (lista negra)

- Cualquier archivo que no termine en `.zip` (`.exe`, `.msi`, `.pkg`, `.dmg`, `.deb`, `.rpm`, `.AppImage`, `.tar.gz`, `.txt`, etc.).
- Cualquier `.zip` cuyo nombre contenga los tokens `installer`, `bundle` o `standalone` separados por `-`, `_` o `.` (por ejemplo `MiPlugin-Installer.zip`, `MiPlugin-Vencord-Bundle.zip`, `MiPlugin-Standalone.zip`, `MiPlugin-Bundle-win-x64.zip`).

## 3. Estructura interna del `.zip`

El archivo `.zip` debe contener en su raiz (o hasta 2 subdirectorios anidados, por ejemplo `MiPlugin/addon-dist/`) la siguiente estructura:

```text
manifest.json
addon-native.cjs      # Opcional: metodos IPC nativos (Node/Electron main)
addon-renderer.js     # Opcional: codigo del plugin para Vencord/Equicord renderer
addon-renderer.css    # Opcional: estilos CSS del plugin
addon-preload.js      # Opcional: script preload para iframes/ventanas del plugin
bin/                  # Opcional: ejecutables nativos especificos de la plataforma
```

Reglas de seguridad del archivo `.zip`:

- Formato ZIP32 sin cifrado.
- Sin entradas duplicadas (comparacion insensible a mayusculas/minusculas).
- Sin enlaces simbolicos (symlinks).
- Sin rutas absolutas ni segmentos `..` (Zip Slip).
- En Linux y macOS, SuperCord aplica `chmod 0o755` automaticamente a cualquier archivo dentro de `bin/` o que venga marcado con bit ejecutable en el ZIP.

## 4. Contrato de `manifest.json`

Ejemplo completo:

```json
{
  "id": "MiPlugin",
  "name": "Mi Plugin",
  "version": "1.0.0",
  "description": "Descripcion breve del plugin.",
  "repo": "MVP-Savyn/MiPlugin",
  "ipcPrefix": "MiPlugin",
  "folderName": "src/userplugins/miplugin",
  "entrypoints": {
    "native": "addon-native.cjs",
    "renderer": "addon-renderer.js",
    "css": "addon-renderer.css",
    "preload": "addon-preload.js"
  },
  "bin": "bin",
  "sidecarBinary": null,
  "platforms": ["win-x64", "linux-x64", "macos-universal"],
  "csp": {
    "connect-src": ["http://127.0.0.1:*", "ws://127.0.0.1:*"]
  },
  "allowFrameEmbedding": []
}
```

### Descripcion de campos

| Campo | Obligatorio | Descripcion |
| --- | --- | --- |
| `id` | Si | Identificador unico (solo letras, numeros, `.`, `_` y `-`, sin `..`). |
| `name` | Si | Nombre visible del plugin. |
| `version` | Si | Version semver (`1.0.0`, sin prefijo `v`). |
| `description` | Recomendado | Descripcion corta del plugin. |
| `repo` | Recomendado | `owner/repo` en GitHub. |
| `ipcPrefix` | Recomendado | Prefijo limpio para canales `VencordPluginNative_<ipcPrefix>_<metodo>`. SuperCord elimina `VencordPluginNative_` inicial y `_` finales si existen. |
| `folderName` | Recomendado | Ruta logica para `PluginMeta` en Vencord/Equicord (por defecto `src/userplugins/<id>`). |
| `entrypoints` | Recomendado | Objeto con `native`, `renderer`, `css` y `preload` (rutas relativas dentro del plugin o `null`). Si se omiten, SuperCord autodetecta `addon-native.cjs`/`native.cjs`/`main.cjs`, `addon-renderer.js`/`renderer.js`, `addon-renderer.css`/`renderer.css` y `addon-preload.js`/`preload.js`. |
| `bin` | Opcional | Ruta relativa a la carpeta de binarios nativos (por defecto `"bin"` si existe). Debe permanecer dentro de la carpeta del plugin. |
| `sidecarBinary` | Opcional | Ruta relativa a un ejecutable sidecar concreto (por ejemplo `"bin/mi-daemon.exe"`). Debe permanecer dentro de la carpeta del plugin. |
| `platforms` | Opcional | Lista de plataformas compatibles (`"win-x64"`, `"win-arm64"`, `"linux-x64"`, `"linux-arm64"`, `"macos-universal"`, `"macos-arm64"`, `"macos-x64"`, `"universal"`). Se normalizan alias (`win32`/`windows`, `darwin`, `amd64`/`x86_64`, `aarch64`). Si no coincide con el equipo actual, la instalacion se aborta antes de tocar la version instalada. |
| `platform` / `arch` | Opcional | Alternativa a `platforms` para paquetes de un solo sistema/arquitectura. |
| `csp` | Opcional | Reglas CSP aditivas. Soporta dos formatos: `{ "connect-src": ["http://127.0.0.1:*"] }` o `{ "https://ejemplo.com": ["frame-src", "child-src"] }`. |
| `allowFrameEmbedding` | Opcional | Lista de hostnames (por ejemplo `["web.stremio.com", "app.strem.io"]`) a los que se les eliminan restricciones de embebido en iframe (`X-Frame-Options` / `frame-ancestors`). |

## 5. Reglas de codigo para evitar fallos

1. **Todas las rutas de `manifest.json` (`bin`, `sidecarBinary`, `entrypoints.*`) deben ser relativas** y mantenerse dentro de la carpeta del plugin. Si alguna ruta escapa con `..` o es absoluta, SuperCord rechaza el paquete.
2. **Si declaras un entrypoint distinto de `null`, el archivo debe existir en el `.zip`.** De lo contrario la instalacion se aborta antes de modificar la version instalada.
3. **Procesos sidecar en `bin/`:** coloca todos los ejecutables lanzados por tu plugin dentro de `bin/`. Al actualizar o desinstalar, SuperCord detiene unicamente los procesos cuya ruta de ejecutable este dentro de esa carpeta (no afecta a binarios homonimos del usuario como `ffmpeg.exe` o `node.exe`).
4. **No dependas de rutas fijas fuera de tu carpeta de plugin.** Todo el contenido del plugin vive en:
   - Windows: `%LOCALAPPDATA%\SuperCord\plugins\<id>\<version>\`
   - macOS: `~/Library/Application Support/SuperCord/plugins/<id>/<version>/`
   - Linux: `~/.local/share/SuperCord/plugins/<id>/<version>/`
5. **No registres metodos IPC con prefijos de otro plugin.** Usa siempre tu propio `ipcPrefix`.
6. **Datos de usuario:** si tu plugin guarda configuracion persistente propia, guardala fuera de `plugins/<id>/<version>/` porque SuperCord conserva solo `activeVersion` y `previousVersion` (para rollback automatico) y elimina versiones mas antiguas tras cada actualizacion.
7. **Rollback automatico:** si `addon-native.cjs` lanza una excepcion al arrancar Discord y existe `previousVersion`, SuperCord revierte automaticamente a la version anterior.
8. **Checklist antes de publicar una release:**
   - Tag semver (`vX.Y.Z`) igual a `manifest.json.version`.
   - Zip nombrado exactamente `<Plugin>-<os>-<arch>.zip` (si lleva `bin/`) o `<Plugin>-universal.zip` / `<Plugin>-Addon.zip` (si es puro JS/CSS).
   - Sin instaladores ni bundles en la release.
   - `manifest.json` en la raiz del zip con `id`, `name`, `version`, `repo`, `ipcPrefix`, `folderName`, `entrypoints`, `csp`, `allowFrameEmbedding` y `bin` / `platforms` si aplica.
   - Si tu plugin necesita embebido en iframe (como Stremio u otros servicios web), incluye sus dominios en `allowFrameEmbedding` dentro de `manifest.json`.
   - Si tu plugin lleva binarios nativos para Linux/macOS, comprobar que se ejecutan sin dependencias locales rotas.
