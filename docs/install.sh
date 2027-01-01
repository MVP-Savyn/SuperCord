#!/usr/bin/env bash
set -euo pipefail

# SuperCord — Universal Linux Installer (all distros + Flatpak)
# Modes: --mode auto|vencord|equicord|existing | --uninstall

MODE="auto"
UNINSTALL=0
while [ $# -gt 0 ]; do
    case "$1" in
        --uninstall) UNINSTALL=1; shift ;;
        --mode) MODE="${2:-auto}"; shift 2 ;;
        *) shift ;;
    esac
done

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." 2>/dev/null || pwd)"
XDG_DATA="${XDG_DATA_HOME:-$HOME/.local/share}"
XDG_CFG="${XDG_CONFIG_HOME:-$HOME/.config}"
DATA_DIR="$XDG_DATA/SuperCord"
PLUGINS_DIR="$DATA_DIR/plugins"
TARGET_JSON="$DATA_DIR/target.json"
LOADER_PATH="$DATA_DIR/supercord-loader.js"
LEGACY_CC_DIST="$XDG_DATA/CinemaCord/addon-dist"

log() { printf "\033[1;34m[SuperCord]\033[0m %s\n" "$*"; }
err() { printf "\033[1;31m[Error]\033[0m %s\n" "$*" >&2; }

run_as_needed() {
    local target_dir="$1"; shift
    if [ -w "$target_dir" ] || { [ ! -e "$target_dir" ] && [ -w "$(dirname "$target_dir")" ]; }; then
        "$@"
    elif command -v sudo >/dev/null 2>&1; then
        sudo "$@"
    else
        err "Permisos insuficientes en $target_dir"
        return 1
    fi
}

find_discord_resources() {
    local candidates=(
        "/usr/share/discord/resources"
        "/usr/share/discord-ptb/resources"
        "/usr/share/discord-canary/resources"
        "/usr/share/discord-development/resources"
        "/opt/discord/resources"
        "/opt/Discord/resources"
        "/usr/lib64/discord/resources"
        "/usr/lib/discord/resources"
        "$HOME/.local/share/discord/resources"
        "$HOME/.local/share/flatpak/app/com.discordapp.Discord/current/active/files/discord/resources"
        "/var/lib/flatpak/app/com.discordapp.Discord/current/active/files/discord/resources"
        "$HOME/.local/share/flatpak/app/com.discordapp.DiscordPTB/current/active/files/discord-ptb/resources"
        "/var/lib/flatpak/app/com.discordapp.DiscordPTB/current/active/files/discord-ptb/resources"
        "$HOME/.local/share/flatpak/app/com.discordapp.DiscordCanary/current/active/files/discord-canary/resources"
        "/var/lib/flatpak/app/com.discordapp.DiscordCanary/current/active/files/discord-canary/resources"
    )
    for d in "${candidates[@]}"; do
        if [ -d "$d" ] && { [ -f "$d/app.asar" ] || [ -f "$d/_app.asar" ] || [ -d "$d/app" ]; }; then
            echo "$d"
        fi
    done
}

is_usable_patcher() {
    local p="$1"
    [ -n "$p" ] && [ -f "$p" ] || return 1
    [[ "$p" != *"SuperCord/supercord-loader.js"* ]] || return 1
    [[ "$p" != *"CinemaCord/addon-dist/chain-loader.js"* ]] || return 1
    if [[ "$p" == */Vencord/dist/* ]] && grep -q "migrateLegacyToAsar" "$p" 2>/dev/null; then
        return 1
    fi
    return 0
}

detect_patcher() {
    local app_index="$1"
    if [ -f "$app_index" ]; then
        local existing
        existing="$(grep -oE 'require\("[^"]+"\)' "$app_index" 2>/dev/null | head -n1 | sed -E 's/^require\("([^"]+)"\)$/\1/' || true)"
        if is_usable_patcher "$existing"; then
            echo "$existing"; return 0
        fi
    fi
    for p in \
        "$XDG_DATA/DiscordP2P/bundles/addon-dist/chain-loader.js" \
        "$XDG_CFG/Equicord/equicord.asar" \
        "$XDG_CFG/Equicord/desktop.asar" \
        "$XDG_CFG/Equicord/dist/desktop/patcher.js" \
        "$XDG_CFG/Equicord/dist/patcher.js" \
        "$XDG_CFG/Vencord/dist/patcher.js" \
        "$XDG_CFG/Vencord/dist/desktop/patcher.js" \
        "$XDG_CFG/Vencord/vencord.asar" \
        "$XDG_CFG/Vencord/desktop.asar"; do
        if is_usable_patcher "$p"; then
            echo "$p"; return 0
        fi
    done
    return 1
}

if [ "$UNINSTALL" -eq 1 ]; then
    log "Desinstalando SuperCord..."
    orig_patcher=""
    if [ -f "$TARGET_JSON" ] && command -v python3 >/dev/null 2>&1; then
        orig_patcher="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1],encoding="utf-8-sig")).get("targetPatcher",""))' "$TARGET_JSON" 2>/dev/null || true)"
    fi
    while IFS= read -r res_dir; do
        [ -n "$res_dir" ] || continue
        if [ -f "$res_dir/app/index.js" ] && grep -q "SuperCord" "$res_dir/app/index.js" 2>/dev/null; then
            if [ -n "$orig_patcher" ] && [ -f "$orig_patcher" ]; then
                run_as_needed "$res_dir/app" bash -c 'printf '\''require("%s");\n'\'' "$1" > "$2/app/index.js"' _ "$orig_patcher" "$res_dir"
            elif [ -f "$res_dir/_app.asar" ]; then
                run_as_needed "$res_dir" rm -rf "$res_dir/app"
                run_as_needed "$res_dir" mv "$res_dir/_app.asar" "$res_dir/app.asar"
            fi
        fi
    done < <(find_discord_resources)
    rm -rf "$DATA_DIR"
    log "SuperCord desinstalado por completo."
    exit 0
fi

mkdir -p "$DATA_DIR/manager"
if [ -f "$REPO_ROOT/supercord-loader.js" ]; then
    SRC_DIR="$REPO_ROOT"
elif [ -f "$SCRIPT_DIR/supercord-loader.js" ]; then
    SRC_DIR="$SCRIPT_DIR"
elif [ -f "/usr/share/supercord/supercord-loader.js" ]; then
    SRC_DIR="/usr/share/supercord"
else
    SRC_DIR=""
fi

if [ -n "$SRC_DIR" ]; then
    cp -f "$SRC_DIR/supercord-loader.js" "$LOADER_PATH"
    [ -f "$SRC_DIR/package.json" ] && cp -f "$SRC_DIR/package.json" "$DATA_DIR/package.json"
    cp -Rf "$SRC_DIR/manager/"* "$DATA_DIR/manager/"
else
    TMP_DL="$(mktemp -d)"
    trap 'rm -rf "$TMP_DL"' EXIT
    ADDON_URL="https://github.com/MVP-Savyn/SuperCord/releases/latest/download/SuperCord-Addon.zip"
    log "Descargando SuperCord desde $ADDON_URL..."
    curl -fsSL --proto '=https' -o "$TMP_DL/SuperCord-Addon.zip" "$ADDON_URL"
    if command -v unzip >/dev/null 2>&1; then
        unzip -oq "$TMP_DL/SuperCord-Addon.zip" -d "$DATA_DIR"
    elif command -v python3 >/dev/null 2>&1; then
        python3 - "$TMP_DL/SuperCord-Addon.zip" "$DATA_DIR" <<'PYEOF'
import os, sys, zipfile
zip_path, dst = sys.argv[1], os.path.realpath(sys.argv[2])
with zipfile.ZipFile(zip_path) as zf:
    for info in zf.infolist():
        target = os.path.realpath(os.path.join(dst, info.filename))
        if not target.startswith(dst + os.sep) and target != dst:
            raise RuntimeError(f"Blocked unsafe path in zip: {info.filename}")
        zf.extract(info, dst)
PYEOF
    else
        err "Se necesita 'unzip' o 'python3' para extraer SuperCord-Addon.zip"
        exit 1
    fi
    if [ ! -f "$LOADER_PATH" ]; then
        err "La descarga no contiene supercord-loader.js"
        exit 1
    fi
fi

# Transparent migration from legacy CinemaCord
if [ -f "$LEGACY_CC_DIST/addon-native.cjs" ] && [ -f "$LEGACY_CC_DIST/addon-renderer.js" ]; then
    CC_DST="$PLUGINS_DIR/CinemaCord/0.4.0"
    if [ ! -f "$CC_DST/addon-renderer.js" ]; then
        mkdir -p "$CC_DST"
        cp -Rf "$LEGACY_CC_DIST/"* "$CC_DST/"
        rm -f "$CC_DST/chain-loader.js" "$CC_DST/"*.bak "$CC_DST/"*.old 2>/dev/null || true
        log "CinemaCord migrado automáticamente a $CC_DST"
    fi
fi

PATCHER_PATH=""
if [ "$MODE" = "vencord" ]; then
    DEST_DIST="$XDG_CFG/Vencord/dist"
    mkdir -p "$DEST_DIST"
    rm -f "$XDG_CFG/Vencord/vencord.asar"
    for f in patcher.js preload.js renderer.js renderer.css; do
        curl -fsSL -o "$DEST_DIST/$f" "https://github.com/Vendicated/Vencord/releases/latest/download/$f"
    done
    printf '{}' > "$DEST_DIST/package.json"
    PATCHER_PATH="$DEST_DIST/patcher.js"
elif [ "$MODE" = "equicord" ]; then
    DEST_ASAR="$XDG_CFG/Equicord/equicord.asar"
    mkdir -p "$(dirname "$DEST_ASAR")"
    curl -fsSL -o "$DEST_ASAR" "https://github.com/Equicord/Equicord/releases/latest/download/desktop.asar"
    PATCHER_PATH="$DEST_ASAR"
else
    while IFS= read -r res_dir; do
        [ -n "$res_dir" ] || continue
        if PATCHER_PATH="$(detect_patcher "$res_dir/app/index.js")"; then break; fi
    done < <(find_discord_resources)
fi

if [ -n "$PATCHER_PATH" ]; then
    printf '{\n  "targetPatcher": "%s",\n  "mode": "%s"\n}\n' "$PATCHER_PATH" "$MODE" > "$TARGET_JSON"
    log "Modo '$MODE' -> base: $PATCHER_PATH"
fi

while IFS= read -r res_dir; do
    [ -n "$res_dir" ] || continue
    if [ -f "$res_dir/app.asar" ] && [ ! -f "$res_dir/_app.asar" ] && [ ! -d "$res_dir/app" ]; then
        run_as_needed "$res_dir" mv "$res_dir/app.asar" "$res_dir/_app.asar"
    fi
    run_as_needed "$res_dir" mkdir -p "$res_dir/app"
    run_as_needed "$res_dir/app" bash -c 'printf '\''{"name":"discord","main":"index.js"}\n'\'' > "$1/app/package.json"' _ "$res_dir"
    run_as_needed "$res_dir/app" bash -c 'printf '\''require("%s");\n'\'' "$1" > "$2/app/index.js"' _ "$LOADER_PATH" "$res_dir"
    log "Encadenado en $res_dir"
done < <(find_discord_resources)

log "SuperCord instalado. Reinicia Discord para activarlo."
