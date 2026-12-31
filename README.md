# Kertas Ceria

Aplikasi permainan belajar berbahasa Indonesia untuk anak usia 2 sampai 5 tahun. Berjalan di Android tanpa internet, dan bisa dicoba di browser.

![Pratinjau 10 layar aplikasi](pratinjau.png)

**[Coba di browser](https://shibghotallahmujaddidi-creator.github.io/Kertas-Ceria/)** · **[Unduh APK](https://github.com/shibghotallahmujaddidi-creator/Kertas-Ceria/raw/main/unduh/KertasCeria.apk)**

## Isi

23 permainan, 490 level, disusun per jenjang umur. Tab di halaman depan hanya menampilkan level untuk umur yang dipilih.

| Umur | Level | Isi utama |
|---|---|---|
| 2 tahun | 45 | Oles warna, stiker bebas, melipat, gunting pendek, jalan lebar |
| 3 tahun | 118 | Garis lengkung, labirin mudah, hindari rintangan, angka awal, bentuk |
| 4 tahun | 159 | Huruf besar, angka lebih besar, papan angka, titik ke titik, mewarnai |
| 5 tahun | 168 | Huruf kecil, menyusun kata, tambah kurang, labirin sulit |

| Kelompok | Permainan |
|---|---|
| Pensil | Ikuti Garis, Jangan Sentuh, Labirin, Ikuti Jejak, Menggambar |
| Angka | Tulis Angka, Titik ke Titik, Berhitung, Papan Angka, Tambah Kurang |
| Huruf | Huruf Besar, Huruf Kecil, Susun Kata |
| Tangan | Gunting, Tempel, Melipat, Stiker Bebas |
| Warna | Oles Warna, Mewarnai, Warna Angka |
| Teliti | Cari yang Sama, Bentuk & Warna, Kelompokkan |

- Perintah dibacakan dengan suara "Kak Ceria" (sintetis, ElevenLabs), tertanam di aplikasi.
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
| `src/` | `art.js` gambar dan goresan huruf, `core.js` suara, panggung, dan layar, `games.js` dan `games2.js` permainan serta pembagian jenjang, `style.css` |
| `alat/` | `build.py` merakit `index.html`; `daftar.js` mendaftar semua potongan kalimat untuk `suara.js` |
| `android/` | Manifest, kode pembungkus (smali), dan skrip perakit APK |

Setelah mengubah `src/`, jalankan `python3 alat/build.py`. `suara.js` berisi `window.SUARA = {kalimat: mp3 base64}`. Kalau ada kalimat baru, jalankan `node alat/daftar.js` untuk melihat daftarnya, lalu tambahkan rekamannya ke berkas itu.

## Pembuat

Karya Shibghotallah Mujaddidi.

## Lisensi

Lihat [LISENSI-PIHAK-KETIGA.md](LISENSI-PIHAK-KETIGA.md).
