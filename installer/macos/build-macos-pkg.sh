#!/usr/bin/env bash
set -euo pipefail

# Build SuperCord macOS .pkg installer (run on macOS with pkgbuild/productbuild)
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
VERSION="${1:-$(node -p "require('$ROOT_DIR/package.json').version")}"
OUT_DIR="$ROOT_DIR/release-out"
STAGE="$(mktemp -d /tmp/supercord-pkg-XXXXXX)"
SCRIPTS="$(mktemp -d /tmp/supercord-scripts-XXXXXX)"
trap 'rm -rf "$STAGE" "$SCRIPTS"' EXIT

mkdir -p "$STAGE/Library/Application Support/SuperCord/manager" "$OUT_DIR"
cp -f "$ROOT_DIR/package.json" "$STAGE/Library/Application Support/SuperCord/"
cp -f "$ROOT_DIR/supercord-loader.js" "$STAGE/Library/Application Support/SuperCord/"
cp -Rf "$ROOT_DIR/manager/"* "$STAGE/Library/Application Support/SuperCord/manager/"

cp -f "$SCRIPT_DIR/postinstall" "$SCRIPTS/postinstall"
chmod +x "$SCRIPTS/postinstall"

pkgbuild \
    --root "$STAGE" \
    --scripts "$SCRIPTS" \
    --identifier "com.savincord.supercord" \
    --version "$VERSION" \
    --install-location "/" \
    "$OUT_DIR/SuperCord-macOS-Installer.pkg"

echo "Built $OUT_DIR/SuperCord-macOS-Installer.pkg"
