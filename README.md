# iQiya TV Mod — Samsung Tizen TV

**Bahasa Indonesia** · [English](README.en.md) · [Changelog](CHANGELOG.md)

Mod antarmuka dan utilitas ringan untuk aplikasi **iQiya** di **Samsung Tizen TV** (`project/` siap di-import ke Tizen Studio dan `build/aqiyi-unsigned.wgt` siap di-sign).

> **Catatan Versi**
> - **Versi Mod**: `v2.2` (by: `ar_sep`)
> - **Versi Aplikasi (`config.xml`)**: `10.1.4`
> - **Application ID**: `IqiyaCln26.iQiya`
> - **Package ID**: `IqiyaCln26` (10 karakter, valid Tizen)
> - **Status Build**: Unsigned (`build/aqiyi-unsigned.wgt`, MD5: `acbc9a44a73249fe5105e2a301be7940`)

## Tentang Proyek

**iQiya TV Mod** adalah proyek komunitas open-source untuk menghadirkan pengalaman menonton iQiyi yang lebih bersih, ringan, dan nyaman di Samsung Tizen TV. Mod ini menambahkan menu kontrol yang dapat dinavigasi dengan remote, pemilih kualitas video, jam digital, pemuatan ulang aplikasi, serta diagnostik stream—semuanya berjalan dari aset lokal agar tetap responsif di perangkat TV.

Proyek ini cocok untuk pengguna, pengembang Tizen, dan pembuat mod yang ingin:

- memasang project Tizen yang siap dipelajari dan dikembangkan;
- mengontrol fitur mod langsung dari remote TV tanpa keyboard tambahan;
- memeriksa kualitas, codec, bitrate, dan durasi playlist saat troubleshooting;
- ikut berkontribusi melalui issue, pull request, dan laporan kompatibilitas.

> **Penting:** proyek ini tidak membypass akun VIP, token, DRM, atau otorisasi server. Ketersediaan konten tetap mengikuti hak akses akun dan respons server iQIYI.

### Kata Kunci

`Samsung Tizen TV` · `iQIYI` · `iQiya` · `Tizen Studio` · `Tizen WGT` · `TV remote` · `stream diagnostics` · `open source mod`

Jika proyek ini membantu, berikan ⭐ di GitHub dan bagikan halaman repository agar pengguna Tizen lain dapat menemukannya.

---

## Struktur Repositori

```text
.
├── README.md                 # Dokumentasi utama (Bahasa Indonesia)
├── README.en.md              # Documentation (English)
├── CHANGELOG.md              # Riwayat perubahan versi
├── .gitignore                # Pengecualian file sertifikat, IDE & OS
├── build/
│   └── aqiyi-unsigned.wgt    # Paket .wgt siap di-sign sebelum install ke TV
└── project/                  # Folder project Tizen (import folder ini ke Tizen Studio)
    ├── config.xml            # Manifest aplikasi Samsung Tizen TV
    ├── index.html            # Halaman utama & loader lokal (tanpa override CDN)
    ├── service-worker.js     # Cache & revisi MD5 aset lokal
    ├── mod/
    │   ├── mod.js            # Script utama mod menu, kontrol remote & diagnostik (ES5)
    │   └── mod.css           # Gaya side-drawer 440px ringan (tanpa blur berat)
    ├── chunks/               # Bundle JavaScript aplikasi
    ├── images/               # Aset gambar UI
    ├── js/                   # Runtime JS
    ├── resources/            # Ikon aplikasi (iqiyi_logo.png)
    ├── service/              # Skrip service (opsional)
    └── static/               # CSS dan library pendukung
```

---

## Fitur Menu (`iQiya Mod v2.2`)

Menu didesain sebagai **side-drawer ringkas** di sisi kanan (`440px`, sudut membulat, tanpa `backdrop-filter: blur()` agar tetap ringan di TV Tizen). Tersedia **8 opsi**:

1. **Sakelar Utama (`Master Switch`)** — Mengaktifkan atau menonaktifkan seluruh fitur mod.
2. **Blokir Iklan (`Ad Block`)** — Mengosongkan payload iklan (`sponsored_ad`, `pre_play`, `ibd-as s1`).
3. **Kualitas Otomatis (`Auto Quality`)** — Memilih kualitas otomatis `1080p` atau `4K` (jika panel mendukung `window.__chromeWidevine__`), menonaktifkan panel promosi/preview, serta menjaga rentang waktu subtitle (`p.bt`/`p.et`).
4. **Bahasa (`Language`)** — Ganti bahasa menu antara **Indonesia (`ID`)** dan **English (`EN`)**.
5. **Jam Digital (`Digital Clock`)** — Menampilkan jam digital ringan di pojok kiri atas (sinkron per menit).
6. **Muat Ulang Aplikasi (`Reload App`)** — Me-refresh WebView agar perubahan diterapkan penuh.
7. **Reset Default** — Mengembalikan seluruh pengaturan mod ke nilai bawaan.
8. **Tutup Menu (`Close Menu`)** — Menutup overlay dan kembali ke pemutar iQiya.

### Batasan Akses Server

Tidak ada fitur yang dapat menembus otorisasi sisi server secara ajaib. Status akun VIP dan token asli tetap ditentukan oleh server iQIYI; jika server hanya mengirim stream preview/trial (mis. durasi pendek ~6 menit), hal tersebut tetap mengikuti kebijakan server.

---

## Cara Membuka Menu & Kontrol Remote

### 1. Melalui Menu Pengaturan Aplikasi (Direkomendasikan)
Untuk TV Samsung yang tidak memiliki tombol warna:
1. Buka halaman **Pengaturan (Settings)** di dalam aplikasi iQiya.
2. Pilih menu **`iQiya Mod`** (tepat di bawah opsi *Display*).

### 2. Pintasan Remote Alternatif
| Tombol / Kombinasi | Fungsi |
| :--- | :--- |
| **Kuning (`YELLOW / 405`)** | Buka menu `iQiya Mod` |
| **Hijau (`GREEN / 404`)** — tekan sekali | Toggle cepat Master Switch (ON/OFF) |
| **Hijau (`GREEN / 404`)** — tahan ~700 ms | Buka menu `iQiya Mod` |
| **Biru (`BLUE / 406`)** | Muat ulang (reload) aplikasi |
| **`INFO` + `1`** atau **`9 9 9`** atau **`0 0 0`** | Buka menu `iQiya Mod` (tanpa tombol warna) |
| **Klik badge `MOD` di sudut layar** | Buka menu (jika menggunakan mouse/pointer) |

### 3. Navigasi di Dalam Menu
- **Atas / Bawah (`▲ / ▼`)**: Pindah baris menu.
- **OK / Enter / Kiri / Kanan**: Ubah pengaturan atau jalankan aksi.
- **Back / Esc / Kuning**: Tutup menu.

---

## Diagnostik Stream

Saat video sedang diputar, buka menu `iQiya Mod` untuk melihat informasi di kartu **Diagnostik Stream**:
- **Server**: Kode respons mentah dari server (mis. `A00000`, `Q00501`, dll.).
- **Tersedia**: Daftar bitrate yang dikirim server (mis. `360p/480p/720p/1080p`).
- **Terpilih**: Bitrate dan format yang sedang dipilih player.
- **Durasi**: Hasil pengecekan playlist `#EXTINF` (durasi penuh vs. preview pendek ~6 menit / `tanpa playlist`).
- **Codec**: Hasil cek `canPlayType` (`H.264 ok`, `VP9`, `AV1`, atau `NOT SUPPORTED`).

> Jika muncul `NOT SUPPORTED` pada mode 4K, matikan **Kualitas Otomatis** atau pilih **1080p** secara manual di pemutar (H.264 1080p didukung hampir semua TV Tizen).

---

## Cara Sign & Install ke Samsung Tizen TV

1. Aktifkan **Developer Mode** di TV Samsung dan catat **DUID** TV.
2. Buat **Samsung Certificate** (*Author* + *Distributor*) menggunakan DUID TV melalui **Tizen Studio Certificate Manager**.
3. Sign file `.wgt` lalu install ke TV via CLI:

```bash
tizen package -t wgt -s <NAMA_PROFILE> -- build/aqiyi-unsigned.wgt
tizen install -n build/aqiyi-unsigned.wgt -t <NAMA_DEVICE_TV>
```

> **Tips setelah install**: Tekan tombol **HOME** pada remote, lalu buka ulang aplikasi sekali lagi agar Service Worker memuat versi terbaru.

---

## Verifikasi Sintaks Lokal

```bash
node --check project/mod/mod.js
```

---

## Kredit

- Mod & UI: **ar_sep**
- Platform target: **Samsung Tizen TV** (`required_version="2.4"`)
