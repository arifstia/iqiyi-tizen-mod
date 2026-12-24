# Changelog

Semua perubahan penting pada **iQiya TV Mod (Samsung Tizen TV)** dicatat dalam file ini.
All notable changes to **iQiya TV Mod (Samsung Tizen TV)** are documented in this file.

Format mengikuti prinsip [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/).

---

## [v2.2] — 2026-12-24

### Diperbaiki / Fixed
- **Subtitle hilang saat Kualitas Otomatis aktif** (`project/mod/mod.js`, `freePlayData`):
  - **ID**: Sebelumnya `p.bt = 0` dan `p.et = 0` membatasi jendela render subtitle ke `[0, 0]`, sehingga subtitle langsung dibersihkan pada `timeupdate` pertama meskipun daftar subtitle (`program.stl`) tetap ada. Kini `p.et` diisi dengan durasi stream terpilih (`duration`), atau `-1` jika durasi tidak tersedia dan `p.et` server tidak positif.
  - **EN**: Previously forcing `p.bt = 0` and `p.et = 0` collapsed the subtitle render window to `[0, 0]`, clearing subtitles on the first `timeupdate` even though `program.stl` remained intact. `p.et` is now set to the selected stream's `duration` (or `-1` if unavailable and the server's `p.et` is non-positive).
- **Build & Repositori**:
  - **ID**: Merapikan struktur root repositori, mengganti file `.txt` lama dengan `README.md` (ID), `README.en.md` (EN), `CHANGELOG.md`, dan `.gitignore`.
  - **EN**: Cleaned up the repository root, replacing legacy `.txt` notes with `README.md` (ID), `README.en.md` (EN), `CHANGELOG.md`, and `.gitignore`.

### Catatan Paket / Build Info
- `build/aqiyi-unsigned.wgt` — `3,593,235 bytes` (MD5: `acbc9a44a73249fe5105e2a301be7940`)
- App version (`project/config.xml`): `10.1.4`

---

## [v2.1] — 2026-12-23

### Ditambahkan / Added
- **Menu `iQiya Mod` di Pengaturan Bawaan** (`project/chunks/components-6ebef25e-samsung990.js`):
  - **ID**: Menambahkan entri `iQiya Mod` tepat di bawah *Display* agar mudah diakses di TV Samsung tanpa tombol warna.
  - **EN**: Added a native `iQiya Mod` entry directly below *Display* for Samsung TV remotes without color buttons.
- **Dukungan 2 Bahasa (ID / EN)**, **Jam Digital**, dan **Diagnostik Stream** di dalam side-drawer.

### Diubah / Changed
- **Desain UI Side-Drawer**:
  - **ID**: Mendesain ulang overlay menjadi side-drawer ringkas (`440px`, sudut membulat, tanpa `backdrop-filter: blur()` dan bayangan berat) agar ringan di WebView Tizen TV.
  - **EN**: Redesigned the overlay as a compact `440px` right-docked side-drawer with rounded corners and no heavy blur/shadows for smoother Tizen TV performance.
- **Penanganan Override CDN** (`project/index.html`):
  - **ID**: Menonaktifkan pengambilan `entrys` online dari `tv.iq.com/tv/switch` dan membersihkan `localStorage['webtv_storage_js']` agar seluruh chunk lokal yang sudah di-patch selalu dimuat.
  - **EN**: Disabled remote `entrys` override from `tv.iq.com/tv/switch` and cleared `localStorage['webtv_storage_js']` so patched local chunks always load.

### Diperbaiki / Fixed
- **Pencegahan `Error- T00006, url is null`**:
  - **ID**: Tidak menimpa kode error server saat respons `/dash` tidak mengandung URL stream yang dapat diputar (`hasPlayableStream`), serta menjaga sesi login asli agar tidak tertimpa.
  - **EN**: Preserves original server error codes when `/dash` contains no playable stream URL (`hasPlayableStream`), and preserves real user login sessions.

---

## [v2.0] — Initial Mod Release

### Ditambahkan / Added
- Mod menu awal untuk Samsung Tizen TV (`project/mod/mod.js`, `project/mod/mod.css`):
  - Sakelar Utama (`Master Switch`).
  - Blokir Iklan (`Ad Block` untuk `sponsored_ad`, `pre_play`, `ibd-as s1`).
  - Kualitas Otomatis (`1080p` / `4K` sesuai dukungan `window.__chromeWidevine__`).
  - Pintasan remote (`YELLOW`, `GREEN`, `BLUE`, `INFO+1`, `999`, `000`).
  - Paket `build/aqiyi-unsigned.wgt` siap di-sign dengan Tizen Studio.
