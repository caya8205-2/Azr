<div align="center">
<img src="./assets/brand/azr-liquid-glass.png" width="144" alt="Logo Azr">
<h1>Azr</h1>
<p>Kustomisasi desktop untuk Windows 11.</p>

[English](README.md) · [Tiếng Việt](README.vi.md) · [Bahasa Indonesia](README.id.md)

[![Build](https://github.com/caya8205-2/Azr/actions/workflows/ci.yml/badge.svg)](https://github.com/caya8205-2/Azr/actions/workflows/ci.yml)
[![Stars](https://img.shields.io/github/stars/caya8205-2/Azr?style=flat)](https://github.com/caya8205-2/Azr/stargazers)
[![Forks](https://img.shields.io/github/forks/caya8205-2/Azr?style=flat)](https://github.com/caya8205-2/Azr/forks)
[![Unduhan](https://img.shields.io/github/downloads/caya8205-2/Azr/total?style=flat&label=downloads)](https://github.com/caya8205-2/Azr/releases)
![Windows 11](https://img.shields.io/badge/Windows-11-0078D4)
[![License](https://img.shields.io/badge/license-PolyForm%20Noncommercial-64748b)](LICENSE.md)
</div>

Azr adalah aplikasi kustomisasi desktop untuk **Windows 11** yang terinspirasi macOS. Aplikasi ini menambahkan Dock, Dynamic Island, menu bar, panel cepat, dan widget desktop, dengan pengaturan tampilan yang bisa disesuaikan dengan alur kerja Anda. Tersedia dalam bahasa Inggris, Vietnam, dan Indonesia.

> Ini adalah fork yang dikelola sendiri dari [Ericismee/Azr](https://github.com/Ericismee/Azr). Nomor versi di sini berdiri sendiri, jadi `0.3.0` di fork ini bukan upstream `0.1.10`.

**[Unduh rilis terbaru](https://github.com/caya8205-2/Azr/releases/latest)** · [Tangkapan layar](#tangkapan-layar) · [English](README.md) · [Tiếng Việt](README.vi.md)

## Fitur utama

- **Dock dan Launchpad:** Akses aplikasi yang sering dipakai, telusuri aplikasi terpasang, dan buka folder Unduhan atau Tempat Sampah. Sesuaikan tampilan ikon dan aktifkan pembesaran saat kursor di atasnya.
- **Dynamic Island:** Lihat jam dan akses kontrol musik, pengatur waktu, serta rak file. Panel bisa diperluas untuk berinteraksi lalu dikembalikan ke tampilan ringkas.
- **Menu bar dan panel cepat:** Lihat status sistem dan akses kontrol suara, tampilan, serta konektivitas. Atur letak kontrol sesuai kebiasaan Anda.
- **Widget desktop:** Tempelkan jam, kalender, status baterai, dan penggunaan sistem langsung di desktop.
- **Pencarian dan alat jendela:** Cari aplikasi, beralih antar jendela, dan tetapkan aksi untuk sudut layar.
- **Kustomisasi tampilan:** Pilih tema terang atau gelap, permukaan kaca, transparansi, warna, dan gaya ikon. Sesuaikan Dock, sudut ikon, dan logo menu dengan simbol bawaan atau gambar Anda sendiri.

## Tangkapan layar

<details>
<summary>Klik untuk melihat tangkapan layar</summary>

<p align="center">
<a href="docs/assets/settings-appearance.png"><img src="docs/assets/settings-appearance-preview.jpg" alt="Pengaturan tampilan Azr"></a>
<br><em>Gambar 1. Pengaturan tampilan Azr di desktop.</em>
</p>

<p align="center">
<a href="docs/assets/quick-controls.png"><img src="docs/assets/quick-controls-preview.jpg" alt="Panel cepat"></a>
<br><em>Gambar 2. Panel cepat Azr saat digunakan.</em>
</p>

<p align="center">
<a href="docs/assets/dynamic-island-media.png"><img src="docs/assets/dynamic-island-media-preview.jpg" alt="Kontrol media Dynamic Island"></a>
<br><em>Gambar 3. Dynamic Island di desktop.</em>
</p>

<p align="center">
<a href="docs/assets/launchpad.png"><img src="docs/assets/launchpad-preview.jpg" alt="Launchpad"></a>
<br><em>Gambar 4. Launchpad dengan aplikasi terpasang.</em>
</p>

<p align="center">
<a href="docs/assets/quick-search.png"><img src="docs/assets/quick-search-preview.jpg" alt="Pencarian Cepat"></a>
<br><em>Gambar 5. Pencarian Cepat di desktop.</em>
</p>

</details>

*Seperti apa Azr di desktop Anda? [Lihat tangkapan layar lainnya](https://github.com/Ericismee/Azr/discussions/3).*
## Penggunaan sumber daya

![Proses Azr di Task Manager](docs/assets/process-memory.png)

Pada tangkapan Task Manager ini, Azr memakai **6,6 MB** memori dan **0,1% CPU**, sementara proses pendamping pemulihan memakai **0,6 MB** dan **0% CPU**—sekitar **7,2 MB saat itu**. Ini hanya satu pengamatan, bukan benchmark atau kebutuhan tetap. Penggunaan berubah sesuai konfigurasi dan aktivitas, dan angka yang tampil tidak mencakup semua biaya memori grafis maupun sistem. Ukuran unduhan terpisah dari RAM saat berjalan.

## Unduh dan jalankan

Gunakan installer sesuai edisi Windows Anda. Tautan ini selalu menuju [rilis stabil terbaru](https://github.com/caya8205-2/Azr/releases/latest).

- **[Installer Windows 11 x64](https://github.com/caya8205-2/Azr/releases/latest/download/Azr-Setup-Windows11-x64.exe)** adalah unduhan yang disarankan untuk Windows 11.
- **[Installer Windows 10 22H2 x64](https://github.com/caya8205-2/Azr/releases/latest/download/Azr-Setup-Windows10-x64.exe)** adalah pratinjau kompatibilitas untuk build 19045. Pengujian di Windows 10 sendiri masih tertunda.
- **[ZIP portable x64](https://github.com/caya8205-2/Azr/releases/latest/download/Azr-Windows-x64-Portable.zip)** berisi kedua executable, DLL, font, dan aset brand. Ekstrak seluruh arsip sebelum membuka `azr.exe`.

Installer sudah membawa DLL Visual C++ yang dibutuhkan dan memasang untuk pengguna saat ini di `%LOCALAPPDATA%\Programs\Azr`. Semua paket ditujukan untuk sistem x64 Intel dan AMD. Executable belum ditandatangani. Gunakan [`SHA256SUMS.txt`](https://github.com/caya8205-2/Azr/releases/latest/download/SHA256SUMS.txt) untuk memverifikasi unduhan. Lihat [panduan build](docs/BUILD.md) untuk membangun dari sumber.

## Konfigurasi dan privasi

Mulai otomatis, pengambilalihan taskbar, riwayat papan klip, lirik daring, dan berbagi file lokal **nonaktif secara default**. Pengaturan disimpan di `%APPDATA%\Azr`. Proses pendamping membantu memulihkan taskbar saat pengambilalihan aktif dan Azr berhenti tak terduga.

Lirik daring memakai layanan pihak ketiga. Berbagi file lokal memakai HTTP tanpa enkripsi, jadi hanya aktifkan di jaringan yang tepercaya. Untuk uji coba pertama, Windows Sandbox bisa dipakai. Untuk menghapus versi Setup, buka Windows Settings → Apps → Installed apps → Azr. Untuk versi portable, matikan mulai otomatis, keluar dari aplikasi, lalu hapus folder hasil ekstrak. Hapus profil secara terpisah jika ingin menghapus pengaturan juga.

## Umpan balik dan kontribusi

Repositori ini adalah fork yang dikelola sendiri dari [Ericismee/Azr](https://github.com/Ericismee/Azr). Fork ini merilis versinya sendiri dan tidak mengirim pull request ke upstream, jadi perubahan di sini tidak ditinjau oleh penulis asli.

Issues dan Discussions dinonaktifkan di fork ini. Untuk pertanyaan, ide, dan laporan bug, gunakan [Discussions](https://github.com/Ericismee/Azr/discussions) dan [Issues](https://github.com/Ericismee/Azr/issues) upstream, dengan catatan bahwa pengelola di sana memantau kode upstream, bukan fork ini.

[![Riwayat bintang](https://api.star-history.com/svg?repos=caya8205-2/Azr&type=Date)](https://www.star-history.com/#caya8205-2/Azr&Date)

## Lisensi

[PolyForm Noncommercial 1.0.0](LICENSE.md) · [Komponen pihak ketiga](legal/THIRD-PARTY-LICENSES.md)

Azr adalah proyek Windows independen, tidak berafiliasi dengan Apple atau Microsoft. Efek kacanya diimplementasikan khusus untuk Windows.

<p align="center">
  <a href="https://ericismee.github.io/Azr/"><img src="docs/assets/buy-me-a-coffee.svg" width="280" alt="Buy me a coffee — Support Azr"></a>
</p>
