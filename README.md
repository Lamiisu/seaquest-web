# SeaQuest Web — web interaktif pendamping aplikasi AR

Web statis (HTML, CSS, JS biasa, tanpa build). Isinya:

- **Beranda**: 9 kartu hewan + bilah koleksi "x / 9 hewan dikenal" (tersimpan di browser).
- **Halaman hewan** (`index.html#ikan-badut`, dst.): model 3D yang bisa diputar, 5 tab sesuai buku
  (Ciri Fisik, Rumahnya, Makanan Favorit, Peran di Ekosistem, Tahukah Kamu?), dan satu soal.
  Jawaban benar memberi stempel koleksi. Tombol **Lihat di AR** muncul di HP Android bila model ada.
- **Kuis** (`#kuis`): 9 soal acak dengan nilai akhir.
- **Permainan** (`#cocokkan`): "Siapa Makan Apa?", mencocokkan hewan dengan makanannya.

Aplikasi Unity membuka halaman hewan langsung lewat alamat `WebBaseUrl/#<slug>`.

## Melengkapi isi

| Yang ditambahkan | Tempat | Catatan |
|---|---|---|
| Model 3D | `models/<id>.glb` | File GLB Hunyuan3D yang sama dengan di Unity, mis. `models/ikan_badut.glb` |
| Gambar hewan | `images/<id>.png` | Ekspor ilustrasi dari Figma. Selama belum ada, dipakai emoji |
| Teks | `data.js` | Masih ringkasan umum: samakan dengan teks buku |

`id` dan `slug` di `data.js` harus tetap sama dengan aset hewan di Unity.

## Mencoba di komputer

```powershell
python -m http.server 8770 --directory D:\Claude\SeaQuestWeb
```

Lalu buka http://localhost:8770. Jangan membuka `index.html` dengan klik dua kali: model 3D tidak bisa dimuat dari `file://`.

## Meng-online-kan (gratis)

**GitHub Pages:** buat repository publik, unggah semua isi folder ini, lalu
Settings → Pages → Branch `main` / root → Save. Alamatnya menjadi `https://<username>.github.io/<nama-repo>`.

**Netlify Drop:** buka https://app.netlify.com/drop, lalu seret folder ini ke halaman tersebut.

Salin alamatnya ke `Web Base Url` di `Assets/_Project/Resources/AppConfig.asset` (proyek Unity), lalu build ulang APK.
