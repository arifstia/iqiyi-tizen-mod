# iQiya TV Mod

> Pengalaman iQiyi yang lebih bersih, ringan, dan mudah dikontrol di Samsung Tizen TV.
>
> **iQiyi Tizen MOD** — remote-friendly ad control, auto quality, stream diagnostics, dan instalasi mudah untuk Samsung Tizen TV 5.0+.

<p>
  <a href="https://github.com/arifstia/iqiyi-tizen-mod/releases"><img src="https://img.shields.io/github/v/release/arifstia/iqiyi-tizen-mod?style=for-the-badge&label=release&color=00b894" alt="Latest release"></a>
  <a href="https://github.com/arifstia/iqiyi-tizen-mod/releases"><img src="https://img.shields.io/github/downloads/arifstia/iqiyi-tizen-mod/total?style=for-the-badge&color=0984e3" alt="Downloads"></a>
  <a href="https://github.com/arifstia/iqiyi-tizen-mod/blob/main/README.md"><img src="https://img.shields.io/badge/platform-Samsung%20Tizen%20TV-111111?style=for-the-badge&logo=samsung" alt="Samsung Tizen TV"></a>
  <a href="https://github.com/arifstia/iqiyi-tizen-mod/stargazers"><img src="https://img.shields.io/github/stars/arifstia/iqiyi-tizen-mod?style=for-the-badge&color=f1c40f" alt="GitHub stars"></a>
</p>

**Bahasa Indonesia** · [English](README.en.md) · [Changelog](CHANGELOG.md) · [Download Release](https://github.com/arifstia/iqiyi-tizen-mod/releases/latest)

Lisensi: **[GNU General Public License v3.0](LICENSE)**

## 🖼️ Preview Menu Mod

Antarmuka mod dibuat untuk navigasi remote TV. Drawer di sisi kanan menjaga video tetap terlihat sambil menyediakan kontrol utama dan informasi diagnostik stream secara langsung.

<p align="center">
  <img src="docs/screenshots/mod-menu-en.svg" alt="Preview menu iQiya Mod v2.2 di Samsung Tizen TV" width="900">
</p>

<p align="center"><em>iQiya Mod v2.2 — menu English dengan kontrol ramah remote dan diagnostik stream.</em></p>

![Samsung Tizen TV](https://img.shields.io/badge/Samsung%20Tizen%20TV-supported-00b894?style=flat-square)
![Tizen 5.0+](https://img.shields.io/badge/Tizen-5.0%2B-0984e3?style=flat-square)
![Unsigned WGT](https://img.shields.io/badge/build-unsigned%20WGT-f39c12?style=flat-square)
![Open Source](https://img.shields.io/badge/project-open%20source-6c5ce7?style=flat-square)

## ✨ Tentang Proyek

**iQiya TV Mod** adalah proyek komunitas open-source untuk Samsung Tizen TV. Mod ini menambahkan menu kontrol yang ramah remote, pemilih kualitas video, jam digital, kontrol reload, dan diagnostik stream dengan aset lokal agar tetap ringan di perangkat TV.

> **Transparansi:** proyek ini tidak membypass VIP, token, DRM, atau otorisasi server. Ketersediaan konten tetap mengikuti hak akses akun dan respons server iQIYI.

## 🚀 Fitur Utama

| Fitur | Deskripsi |
| --- | --- |
| 🎛️ **Master Switch** | Aktifkan atau matikan seluruh fitur mod dengan cepat. |
| 🚫 **Ad Block** | Mengosongkan payload iklan yang diproses oleh aplikasi. |
| 🎞️ **Auto Quality** | Memilih 1080p atau 4K jika perangkat dan stream mendukungnya. |
| 🌐 **Language** | Ganti bahasa menu antara Indonesia dan English. |
| 🕒 **Digital Clock** | Jam digital ringan di pojok layar. |
| 🔄 **Reload App** | Muat ulang WebView agar perubahan diterapkan penuh. |
| 🧪 **Stream Diagnostics** | Lihat server, bitrate, codec, dan durasi playlist. |
| ↩️ **Reset Default** | Kembalikan pengaturan ke nilai bawaan. |

## 📦 Download

| Paket | Keterangan |
| --- | --- |
| [`iqiya-tizen-mod-v2.2-release.zip`](https://github.com/arifstia/iqiyi-tizen-mod/releases/latest) | Source project dan seluruh aset. |
| [`aqiyi-unsigned.wgt`](https://github.com/arifstia/iqiyi-tizen-mod/releases/latest) | Paket Tizen siap ditandatangani sebelum instalasi. |

Versi saat ini: **v2.2.0** · Application version: **10.1.4** · Package ID: `IqiyaCln26`

> **Persyaratan sistem:** Samsung Tizen TV dengan **Tizen 5.0 atau lebih baru**. TV dengan Tizen di bawah 5.0 tidak termasuk target dukungan release ini.

## 📺 Instalasi

### Cara cepat — Apps2Samsung

[Apps2Samsung](https://github.com/Apps2Samsung/Apps2Samsung) dapat menemukan TV, membuat sertifikat, menandatangani `.wgt`, dan memasang aplikasi tanpa membuka Tizen Studio.

1. Hubungkan TV dan komputer/ponsel ke jaringan Wi-Fi/LAN yang sama.
2. Aktifkan **Developer Mode** di TV melalui **Apps** dengan menekan `12345` pada remote. Aktifkan Developer Mode, masukkan IP komputer/ponsel pada **Host PC IP**, lalu restart TV jika diminta.
3. Unduh dan buka [Apps2Samsung](https://github.com/Apps2Samsung/Apps2Samsung/releases).
4. Pilih TV yang terdeteksi, lalu pilih instalasi **custom/local `.wgt`**.
5. Pilih `build/aqiyi-unsigned.wgt` atau asset `.wgt` dari [Release v2.2.0](https://github.com/arifstia/iqiyi-tizen-mod/releases/tag/v2.2.0).
6. Selesaikan Samsung sign-in satu kali, kemudian tekan **Install**.
7. Setelah selesai, buka aplikasi melalui **Home > Apps**.

> File `.wgt` di release berstatus **unsigned**. Apps2Samsung akan menandatanganinya untuk TV yang dipilih. Sertifikat terikat pada DUID TV.

### Cara manual — Tizen Studio

1. Aktifkan Developer Mode dan catat DUID TV.
2. Buat **Samsung Certificate** (*Author* + *Distributor*) melalui **Tizen Studio Certificate Manager**.
3. Jalankan perintah berikut dari root repository:

```bash
tizen package -t wgt -s <NAMA_PROFILE> -- build/aqiyi-unsigned.wgt
tizen install -n build/aqiyi-unsigned.wgt -t <NAMA_DEVICE_TV>
```

Tekan **HOME**, tutup aplikasi, lalu buka kembali agar Service Worker memuat aset terbaru.

## 🎮 Kontrol Remote

| Tombol | Aksi |
| --- | --- |
| `YELLOW / 405` | Buka menu iQiya Mod |
| `GREEN / 404` sekali tekan | Toggle Master Switch |
| `GREEN / 404` tahan ±700 ms | Buka menu iQiya Mod |
| `BLUE / 406` | Reload aplikasi |
| `INFO + 1`, `9 9 9`, atau `0 0 0` | Buka menu tanpa tombol warna |
| Badge `MOD` | Buka menu dengan pointer/mouse |
| `▲ / ▼` | Pindah pilihan |
| `OK`, `Enter`, `◀`, `▶` | Ubah atau jalankan pilihan |
| `Back`, `Esc`, atau `YELLOW` | Tutup menu |

## 🧪 Diagnostik Stream

Buka menu mod ketika video sedang diputar untuk melihat:

- **Server** — kode respons server, misalnya `A00000` atau `Q00501`;
- **Tersedia** — bitrate yang dikirim server;
- **Terpilih** — bitrate dan format yang dipilih player;
- **Durasi** — hasil pemeriksaan `#EXTINF` dan status preview;
- **Codec** — hasil `canPlayType`, seperti H.264, VP9, AV1, atau `NOT SUPPORTED`.

Jika 4K menampilkan `NOT SUPPORTED`, matikan **Auto Quality** atau pilih 1080p secara manual.

## 🛠️ Troubleshooting

| Masalah | Solusi |
| --- | --- |
| TV tidak terdeteksi | Pastikan jaringan sama, **Host PC IP** benar, dan firewall mengizinkan koneksi lokal. |
| Certificate/DUID error | Ulangi Samsung sign-in dan gunakan sertifikat yang mencakup DUID TV. |
| Package/signature gagal | Gunakan file `.wgt` asli dan jangan mengubah paket setelah ditandatangani. |
| Aplikasi tidak muncul | Restart TV, buka ulang menu Apps, dan pastikan TV memakai **Tizen 5.0 atau lebih baru**. |
| Versi lama masih tampil | Tutup aplikasi, tekan **HOME**, lalu jalankan kembali. |

## 🗂️ Struktur Repository

```text
.
├── build/aqiyi-unsigned.wgt   # Paket Tizen unsigned
├── project/                   # Project yang dapat di-import ke Tizen Studio
│   ├── config.xml             # Manifest aplikasi
│   ├── mod/mod.js             # Logika menu dan kontrol remote
│   ├── mod/mod.css            # Gaya antarmuka mod
│   ├── chunks/                # Bundle JavaScript aplikasi
│   ├── images/                # Aset UI
│   └── service-worker.js      # Cache aset lokal
├── CHANGELOG.md
├── README.md
└── README.en.md
```

## ✅ Verifikasi Lokal

```bash
node --check project/mod/mod.js
```

## 🤝 Kontribusi

Bug report, saran fitur, dan laporan kompatibilitas sangat diterima melalui [Issues](https://github.com/arifstia/iqiyi-tizen-mod/issues). Pull request juga dipersilakan—sertakan model TV, versi Tizen, langkah reproduksi, dan log yang relevan.

## ⭐ Dukung Proyek

Jika project ini bermanfaat, bantu dengan memberi **Star ⭐**, membagikan repository, atau melaporkan kompatibilitas TV Anda. Dukungan kecil membantu pengguna Tizen lain menemukan project ini.

## 📄 Kredit

- Mod & UI: **ar_sep**
- Target: **Samsung Tizen TV** (`required_version="5.0+"`)

## ⚖️ Lisensi

Project ini dirilis di bawah **GNU General Public License v3.0 (GPL-3.0)**. Anda bebas menggunakan, mempelajari, memodifikasi, dan mendistribusikan project ini sesuai ketentuan lisensi. Distribusi versi modifikasi wajib menyertakan source code terkait, pemberitahuan perubahan, serta lisensi yang sama.

Teks lengkap lisensi tersedia di [`LICENSE`](LICENSE).

---

<p align="center">Dibuat untuk komunitas Samsung Tizen TV · <a href="https://github.com/arifstia/iqiyi-tizen-mod/releases">Lihat semua release</a></p>
