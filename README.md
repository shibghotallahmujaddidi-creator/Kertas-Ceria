# Kertas Ceria

Aplikasi permainan belajar berbahasa Indonesia untuk anak usia 3 sampai 5 tahun. Berjalan di Android tanpa internet, dan bisa dicoba di browser.

![Pratinjau 10 layar aplikasi](pratinjau.png)

**[Coba di browser](https://shibghotallahmujaddidi-creator.github.io/Kertas-Ceria/)** · **[Unduh APK](https://github.com/shibghotallahmujaddidi-creator/Kertas-Ceria/raw/main/unduh/KertasCeria.apk)**

## Isi

14 permainan, 269 level:

| Kelompok | Permainan |
|---|---|
| Pensil | Labirin, Ikuti Jejak, Menggambar |
| Angka | Tulis Angka 0–30, Titik ke Titik, Berhitung |
| Huruf | Huruf Besar, Huruf Kecil |
| Tangan | Gunting, Tempel |
| Warna | Mewarnai, Warna Angka |
| Teliti | Cari yang Sama, Bentuk & Warna |

- Perintah dibacakan dengan suara anak (sintetis), tertanam di aplikasi.
- Jawaban salah tidak dihukum, dan tangan penunjuk muncul saat anak diam.
- Profil tiap anak, "Main hari ini" sesuai umur, buku stiker.
- Halaman orang tua: grafik kemajuan, batas waktu main, kata sandi.
- Tanpa iklan, tanpa izin aplikasi, tanpa pengiriman data. Kemajuan tersimpan di perangkat.

## Memasang di Android

Butuh Android 7 ke atas. Unduh [`KertasCeria.apk`](unduh/KertasCeria.apk), buka, lalu izinkan pemasangan dari sumber tersebut.

### Supaya anak tidak bisa keluar sembarangan

Aplikasi memakai penyematan layar Android dan kata sandi orang tua. Agar sematan tidak bisa dilepas dengan menahan tombol, buka Setelan Android, cari "Sematkan aplikasi" atau "Penyematan layar", lalu aktifkan "Minta PIN sebelum melepas sematan". Menyalakan ulang HP tetap melepas kuncian. Di browser, layar tidak bisa dikunci.

## Untuk pengembang

HTML, SVG, dan JavaScript murni tanpa framework, dibungkus WebView Android.

| Folder | Isi |
|---|---|
| `src/` | `art.js` gambar dan goresan huruf, `core.js` suara, panggung, dan layar, `games.js` permainan, `style.css` |
| `alat/` | `build.py` merakit `index.html`; `daftar.js` dan `buat.py` membuat `suara.js` |
| `android/` | Manifest, kode pembungkus (smali), dan skrip perakit APK |

Setelah mengubah `src/`, jalankan `python3 alat/build.py`. Kalau ada kalimat baru, jalankan `node alat/daftar.js`, lalu `python3 alat/buat.py`.

## Lisensi

Lihat [LISENSI-PIHAK-KETIGA.md](LISENSI-PIHAK-KETIGA.md). Rekaman suara hanya untuk penggunaan nonkomersial.
