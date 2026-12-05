#!/bin/bash
# Private, local-only native AT session for batch-13-native.mjs (#432): Xvfb display :99 with no TCP,
# a private D-Bus session bus, the AT-SPI registry and Orca writing a debug log. ORCA_PREFIX selects an Orca
# install (default: the Ubuntu 24.04 package, Orca 46.1). Orca 46.1 drops MathML identifiers and numbers, so the
# recorded run used Orca 48.9 built from download.gnome.org/sources/orca/48/orca-48.9.tar.xz
# (SHA-256 be0b2bd44f80a0799f1ff2f46427d4c80d7b34845a1e74ed5e5137639c01da69) with
# `meson setup build --prefix=/opt/orca48 && ninja -C build install` (help docs skipped), run with Python 3.12.
# Source the printed env file before running the check.
set -e
D=${1:?work dir}
export DISPLAY=:99 HOME=$D/home XDG_RUNTIME_DIR=$D/run ACCESSIBILITY_ENABLED=1
mkdir -p "$HOME" "$XDG_RUNTIME_DIR"; chmod 700 "$XDG_RUNTIME_DIR"
Xvfb :99 -screen 0 1280x1000x24 -nolisten tcp > "$D/xvfb.log" 2>&1 &
sleep 1
eval "$(dbus-launch --sh-syntax)"
gsettings set org.gnome.desktop.interface toolkit-accessibility true 2>/dev/null || true
/usr/libexec/at-spi-bus-launcher --launch-immediately > "$D/atspi.log" 2>&1 &
sleep 1
P=${ORCA_PREFIX:-/usr}
PYTHONPATH=$P/lib/python3/dist-packages /usr/bin/python3.12 $P/bin/orca --replace --debug-file="$D/orca.log" > "$D/orca.out" 2>&1 &
sleep 3
echo "export DISPLAY=:99 HOME=$HOME XDG_RUNTIME_DIR=$XDG_RUNTIME_DIR DBUS_SESSION_BUS_ADDRESS='$DBUS_SESSION_BUS_ADDRESS' ACCESSIBILITY_ENABLED=1 ORCA_LOG=$D/orca.log" > "$D/env.sh"
echo "$D/env.sh"
