#!/usr/bin/env bash
set -euo pipefail

# Build SuperCord macOS .pkg installer with interactive choices (productbuild):
#   - Auto / Add SuperCord only (default: keeps existing Vencord/Equicord, or installs Vencord if none found)
#   - Patch Discord with official Vencord + SuperCord
#   - Patch Discord with Equicord + SuperCord
#   - Uninstall SuperCord completely
# Never calls codesign or edits Info.plist on Discord.app (preserves Krisp TeamIdentifier 53Q6R32WPB).

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
VERSION="${1:-$(node -p "require('$ROOT_DIR/package.json').version")}"
OUT_DIR="$ROOT_DIR/release-out"
WORK_DIR="$(mktemp -d /tmp/supercord-pkg-XXXXXX)"
trap 'rm -rf "$WORK_DIR"' EXIT

mkdir -p \
    "$OUT_DIR" \
    "$WORK_DIR/core-root/Library/Application Support/SuperCord/manager" \
    "$WORK_DIR/core-scripts" \
    "$WORK_DIR/vencord-root/Library/Application Support/SuperCord" \
    "$WORK_DIR/equicord-root/Library/Application Support/SuperCord" \
    "$WORK_DIR/uninstall-root/Library/Application Support/SuperCord" \
    "$WORK_DIR/resources"

cp -f "$ROOT_DIR/package.json" "$WORK_DIR/core-root/Library/Application Support/SuperCord/"
cp -f "$ROOT_DIR/supercord-loader.js" "$WORK_DIR/core-root/Library/Application Support/SuperCord/"
cp -Rf "$ROOT_DIR/manager/"* "$WORK_DIR/core-root/Library/Application Support/SuperCord/manager/"
rm -f \
    "$WORK_DIR/core-root/Library/Application Support/SuperCord/manager/win-backdrop.cs" \
    "$WORK_DIR/core-root/Library/Application Support/SuperCord/manager/win-backdrop.exe"

cp -f "$SCRIPT_DIR/postinstall" "$WORK_DIR/core-scripts/postinstall"
chmod 755 "$WORK_DIR/core-scripts/postinstall"

printf 'vencord\n' > "$WORK_DIR/vencord-root/Library/Application Support/SuperCord/.chosen-mode"
printf 'equicord\n' > "$WORK_DIR/equicord-root/Library/Application Support/SuperCord/.chosen-mode"
printf 'uninstall\n' > "$WORK_DIR/uninstall-root/Library/Application Support/SuperCord/.chosen-mode"

cat > "$WORK_DIR/resources/welcome.html" <<'EOF'
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; font-size: 13px; line-height: 1.5; color: #222; }
    h2 { margin-top: 0; }
    ul { padding-left: 18px; }
    li { margin-bottom: 6px; }
  </style>
</head>
<body>
  <h2>Bienvenido a SuperCord</h2>
  <p>Añade la sección nativa <strong>«SuperCord»</strong> dentro de <em>Plugins</em> en Vencord/Equicord, con descubrimiento automático desde GitHub, instalación bajo demanda y actualizaciones en 1 clic.</p>
  <p>En la pantalla de <strong>Tipo de instalación → Personalizar</strong> podrás elegir:</p>
  <ul>
    <li><strong>Solo añadir SuperCord (por defecto)</strong>: conserva tu Vencord o Equicord actual sin sustituirlo. Si Discord no tiene ningún mod, instala <strong>Vencord oficial</strong> automáticamente.</li>
    <li><strong>Parchear Discord con Vencord oficial</strong>: descarga/actualiza Vencord oficial + SuperCord (conserva tus ajustes y temas).</li>
    <li><strong>Parchear Discord con Equicord</strong>: descarga/actualiza Equicord oficial + SuperCord (conserva tus ajustes y temas).</li>
    <li><strong>Desinstalar SuperCord</strong>: restaura Discord y elimina los archivos de SuperCord.</li>
  </ul>
</body>
</html>
EOF

cat > "$WORK_DIR/resources/conclusion.html" <<'EOF'
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; font-size: 13px; line-height: 1.5; color: #222; }
    h2 { margin-top: 0; }
    code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; }
  </style>
</head>
<body>
  <h2>Operación completada</h2>
  <p><strong>SuperCord</strong> ha finalizado la acción seleccionada en Discord.</p>
  <p>Cierra Discord por completo con <strong>Cmd + Q</strong> y vuelve a abrirlo para ver los cambios.</p>
  <p style="font-size:12px;color:#555;">Registro de diagnóstico: <code>~/Library/Application Support/SuperCord/macos-install.log</code></p>
</body>
</html>
EOF

cat > "$WORK_DIR/distribution.xml" <<EOF
<?xml version="1.0" encoding="utf-8"?>
<installer-gui-script minSpecVersion="2">
  <title>SuperCord $VERSION</title>
  <welcome file="welcome.html" mime-type="text/html"/>
  <conclusion file="conclusion.html" mime-type="text/html"/>
  <options customize="always" require-scripts="false" hostArchitectures="arm64,x86_64"/>
  <domains enable_localSystem="true"/>
  <choices-outline>
    <line choice="choice_vencord"/>
    <line choice="choice_equicord"/>
    <line choice="choice_uninstall"/>
    <line choice="choice_core"/>
  </choices-outline>
  <choice id="choice_vencord"
          title="Parchear Discord con Vencord oficial"
          description="Descarga e instala Vencord oficial junto con SuperCord (conserva tus ajustes y temas)."
          start_selected="false"
          enabled="!choices.choice_equicord.selected &amp;&amp; !choices.choice_uninstall.selected">
    <pkg-ref id="com.savincord.supercord.vencord"/>
  </choice>
  <choice id="choice_equicord"
          title="Parchear Discord con Equicord"
          description="Descarga e instala Equicord oficial junto con SuperCord (conserva tus ajustes y temas)."
          start_selected="false"
          enabled="!choices.choice_vencord.selected &amp;&amp; !choices.choice_uninstall.selected">
    <pkg-ref id="com.savincord.supercord.equicord"/>
  </choice>
  <choice id="choice_uninstall"
          title="Desinstalar SuperCord por completo"
          description="Restaura Discord y elimina los archivos de SuperCord."
          start_selected="false"
          enabled="!choices.choice_vencord.selected &amp;&amp; !choices.choice_equicord.selected">
    <pkg-ref id="com.savincord.supercord.uninstall"/>
  </choice>
  <choice id="choice_core"
          title="SuperCord (Autodetección / Solo añadir SuperCord)"
          description="Siempre activo: si no marcas ninguna opción arriba, conserva tu cliente actual intacto (o instala Vencord oficial si Discord no tiene mod)."
          start_selected="true"
          enabled="false">
    <pkg-ref id="com.savincord.supercord.core"/>
  </choice>
  <pkg-ref id="com.savincord.supercord.vencord" version="$VERSION" onConclusion="none">mode-vencord.pkg</pkg-ref>
  <pkg-ref id="com.savincord.supercord.equicord" version="$VERSION" onConclusion="none">mode-equicord.pkg</pkg-ref>
  <pkg-ref id="com.savincord.supercord.uninstall" version="$VERSION" onConclusion="none">mode-uninstall.pkg</pkg-ref>
  <pkg-ref id="com.savincord.supercord.core" version="$VERSION" onConclusion="none">core.pkg</pkg-ref>
</installer-gui-script>
EOF

pkgbuild --root "$WORK_DIR/vencord-root" --install-location "/" --identifier "com.savincord.supercord.vencord" --version "$VERSION" "$WORK_DIR/mode-vencord.pkg"
pkgbuild --root "$WORK_DIR/equicord-root" --install-location "/" --identifier "com.savincord.supercord.equicord" --version "$VERSION" "$WORK_DIR/mode-equicord.pkg"
pkgbuild --root "$WORK_DIR/uninstall-root" --install-location "/" --identifier "com.savincord.supercord.uninstall" --version "$VERSION" "$WORK_DIR/mode-uninstall.pkg"
pkgbuild --root "$WORK_DIR/core-root" --install-location "/" --scripts "$WORK_DIR/core-scripts" --identifier "com.savincord.supercord.core" --version "$VERSION" "$WORK_DIR/core.pkg"

productbuild \
    --distribution "$WORK_DIR/distribution.xml" \
    --resources "$WORK_DIR/resources" \
    --package-path "$WORK_DIR" \
    "$OUT_DIR/SuperCord-macOS-Installer.pkg"

echo "Built $OUT_DIR/SuperCord-macOS-Installer.pkg"
