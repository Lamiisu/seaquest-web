# SeaQuest Web

Web interaktif pendamping buku dan aplikasi AR *Mengenal Kehidupan di Terumbu Karang*. Web ini dibuat untuk tugas mata kuliah Pemrograman Perangkat Bergerak Multimedia di Telkom University. Sasarannya siswa sekolah dasar.

Alamat: https://lamiisu.github.io/seaquest-web

## Isi

Web ini membahas sembilan hewan terumbu karang yang ada di buku: ikan badut, ikan kakatua, ikan kupu-kupu, penyu hijau, bintang laut, gurita, kuda laut, anemon laut, dan kerang raksasa. Setiap hewan punya halaman sendiri. Informasinya dibagi ke lima bagian seperti di buku (ciri fisik, rumah, makanan favorit, peran di ekosistem, dan fakta menarik), lalu ditutup satu soal. Jawaban yang benar menambah koleksi stempel di beranda.

Selain halaman hewan, ada kuis sembilan soal dan permainan mencocokkan hewan dengan makanannya. Kalau model 3D sudah tersedia di folder `models/`, halaman hewan menampilkannya dan bisa dibuka dalam mode AR di ponsel Android.

Aplikasi AR SeaQuest membuka halaman hewan langsung setelah halaman bukunya dipindai, misalnya `#ikan-badut` atau `#penyu-hijau`.

## Struktur

| File | Isi |
|---|---|
| `index.html` | Kerangka halaman |
| `style.css` | Tampilan |
| `app.js` | Navigasi, kuis, dan permainan |
| `data.js` | Teks dan soal untuk tiap hewan |
| `models/` | Model 3D (`<id>.glb`) |
| `images/` | Gambar hewan (`<id>.png`) |

Web ini tidak memakai framework atau proses build. Model 3D ditampilkan dengan [model-viewer](https://modelviewer.dev), dan fontnya Chewy serta Nunito dari Google Fonts.

## Menjalankan di komputer

```
python -m http.server 8770
```

Jalankan dari folder ini, lalu buka http://localhost:8770. Model 3D tidak bisa dimuat kalau `index.html` dibuka langsung dari file.
