<p align="center">
  <img src="icon.png" alt="Underground 2 Revived" width="120" height="120">
</p>

<h1 align="center">NFSU2 Desktop</h1>

<p align="center">
  <b>Unofficial</b> standalone desktop client for <a href="https://nfsu2.xyz/">Underground 2 Revived</a> (Need for Speed: Underground 2).<br>
  <b>English</b> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <a href="https://github.com/DJTOMATO/nfsu2desktop/releases"><b>Download Latest Installer (Releases)</b></a> ·
  <a href="https://nfsu2.xyz/">Website</a> ·
  <a href="https://github.com/DJTOMATO/nfsu2desktop/issues">Report an Issue</a> ·
  <a href="https://ko-fi.com/djtomato"><b>Donate on Ko-fi</b></a>
</p>

> [!IMPORTANT]
> **Unofficial Client:** This project is an independent community project and is **not affiliated with, endorsed, maintained, or supported by** the creators or operators of [nfsu2.xyz](https://nfsu2.xyz/) or Electronic Arts.

---

## Why a desktop client?

[Underground 2 Revived](https://nfsu2.xyz/) is a web port of the classic 2004 racing game *Need for Speed: Underground 2*, running directly in modern browsers via static recompilation (`NFSU2Recomp`), WebAssembly, and WebGPU. While it runs inside standard web browsers, standard browser tabs introduce several pain points during gameplay and online multiplayer:

- **Alt-tabbing throttles background tabs:** Regular browsers throttle timers and renderers when minimized or occluded. Tabbing out to check Discord, change music, or look at a map can desync or drop your online Free Roam and race sessions.
- **Integrated vs. discrete GPU:** Laptops frequently default web browsers to low-power integrated graphics rather than your dedicated NVIDIA or AMD GPU.
- **Screen sleep on controller or wheel:** Driving with a gamepad or racing wheel without touching keyboard or mouse can trigger Windows screen timeout mid-race.
- **F12 screenshot conflicts:** Browsers typically intercept `F12` for developer tools, conflicting with the game's native `F12` screenshot feature.

This desktop client wraps `nfsu2.xyz` in a clean, high-performance Electron environment with dedicated GPU flags, zero background throttling, and controller wake-lock enabled out of the box.

## Download & Install

Grab the latest installer `Underground 2 Revived Setup.exe` from the [**Releases page**](https://github.com/DJTOMATO/nfsu2desktop/releases). When a release includes a `.flatpak` bundle, Linux users can install that bundle using the instructions below. This project is not currently distributed through Flathub.

## What's configured under the hood

- **Forced Dedicated GPU Acceleration:** Launches with `force_high_performance_gpu`, `ignore-gpu-blocklist`, `enable-unsafe-webgpu`, `enable-gpu-rasterization`, `enable-zero-copy`, and `enable-oop-rasterization` so Dawn/WebGPU utilizes your dedicated graphics card with zero-copy frame presentation.
- **No Background Throttling:** Background throttling is completely disabled (`disable-renderer-backgrounding`, `disable-background-timer-throttling`, `disable-backgrounding-occluded-windows`, `backgroundThrottling: false`), allowing you to alt-tab freely without disconnecting from multiplayer lobbies or online Free Roam.
- **Full WebAssembly Performance:** Full support for WebAssembly JSPI (`WebAssembly.Suspending`), `try_table` exception handling, tail calls, and SIMD.
- **3 GB Local Disk Cache:** Generous local disk cache keeps the ~1.8 GB streamed game assets, textures, and binaries cached locally for fast repeat launches without cache eviction.
- **Discord Rich Presence (RPC):** Shows your live in-game status directly on your Discord profile (Cruising Free Roam with nearby drivers, Drift scoring, Multiplayer races, tuning in the Garage, or Photo Mode).
- **Instant Automatic Updates (`nfsu2mod.js`):** Automatically syncs the latest Discord statuses and game improvements on startup, so you enjoy new features without having to re-download or reinstall the desktop client.
- **Persistent Profiles & Cloud Vault:** Your saved profiles, settings, and cloud vault credentials remain persisted in your client profile.
- **Display Sleep Blocker:** Prevents Windows display sleep while the client is open, ensuring uninterrupted sessions on gamepads and wheels.
- **Native Shortcut Handling:** Preserves `F12` for in-game screenshots and moves DevTools to `Ctrl + Shift + I`.

## System Requirements / Specs

| Component | Minimum | Recommended (60 - 120 FPS Widescreen) |
| :--- | :--- | :--- |
| **OS** | Windows 10 (64-bit, 1909+) or a Linux system with Flatpak | Windows 10 / 11 (64-bit); Bazzite, SteamOS, Fedora Silverblue/Kinoite |
| **CPU** | 4-core x86_64 processor | Modern 6+ core CPU (Ryzen 5 / Core i5 or better) |
| **GPU** | DirectX 12 / Vulkan capable GPU with WebGPU support | Dedicated NVIDIA (GTX 1060 / RTX series) or AMD (RX 580 / RX 6000+) |
| **RAM** | 4 GB | 8 GB+ |
| **Storage** | ~300 MB for the client + up to 3 GB cache | SSD with 3.5 GB free space |
| **Network** | Broadband connection (streams game assets) | Stable broadband for online Free Roam & races |

## Shortcuts

| Key | Action |
| :--- | :--- |
| `F11` / `Alt + Enter` | Toggle fullscreen |
| `F5` / `Ctrl + R` | Reload page |
| `Ctrl + Shift + I` | Toggle DevTools |
| `F9` | Custom radio menu (select local music folder) |
| `F12` | In-game screenshot (handled by the game) |
| `Enter` | Play / Start (on boot screen) |
| `Esc` / `Start` | Pause / Garage menu (in-game) |

## Building from Source

You need [Node.js](https://nodejs.org/) 22 and npm installed.

```bash
git clone https://github.com/DJTOMATO/nfsu2desktop.git
cd nfsu2desktop
npm ci
```

To run the client in development mode:

```bash
npm start
```

To package for your platform (outputs to `dist/`):

```bash
# Windows x64 (NSIS Installer + Portable ZIP)
npm run build:win

# Windows ARM64
npm run build:win:arm64

# Linux (AppImage + .deb)
npm run build:linux

# macOS (.dmg + .zip)
npm run build:mac
```

## Building a Flatpak (Linux)

The Flatpak target is opt-in; the existing AppImage and DEB builds are unchanged. It is suitable for immutable distributions including Bazzite, SteamOS, Fedora Silverblue, and Fedora Kinoite. The bundle targets x86_64 and uses Freedesktop Platform/SDK 25.08 and Electron2 BaseApp 25.08. Flatpak 1.16 or newer is required for the bundled input-device permission; building also requires Node.js 22, npm, flatpak-builder 1.4 or newer, AppStream CLI, and an internet connection to install the runtime, SDK, and base app.

```bash
flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
flatpak install --user -y flathub org.freedesktop.Platform//25.08 org.freedesktop.Sdk//25.08 org.electronjs.Electron2.BaseApp//25.08
npm ci
npm run test:flatpak
npm run build:flatpak
flatpak install --user ./dist/*.flatpak
flatpak run com.glas.nfsu2desktop
```

### Rootless Fedora Distrobox build workaround

In a rootless Fedora Distrobox, `flatpak-builder` may fail with `fusermount3: failed to access mountpoint: Permission denied` or `Failure spawning rofiles-fuse`. This is a build-container FUSE limitation. Electron Builder 26.15.3 does not expose an `additionalArgs` option for Flatpak Builder, so use a temporary PATH wrapper to disable only the build-time rofiles-fuse optimization:

```bash
wrapper_dir="$(mktemp -d)"
export FLATPAK_BUILDER_REAL="$(command -v flatpak-builder)"
cleanup() {
  rm -f -- "$wrapper_dir/flatpak-builder"
  rmdir -- "$wrapper_dir"
}
trap cleanup EXIT
cat > "$wrapper_dir/flatpak-builder" <<'SH'
#!/usr/bin/env sh
exec "$FLATPAK_BUILDER_REAL" --disable-rofiles-fuse "$@"
SH
chmod +x "$wrapper_dir/flatpak-builder"
PATH="$wrapper_dir:$PATH" npm run build:flatpak
```

This rootless workaround may use more build time and disk space. It does not change the packaged app's Zypak runtime sandbox or Flatpak permissions. Do not disable SELinux or use a privileged container.

The `.flatpak` file is a single-file bundle, not a self-contained runtime: Flatpak downloads the 25.08 runtime and base app from Flathub during installation if they are not already installed. Once installed, launch it from the desktop application menu or with `flatpak run com.glas.nfsu2desktop`. The app's settings, saves, and cache are stored in its Flatpak data directory under `~/.var/app/com.glas.nfsu2desktop/` and are removed only if you explicitly request data removal.

### Sandbox permissions and compatibility

Controller support is enabled by default; Flatpak 1.16 or newer is required for `--device=input`. Read-only access to `/run/udev` lets the app discover controller device metadata without granting write access to udev or general host files. The current controller implementation also requires raw input-device access, so the app can read input events from devices available to the user. Users should not need manual Flatpak permission overrides. Racing wheels and Steam Input compatibility can vary by host and remain subject to testing.

The bundle uses X11/XWayland, shared IPC, DRI graphics, input-device access, read-only `/run/udev` metadata, PulseAudio, and network access. Raw input access exposes input events; udev access is read-only and limited to device metadata. Neither grants write access to `/run/udev`, unrestricted host/home filesystem access, or direct D-Bus access. PulseAudio access is required for sound and can also expose microphone capture; Flatpak does not provide an output-only PulseAudio socket permission.

Custom radio file/folder selection should use the desktop's document portal, so no general Music-folder permission is included. This depends on the desktop portal backend and folder-selection support. If your portal cannot select a radio folder, you can optionally grant read-only access to the Music folder:

```bash
flatpak override --user --filesystem=xdg-music:ro com.glas.nfsu2desktop
```

Discord Rich Presence uses Discord's local IPC socket. The default sandbox does not grant access to another app's socket or unrestricted D-Bus; Rich Presence may therefore be unavailable in the Flatpak. This is intentional rather than granting broad access to the host.

### Troubleshooting and limitations

- **Launch/display issues:** the Flatpak launcher selects X11/XWayland automatically. Confirm that your desktop has XWayland enabled. Do not add `--no-sandbox`.
- **Controller or racing wheel not detected:** input-device and read-only udev metadata access are enabled by default; restart the app and confirm that the device is visible to the host. Racing wheel and Steam Input compatibility still needs testing.
- **GPU acceleration:** the bundle requests the generic DRI device and does not hardcode a GPU vendor. NVIDIA systems need a matching Flatpak NVIDIA driver extension; Mesa/Vulkan warnings are not necessarily failures if rendering works.
- **NVIDIA WebGPU stability:** intermittent GPU device loss is under investigation; stable gameplay has also been reported after reinstall. A [potential Linux kernel/Chromium graphics-stack issue](https://forums.developer.nvidia.com/t/595-91-07-vkcreatesemaphore-vkgetsemaphorefdkhr-fail-with-vk-error-initialization-failed-in-chromes-sandboxed-gpu-process-webgpu/385466) is being monitored, but this is not a confirmed Flatpak-specific defect. Extended gameplay testing is ongoing; no graphics workaround is recommended.
- **Custom radio:** portal behavior varies by desktop. The read-only Music-folder override above is a narrower fallback than granting access to the whole home directory.
- **Discord Rich Presence:** may not connect because the Discord IPC socket is outside the sandbox.
- **Game behavior:** keyboard/gamepad/wheel controls, audio, fullscreen, multiplayer, save persistence, and long-term cache persistence should be tested on the target system. Nonfatal D-Bus, GTK, Mesa GBM, or Vulkan warnings alone do not prove a functional problem.
- **Distribution:** the build is x86_64-only and is a local bundle. Flathub availability is not claimed.

To uninstall the app while preserving its data:

```bash
flatpak uninstall --user com.glas.nfsu2desktop
```

To remove the app and its saved data/cache:

```bash
flatpak uninstall --user --delete-data com.glas.nfsu2desktop
```

## Support & Donations

If you find this client useful and want to support its ongoing development and maintenance, consider buying a coffee! Any support is greatly appreciated:

<p align="center">
  <a href="https://ko-fi.com/djtomato">
    <img src="https://img.shields.io/badge/Ko--fi-Support%20on%20Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Support on Ko-fi">
  </a>
</p>

You can donate directly at [**ko-fi.com/djtomato**](https://ko-fi.com/djtomato). For more information, check out [SPONSORS.md](SPONSORS.md).

## Disclaimer

This is an **unofficial community desktop wrapper** for [nfsu2.xyz](https://nfsu2.xyz/). It is an independent project and is **not affiliated with, maintained, authorized, or endorsed by** the creators or operators of [nfsu2.xyz](https://nfsu2.xyz/) nor Electronic Arts. *Need for Speed* and *Need for Speed: Underground 2* are trademarks of Electronic Arts Inc. No game files, ROMs, or copyrighted assets are hosted or distributed in this repository.

