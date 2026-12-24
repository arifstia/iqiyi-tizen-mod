# iQiya TV Mod — Samsung Tizen TV

[Bahasa Indonesia](README.md) · **English** · [Changelog](CHANGELOG.md)

License: **[GNU General Public License v3.0](LICENSE)**

## Mod Menu Preview

The English interface is designed for TV remotes: a compact right-side drawer keeps the player visible while exposing the most-used controls and live stream information.

<p align="center">
  <img src="docs/screenshots/mod-menu-en.svg" alt="iQiya Mod v2.2 English menu on Samsung Tizen TV" width="900">
</p>

<p align="center"><em>iQiya Mod v2.2 — English menu with remote-friendly controls and stream diagnostics.</em></p>

Lightweight interface and utility mod for the **iQiya** **Samsung Tizen TV** app (`project/` is ready to import into Tizen Studio, and `build/aqiyi-unsigned.wgt` is ready to sign).

> **Version Info**
> - **Mod Version**: `v2.2` (by: `ar_sep`)
> - **App Version (`config.xml`)**: `10.1.4`
> - **Application ID**: `IqiyaCln26.iQiya`
> - **Package ID**: `IqiyaCln26` (10 characters, valid Tizen)
> - **Build Status**: Unsigned (`build/aqiyi-unsigned.wgt`, MD5: `acbc9a44a73249fe5105e2a301be7940`)

## About This Project

**iQiya TV Mod** is an open-source community project focused on a cleaner, lighter, and more comfortable iQiyi experience on Samsung Tizen TV. It adds a remote-friendly control menu, video quality selection, a digital clock, app reload controls, and stream diagnostics—all served from local assets to stay responsive on TV hardware.

This project is useful for users, Tizen developers, and mod authors who want to:

- explore and extend a ready-to-import Tizen project;
- control mod features directly from the TV remote without an extra keyboard;
- inspect quality, codec, bitrate, and playlist duration while troubleshooting;
- contribute through issues, pull requests, and compatibility reports.

> **Important:** this project does not bypass VIP accounts, tokens, DRM, or server authorization. Content availability continues to depend on account entitlements and iQIYI server responses.

### Keywords

`Samsung Tizen TV` · `iQIYI` · `iQiya` · `Tizen Studio` · `Tizen WGT` · `TV remote` · `stream diagnostics` · `open source mod`

If this project helps you, leave a ⭐ on GitHub and share the repository so other Tizen TV users can find it.

---

## Repository Structure

```text
.
├── README.md                 # Main documentation (Bahasa Indonesia)
├── README.en.md              # Documentation (English)
├── CHANGELOG.md              # Version history
├── .gitignore                # Excludes certificates, IDE, and OS files
├── build/
│   └── aqiyi-unsigned.wgt    # Unsigned .wgt package ready for signing
└── project/                  # Tizen project folder (import into Tizen Studio)
    ├── config.xml            # Samsung Tizen TV app manifest
    ├── index.html            # Main entry & local loader (no CDN chunk override)
    ├── service-worker.js     # Cache & MD5 revision manifest for local assets
    ├── mod/
    │   ├── mod.js            # Core mod menu, remote key handling & diagnostics (ES5)
    │   └── mod.css           # Lightweight 440px side-drawer styles (no heavy blur)
    ├── chunks/               # App JavaScript bundles
    ├── images/               # UI image assets
    ├── js/                   # Runtime JS
    ├── resources/            # App icons (iqiyi_logo.png)
    ├── service/              # Optional service scripts
    └── static/               # CSS and supporting libraries
```

---

## Menu Features (`iQiya Mod v2.2`)

The menu is designed as a **compact right-docked side-drawer** (`440px`, rounded corners, no `backdrop-filter: blur()` for smooth performance on Tizen TV). It includes **8 items**:

1. **Master Switch** — Enable or disable all mod features at once.
2. **Ad Block** — Returns empty payloads for ad endpoints (`sponsored_ad`, `pre_play`, `ibd-as s1`).
3. **Auto Quality** — Automatically selects `1080p` or `4K` (when `window.__chromeWidevine__` is supported), hides promotional/preview panels, and preserves the subtitle playback window (`p.bt`/`p.et`).
4. **Language** — Switch menu language between **Indonesian (`ID`)** and **English (`EN`)**.
5. **Digital Clock** — Lightweight top-left corner clock (synced per minute).
6. **Reload App** — Reloads the WebView to cleanly apply changes.
7. **Reset Default** — Restores all mod settings back to defaults.
8. **Close Menu** — Closes the overlay and returns to the iQiya player.

### Server-Side Limitations

No client-side mod can override server-side authorization. Real account entitlements and tokens remain controlled by the iQIYI server; when a server only returns a short preview/trial stream (~6 minutes), that restriction comes from the server.

---

## How to Open the Menu & Remote Controls

### 1. Via In-App Settings (Recommended)
For Samsung remotes without dedicated color keys:
1. Open **Settings** inside the iQiya app.
2. Select **`iQiya Mod`** (located directly below *Display*).

### 2. Remote Key Shortcuts
| Key / Combo | Action |
| :--- | :--- |
| **Yellow (`YELLOW / 405`)** | Open `iQiya Mod` menu |
| **Green (`GREEN / 404`)** — tap once | Quick-toggle Master Switch (ON/OFF) |
| **Green (`GREEN / 404`)** — hold ~700 ms | Open `iQiya Mod` menu |
| **Blue (`BLUE / 406`)** | Reload the app |
| **`INFO` + `1`** or **`9 9 9`** or **`0 0 0`** | Open `iQiya Mod` menu (color-keyless remotes) |
| **Click `MOD` corner badge** | Open menu (when using pointer/mouse) |

### 3. In-Menu Navigation
- **Up / Down (`▲ / ▼`)**: Move selection.
- **OK / Enter / Left / Right**: Toggle option or run action.
- **Back / Esc / Yellow**: Close menu.

---

## Stream Diagnostics

Open the `iQiya Mod` menu while playing a video to inspect the **Stream Diagnostics** card:
- **Server**: Raw server response code (e.g., `A00000`, `Q00501`).
- **Offered**: Bitrates returned by the server (e.g., `360p/480p/720p/1080p`).
- **Selected**: Active bitrate and format chosen by the player.
- **Duration**: `#EXTINF` playlist duration check (full length vs. ~6 min preview / `no playlist`).
- **Codec**: `canPlayType` result (`H.264 ok`, `VP9`, `AV1`, or `NOT SUPPORTED`).

> If `NOT SUPPORTED` appears for 4K, disable **Auto Quality** or pick **1080p** manually in the player (H.264 1080p is supported across Tizen TVs).

---

## Installing on Samsung Tizen TV

### Method 1: Apps2Samsung (easiest)

[Apps2Samsung](https://github.com/Apps2Samsung/Apps2Samsung) is a one-click installer for Samsung TVs, projectors, and smart monitors running Tizen. It can discover the TV, create a Samsung certificate, sign the `.wgt` file, and install it without opening Tizen Studio.

#### Prepare the TV

1. Put the TV and the computer/phone on the same Wi-Fi/LAN network.
2. Enable **Developer Mode** on the Samsung TV:
   - Open **Apps**, then press **12345** on the remote (some models provide Developer Mode through the Apps settings instead).
   - Enable **Developer Mode**.
   - Enter the IP address of the computer/phone running Apps2Samsung in **Host PC IP**.
   - Restart the TV if prompted.
3. After the TV restarts, confirm that Developer Mode is still enabled and the network has not changed.

#### Install with Apps2Samsung

1. Download Apps2Samsung for Windows, Linux, macOS, or Android from the [releases page](https://github.com/Apps2Samsung/Apps2Samsung/releases). The iPhone version is available through SideStore as described by the Apps2Samsung project.
2. Open Apps2Samsung and allow local-network access if requested.
3. Select the detected Samsung TV. If it does not appear, check the network, **Host PC IP**, and Developer Mode status.
4. Choose the option to install a **custom/local `.wgt` file**.
5. Select `build/aqiyi-unsigned.wgt` from this repository. If using a release asset, download the `.wgt` from [Release v2.2.0](https://github.com/arifstia/iqiyi-tizen-mod/releases/tag/v2.2.0).
6. Complete the **Samsung sign-in** once. Apps2Samsung will create and store a certificate for that TV.
7. Press **Install** and wait for signing and installation to finish.
8. Launch the app from **Home > Apps**. If it is not visible or old assets are still shown, press **Home**, close the app, and launch it again.

> **Note:** `aqiyi-unsigned.wgt` is intentionally unsigned. Apps2Samsung signs it for the selected TV before installing it. The certificate is tied to the TV/DUID, so a package signed for one TV may not install on another TV.

### Method 2: Tizen Studio / CLI

1. Enable **Developer Mode** on your Samsung TV and note its **DUID**.
2. Create a **Samsung Certificate** (*Author* + *Distributor*) using your TV's DUID in **Tizen Studio Certificate Manager**.
3. Sign and install the `.wgt` package via CLI:

```bash
tizen package -t wgt -s <PROFILE_NAME> -- build/aqiyi-unsigned.wgt
tizen install -n build/aqiyi-unsigned.wgt -t <TV_DEVICE_NAME>
```

> **Post-install tip**: Press **HOME** on the remote and relaunch the app once so the Service Worker refreshes cached assets.

### Installation Troubleshooting

- **TV not detected:** make sure both devices are on the same network, **Host PC IP** is correct, and the firewall allows local connections.
- **Certificate/DUID error:** repeat Samsung sign-in and use a certificate that includes the TV's DUID.
- **Install failed due to package/signature:** use the original `.wgt` from the release and let Apps2Samsung perform signing; do not modify the package after signing.
- **App does not appear:** restart the TV, reopen the Apps menu, and confirm that the model runs Tizen (older Orsay TVs are not supported).
- **Old version still appears:** fully close the app, press **HOME**, and relaunch it so the Service Worker cache can refresh.

---

## Local Syntax Verification

```bash
node --check project/mod/mod.js
```

---

## Credits

- Mod & UI: **ar_sep**
- Target Platform: **Samsung Tizen TV** (`required_version="2.4"`)
