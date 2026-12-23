# For Tiara

Surat digital kecil dari Vans. HTML, CSS, dan JavaScript biasa: tanpa build, tanpa dependency.

## Mengubah isi

Semua teks ada di objek `CONFIG` di bagian paling atas `app.js`.

| Mau ubah | Kunci di `CONFIG` |
| --- | --- |
| Isi surat | `LETTER_PARAGRAPHS`, `LETTER_GREETING`, `LETTER_CLOSING` |
| Tanggal | `LETTER_DATE`, `POSTCARD_BACK.date` |
| Tulisan di balik kartu pos | `POSTCARD_BACK.note` (di bawah ±110 huruf) |
| Catatan stiker | `STICKER_NOTES` |
| Foto polaroid dan caption | `POLAROIDS` |
| Kupon | `COUPONS` |
| Pesan balasan yang disalin | `REPLY_MESSAGE` |
| Bisikan kelopak, pesan Pochita | `PETAL_WHISPERS`, `EASTER_EGG_NOTES` |

## Mode ulang tahun

Ganti `IS_BIRTHDAY: false` menjadi `IS_BIRTHDAY: true`, lalu commit dan push. Halaman live ikut berubah dalam 1–2 menit.

## Melihat di komputer

Buka `index.html` langsung di browser, atau jalankan `python -m http.server` lalu buka `http://localhost:8000`.

Kupon yang sudah distempel tersimpan di browser masing-masing. Untuk mengulang, hapus data situs di browser itu.
