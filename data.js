// Data 9 hewan terumbu karang. id & slug harus sama dengan Unity:
//   id   = AnimalInfo.id          (nama file model: models/<id>.glb, gambar: images/<id>.png)
//   slug = AnimalInfo.webPath tanpa "#" (alamat halaman: index.html#<slug>)
// Teks di bawah masih ringkasan umum: samakan dengan teks buku di Figma.
window.SEAQUEST_ANIMALS = [
  {
    id: "ikan_badut", slug: "ikan-badut", page: 2,
    name: "Ikan Badut", latin: "Amphiprion ocellaris", emoji: "🐠", color: "#FF7A1A",
    info: {
      ciri: "Tubuhnya oranye cerah dengan tiga garis putih bertepi hitam. Panjangnya hanya sekitar 8–11 cm, kira-kira sebesar jari tangan orang dewasa.",
      rumah: "Tinggal di antara tentakel anemon laut di terumbu karang yang hangat, termasuk di perairan Indonesia.",
      makanan: "Plankton kecil, alga, dan sisa makanan anemon.",
      peran: "Menjaga anemon tetap bersih dan mengusir ikan yang suka memakan anemon. Anemon pun melindunginya. Mereka saling menolong!",
      tahukah: "Lendir di tubuh ikan badut membuatnya tidak tersengat anemon. Semua ikan badut lahir jantan, dan yang paling besar di kelompoknya bisa berubah menjadi betina."
    },
    quiz: { q: "Di mana ikan badut tinggal?", options: ["Di dalam cangkang kerang", "Di antara tentakel anemon laut", "Di pasir pantai"], answer: 1 }
  },
  {
    id: "ikan_kakatua", slug: "ikan-kakatua", page: 3,
    name: "Ikan Kakatua", latin: "Famili Scaridae", emoji: "🐟", color: "#2EC4B6",
    info: {
      ciri: "Warnanya cerah: biru, hijau, dan merah muda. Giginya menyatu membentuk paruh seperti burung kakatua.",
      rumah: "Berenang di terumbu karang dangkal di laut tropis.",
      makanan: "Alga yang tumbuh menempel di permukaan karang.",
      peran: "Dengan memakan alga, ikan kakatua menjaga karang agar tidak tertutup alga sehingga karang bisa tumbuh.",
      tahukah: "Saat mengerik alga, ikan kakatua ikut menggigit karang. Sisa karang yang dikeluarkannya menjadi pasir putih yang halus. Beberapa jenis tidur di dalam selimut lendir buatannya sendiri!"
    },
    quiz: { q: "Gigi ikan kakatua berbentuk seperti apa?", options: ["Paruh burung", "Gergaji", "Jarum"], answer: 0 }
  },
  {
    id: "ikan_kupu_kupu", slug: "ikan-kupu-kupu", page: 4,
    name: "Ikan Kupu-Kupu", latin: "Famili Chaetodontidae", emoji: "🐠", color: "#FFD23F",
    info: {
      ciri: "Tubuhnya pipih dan bundar, sering berwarna kuning dengan garis hitam. Moncongnya kecil dan runcing.",
      rumah: "Terumbu karang dangkal yang airnya jernih. Banyak yang hidup berpasangan.",
      makanan: "Polip karang, cacing kecil, dan hewan-hewan mungil di sela karang.",
      peran: "Menjadi tanda kesehatan terumbu. Kalau banyak ikan kupu-kupu, biasanya karangnya sehat.",
      tahukah: "Banyak ikan kupu-kupu punya bintik mirip mata di dekat ekor. Pemangsa jadi bingung mana kepala dan mana ekornya."
    },
    quiz: { q: "Apa gunanya bintik mirip mata di dekat ekor ikan kupu-kupu?", options: ["Untuk melihat ke belakang", "Mengecoh pemangsa", "Menarik makanan"], answer: 1 }
  },
  {
    id: "penyu_hijau", slug: "penyu-hijau", page: 5,
    name: "Penyu Hijau", latin: "Chelonia mydas", emoji: "🐢", color: "#6A994E",
    info: {
      ciri: "Cangkangnya keras dan bisa lebih dari 1 meter. Kakinya berbentuk sirip seperti dayung untuk berenang.",
      rumah: "Lautan tropis, padang lamun, dan terumbu karang. Penyu betina bertelur di pantai berpasir, misalnya di Kepulauan Derawan.",
      makanan: "Penyu hijau dewasa memakan lamun dan alga.",
      peran: "Seperti memotong rumput, penyu menjaga padang lamun tetap pendek dan sehat. Padang lamun menjadi tempat tinggal banyak hewan kecil.",
      tahukah: "Namanya berasal dari lemak di bawah cangkangnya yang berwarna kehijauan. Penyu hijau terancam punah, jadi jangan membeli telur atau hiasan dari penyu."
    },
    quiz: { q: "Dari mana nama \"penyu hijau\" berasal?", options: ["Warna cangkangnya", "Warna lemak di bawah cangkangnya", "Warna matanya"], answer: 1 }
  },
  {
    id: "bintang_laut", slug: "bintang-laut", page: 6,
    name: "Bintang Laut", latin: "Kelas Asteroidea", emoji: "⭐", color: "#F4743B",
    info: {
      ciri: "Umumnya punya lima lengan. Di bawah lengannya ada ratusan kaki tabung kecil untuk berjalan. Ada mata sederhana di ujung tiap lengan.",
      rumah: "Dasar laut, terumbu karang, dan bebatuan.",
      makanan: "Kerang, siput, dan hewan kecil lain. Ada satu jenis, bintang laut mahkota duri, yang memakan karang.",
      peran: "Sebagai pemangsa, bintang laut menjaga jumlah kerang dan siput tetap seimbang.",
      tahukah: "Bintang laut bisa menumbuhkan kembali lengannya yang putus. Saat makan, ia bisa mengeluarkan perutnya dari tubuh!"
    },
    quiz: { q: "Apa yang terjadi jika lengan bintang laut putus?", options: ["Bintang laut mati", "Lengannya bisa tumbuh lagi", "Berubah menjadi ikan"], answer: 1 }
  },
  {
    id: "gurita", slug: "gurita", page: 7,
    name: "Gurita", latin: "Ordo Octopoda", emoji: "🐙", color: "#D9534F",
    info: {
      ciri: "Punya delapan lengan dengan alat pengisap. Tubuhnya lunak tanpa tulang, jadi bisa masuk ke celah sempit. Kulitnya bisa berubah warna.",
      rumah: "Celah-celah karang dan bebatuan di dasar laut.",
      makanan: "Kepiting, udang, kerang, dan ikan kecil.",
      peran: "Menjadi pemangsa sekaligus makanan bagi hewan yang lebih besar, sehingga rantai makanan tetap seimbang.",
      tahukah: "Gurita punya tiga jantung dan darahnya berwarna biru. Jika terancam, ia menyemprotkan tinta. Gurita mimik dari perairan Indonesia bisa meniru bentuk hewan lain!"
    },
    quiz: { q: "Berapa jumlah jantung gurita?", options: ["Satu", "Dua", "Tiga"], answer: 2 }
  },
  {
    id: "kuda_laut", slug: "kuda-laut", page: 8,
    name: "Kuda Laut", latin: "Genus Hippocampus", emoji: "🌊", color: "#F2A541",
    info: {
      ciri: "Kepalanya mirip kepala kuda. Ia berenang tegak, dan ekornya bisa menggenggam seperti tangan.",
      rumah: "Padang lamun, terumbu karang, dan hutan bakau. Ekornya dikaitkan ke lamun atau karang agar tidak hanyut.",
      makanan: "Udang kecil dan plankton yang diisap dengan moncongnya. Kuda laut tidak punya gigi.",
      peran: "Memakan hewan-hewan kecil sehingga jumlahnya tidak berlebihan.",
      tahukah: "Pada kuda laut, yang mengandung dan melahirkan bayi adalah kuda laut jantan! Kuda laut juga perenang yang sangat lambat."
    },
    quiz: { q: "Siapa yang mengandung bayi kuda laut?", options: ["Kuda laut betina", "Kuda laut jantan", "Anemon laut"], answer: 1 }
  },
  {
    id: "anemon_laut", slug: "anemon-laut", page: 9,
    name: "Anemon Laut", latin: "Ordo Actiniaria", emoji: "🪸", color: "#C77DFF",
    info: {
      ciri: "Terlihat seperti bunga, tetapi anemon adalah hewan! Tubuhnya berbentuk tabung dengan banyak tentakel bersengat.",
      rumah: "Menempel di batu atau karang. Anemon bisa bergeser pelan-pelan.",
      makanan: "Ikan kecil, udang, dan plankton yang tersengat tentakelnya. Alga kecil di tubuhnya juga memberinya makanan.",
      peran: "Menjadi rumah yang aman bagi ikan badut dan hewan kecil lain.",
      tahukah: "Anemon laut masih bersaudara dengan ubur-ubur dan karang."
    },
    quiz: { q: "Anemon laut termasuk apa?", options: ["Tumbuhan", "Hewan", "Batu"], answer: 1 }
  },
  {
    id: "kerang_raksasa", slug: "kerang-raksasa", page: 10,
    name: "Kerang Raksasa", latin: "Tridacna gigas", emoji: "🦪", color: "#4D96FF",
    info: {
      ciri: "Kerang terbesar di dunia. Panjangnya bisa lebih dari 1 meter dan beratnya lebih dari 200 kg. Bagian lunaknya berwarna-warni.",
      rumah: "Terumbu karang dangkal di Samudra Hindia dan Pasifik, termasuk Indonesia.",
      makanan: "Mendapat makanan dari alga kecil yang hidup di tubuhnya, dan menyaring plankton dari air.",
      peran: "Menyaring dan membersihkan air laut, serta menjadi tempat berlindung hewan kecil.",
      tahukah: "Kerang raksasa bisa hidup lebih dari 100 tahun! Di Indonesia, kerang raksasa adalah hewan yang dilindungi."
    },
    quiz: { q: "Bagaimana kerang raksasa mendapat makanan?", options: ["Berburu ikan", "Dari alga di tubuhnya dan menyaring plankton", "Memakan pasir"], answer: 1 }
  }
];

// Permainan "Siapa Makan Apa?": pasangan hewan → makanan.
window.SEAQUEST_FOOD = [
  { id: "penyu_hijau", food: "Lamun dan alga" },
  { id: "gurita", food: "Kepiting dan udang" },
  { id: "ikan_kakatua", food: "Alga di karang" },
  { id: "kuda_laut", food: "Udang kecil dan plankton" },
  { id: "bintang_laut", food: "Kerang dan siput" }
];
