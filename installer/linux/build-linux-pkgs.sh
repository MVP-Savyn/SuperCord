#!/usr/bin/env bash
set -euo pipefail

# Builds SuperCord-Linux.deb, SuperCord-Linux.rpm (when rpmbuild is available),
# SuperCord-Linux-install.sh, and universal SuperCord-Addon.zip
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
VERSION="${1:-$(node -p "require('$ROOT_DIR/package.json').version")}"
OUT_DIR="$ROOT_DIR/release-out"
WORK_DIR="$(mktemp -d)"
trap 'rm -rf "$WORK_DIR"' EXIT

for req in "$ROOT_DIR/package.json" "$ROOT_DIR/supercord-loader.js" "$ROOT_DIR/manager/main.cjs"; do
    if [ ! -f "$req" ]; then
        echo "Error: missing required file $req" >&2
        exit 1
    fi
done

mkdir -p "$OUT_DIR"

# 1. Universal SuperCord-Addon.zip
ZIP_STAGE="$WORK_DIR/addon"
mkdir -p "$ZIP_STAGE/manager"
cp -f "$ROOT_DIR/package.json" "$ZIP_STAGE/"
cp -f "$ROOT_DIR/supercord-loader.js" "$ZIP_STAGE/"
cp -Rf "$ROOT_DIR/manager/"* "$ZIP_STAGE/manager/"
rm -f "$OUT_DIR/SuperCord-Addon.zip"
(cd "$ZIP_STAGE" && zip -r -q "$OUT_DIR/SuperCord-Addon.zip" .)
echo "Built: $OUT_DIR/SuperCord-Addon.zip"

# 2. Standalone universal Linux installer script
cp -f "$ROOT_DIR/installer/linux/install.sh" "$OUT_DIR/SuperCord-Linux-install.sh"
chmod 755 "$OUT_DIR/SuperCord-Linux-install.sh"
echo "Built: $OUT_DIR/SuperCord-Linux-install.sh"

# 3. Debian package (.deb)
DEB_ROOT="$WORK_DIR/deb"
mkdir -p "$DEB_ROOT/DEBIAN" "$DEB_ROOT/usr/share/supercord/manager" "$DEB_ROOT/usr/bin"
cp -f "$ROOT_DIR/package.json" "$DEB_ROOT/usr/share/supercord/"
cp -f "$ROOT_DIR/supercord-loader.js" "$DEB_ROOT/usr/share/supercord/"
cp -Rf "$ROOT_DIR/manager/"* "$DEB_ROOT/usr/share/supercord/manager/"
rm -f \
    "$DEB_ROOT/usr/share/supercord/manager/win-backdrop.cs" \
    "$DEB_ROOT/usr/share/supercord/manager/win-backdrop.exe"
cp -f "$ROOT_DIR/installer/linux/install.sh" "$DEB_ROOT/usr/bin/supercord-install"
chmod 755 "$DEB_ROOT/usr/bin/supercord-install"

cat > "$DEB_ROOT/DEBIAN/control" <<EOF
Package: supercord
Version: $VERSION
Section: net
Priority: optional
Architecture: all
Depends: bash, curl
Recommends: python3, unzip
Maintainer: Savin <https://github.com/MVP-Savyn/SuperCord>
Description: SuperCord - Multi-plugin loader and GitHub updater for Vencord/Equicord
 Non-destructive chain-loader that adds a native blue SuperCord section inside
 Vencord/Equicord's Plugins tab, with GitHub topic discovery, on-demand installs,
 and 1-click updates.
EOF

cat > "$DEB_ROOT/DEBIAN/postinst" <<'EOF'
#!/usr/bin/env bash
set -e
if [ -n "${SUDO_USER:-}" ] && [ "$SUDO_USER" != "root" ]; then
    su - "$SUDO_USER" -c "/usr/bin/supercord-install --mode auto" || true
fi
exit 0
EOF
chmod 755 "$DEB_ROOT/DEBIAN/postinst"

cat > "$DEB_ROOT/DEBIAN/prerm" <<'EOF'
#!/usr/bin/env bash
set -e
if [ "$1" = "remove" ] && [ -n "${SUDO_USER:-}" ] && [ "$SUDO_USER" != "root" ]; then
    su - "$SUDO_USER" -c "/usr/bin/supercord-install --uninstall" || true
fi
exit 0
EOF
chmod 755 "$DEB_ROOT/DEBIAN/prerm"

dpkg-deb --build --root-owner-group "$DEB_ROOT" "$OUT_DIR/SuperCord-Linux.deb"
echo "Built: $OUT_DIR/SuperCord-Linux.deb"

# 4. RPM package (.rpm)
if command -v rpmbuild >/dev/null 2>&1; then
    RPM_TOP="$WORK_DIR/rpmbuild"
    mkdir -p "$RPM_TOP"/{BUILD,RPMS,SOURCES,SPECS,SRPMS}
    tar -czf "$RPM_TOP/SOURCES/supercord-$VERSION.tar.gz" -C "$DEB_ROOT" usr
    cat > "$RPM_TOP/SPECS/supercord.spec" <<EOF
%global debug_package %{nil}
%global _enable_debug_package 0
Name:           supercord
Version:        $VERSION
Release:        1%{?dist}
Summary:        SuperCord - Multi-plugin loader and GitHub updater for Vencord/Equicord
License:        GPL-3.0-only
BuildArch:      noarch
Requires:       bash, curl
Recommends:     python3, unzip
Source0:        supercord-%{version}.tar.gz

%description
Non-destructive chain-loader that adds a native blue SuperCord section inside
Vencord/Equicord's Plugins tab, with GitHub topic discovery, on-demand installs,
and 1-click updates.

%prep
%setup -q -c

%install
mkdir -p %{buildroot}
cp -a usr %{buildroot}/

%files
/usr/share/supercord/*
/usr/bin/supercord-install

%post
if [ -n "\${SUDO_USER:-}" ] && [ "\${SUDO_USER}" != "root" ]; then
    su - "\${SUDO_USER}" -c "/usr/bin/supercord-install --mode auto" || true
fi

%preun
if [ "\$1" -eq 0 ] && [ -n "\${SUDO_USER:-}" ] && [ "\${SUDO_USER}" != "root" ]; then
    su - "\${SUDO_USER}" -c "/usr/bin/supercord-install --uninstall" || true
fi
EOF
    rpmbuild --define "_topdir $RPM_TOP" -bb "$RPM_TOP/SPECS/supercord.spec"
    cp -f "$RPM_TOP/RPMS/noarch/"*.rpm "$OUT_DIR/SuperCord-Linux.rpm"
    echo "Built: $OUT_DIR/SuperCord-Linux.rpm"
else
    echo "Note: rpmbuild not found; skipping .rpm"
fi
