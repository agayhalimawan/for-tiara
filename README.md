# For Tiara

Surat digital kecil dari Vans. HTML, CSS, dan JavaScript biasa: tanpa build, tanpa dependency.

## Mengubah isi

Semua teks ada di objek `CONFIG` di bagian paling atas `app.js`.

| Mau ubah | Kunci di `CONFIG` |
| --- | --- |
| Isi surat (satu baris = satu paragraf) | `LETTER_PARAGRAPHS`, `LETTER_GREETING`, `LETTER_CLOSING` |
| Catatan Reze di bawah gambar pembuka | `REZE_NOTE` |
| Catatan di bawah foto dan di tampilan foto besar | `PHOTO_CONFESSION` |
| Dua baris penutup | `CLOSING_VOW` |
| Tanggal | `LETTER_DATE`, `POSTCARD_BACK.date` |
| Tulisan di balik kartu pos | `POSTCARD_BACK.note` (di bawah ±110 huruf) |
| Catatan stiker | `STICKER_NOTES` |
| Foto asli dan caption | `MEMORIES` |
| Ilustrasi bonus di kamera | `POLAROIDS` |
| Kupon | `COUPONS` |
| Pilihan pesan balasan | `REPLY.presets` |
| Lagu, bisikan pemutar, lirik cadangan | `MUSIC`, `MUSIC_WHISPERS`, `LYRICS` |
| Mode ulang tahun, layar sandi | `IS_BIRTHDAY`, `PASSCODE` |
| Bisikan kelopak, pesan Pochita | `PETAL_WHISPERS`, `EASTER_EGG_NOTES` |

## Lagu

"Lagu Asli" memutar video lirik resmi wave to earth dari YouTube (`MUSIC.YOUTUBE_ID`). Rekamannya tidak ikut disimpan di repo ini, karena repo publik berarti membagikannya ke semua orang. Kalau videonya gagal dimuat, kotak musik mengambil alih.

Punya audio yang memang boleh kamu sebarkan? Simpan di `assets/`, isi `MUSIC.FILE`, dan hapus baris `assets/song.*` dari `.gitignore`.

YouTube tidak bisa diputar kalau `index.html` dibuka langsung sebagai file. Pakai server lokal di bawah.

## Lirik tersinkron

Buka `assets/lyrics.lrc`, lalu isi satu baris per kalimat:

```
[00:12.50] Hangul | Romanisasi | Terjemahan Indonesia
```

Romanisasi dan terjemahan boleh kosong. LRC biasa dan isi file SRT juga terbaca. Kalau semua barisnya telat atau kecepetan, ubah `[offset:0]` (milidetik, positif = lebih cepat). Selama belum diisi, yang tampil adalah `MUSIC_WHISPERS`.

## Menambah foto

1. Kecilkan foto (lebar sekitar 1100 px, WebP) dan **hapus data EXIF/GPS-nya**, lalu simpan di `assets/photos/`.
2. Tambah satu baris di `CONFIG.MEMORIES`:

```js
{ src: "nama-file.webp", caption: "...", date: "Desember 2026", tag: "", cropFocus: "50% 40%" },
```

Foto otomatis masuk ke "Potongan Kita", tampilan besar, dan kamera. Foto potret dapat bingkai tinggi sendiri. Foto depan kartu pos diatur di `POSTCARD_PHOTO`.

## Layar sandi

`PASSCODE.ENABLED: true` menampilkan pertanyaan sebelum amplop. Ini hanya menahan orang yang iseng: repo dan semua fotonya tetap publik, dan jawabannya bisa dibaca di `app.js`. Jangan pakai sandi sungguhan.

## Pratinjau WhatsApp

`og:image` di `index.html` harus URL lengkap. Ganti kalau alamat situsnya berubah. Gambarnya hanya ilustrasi, tanpa foto asli.

## Mode ulang tahun

Ganti `IS_BIRTHDAY: false` menjadi `IS_BIRTHDAY: true`, lalu commit dan push. Halaman live ikut berubah dalam 1–2 menit.

## Melihat di komputer

Jalankan `python -m http.server` lalu buka `http://localhost:8000`.

Kupon yang sudah distempel tersimpan di browser masing-masing (kunci `tiara_coupons_v2`). Kalau isi kupon diganti total, naikkan angkanya di `app.js` supaya stempel lama tidak ikut. Untuk mengulang, hapus data situs di browser itu.
