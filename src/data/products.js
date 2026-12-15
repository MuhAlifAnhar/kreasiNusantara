export const PRODUCTS = [
  // ================= KULINER (6 produk, 3 featured) =================
  {
    id: 'prod-01',
    name: 'Bumbu Coto Makassar Autentik Daeng',
    price: 45000,
    category: 'Kuliner',
    description:
      'Bumbu pasta Coto Makassar siap masak (250g) dari kacang tanah sangrai pilihan dan 18 rempah Sulawesi Selatan. Cukup untuk 6-8 porsi keluarga.',
    story:
      'Diracik menggunakan lesung batu tradisional sebelum dikemas vakum, menjaga aroma ketumbar, jintan, dan lengkuas tetap kuat seperti sajian di warung legendaris Somba Opu.',
    image:
      'https://down-id.img.susercontent.com/file/021ba74771cb88476b7bbea6a70762fd',
    gallery: [
      'https://down-id.img.susercontent.com/file/021ba74771cb88476b7bbea6a70762fd',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-1',
    creatorName: 'Dapur Daeng Rempah',
    location: 'Ujung Pandang, Makassar',
    coordinates: [-5.1408, 119.4068],
    whatsapp: '6281241001101',
    isFeatured: true,
    isPopular: true,
    isEditorPick: true,
    createdAt: '2026-11-28',
  },
  {
    id: 'prod-02',
    name: 'Kopi Arabika Toraja Sesean (250g)',
    price: 95000,
    category: 'Kuliner',
    description:
      'Biji kopi Arabika single-origin dari lereng Gunung Sesean, Tana Toraja (1.500 mdpl). Profil rasa: dark chocolate, rempah manis, dan floral.',
    story:
      'Dipanen oleh petani lokal Toraja dengan metode petik merah, lalu dijemur di atas para-para bambu selama 14 hari untuk menghasilkan kejernihan rasa yang khas.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHs4hwUlpxOHuMQhGKd4nR6gPB64kWbq8WqWLM6htLyg&s=10',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHs4hwUlpxOHuMQhGKd4nR6gPB64kWbq8WqWLM6htLyg&s=10',
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-2',
    creatorName: 'Kopi Puncak Rantepao',
    location: 'Tana Toraja',
    coordinates: [-2.9712, 119.8975],
    whatsapp: '6281342002202',
    isFeatured: true,
    isPopular: true,
    isEditorPick: false,
    createdAt: '2026-12-05',
  },
  {
    id: 'prod-03',
    name: 'Kue Baruasa Kelapa Sangrai (Isi 20)', //ya
    price: 38000,
    category: 'Kuliner',
    description:
      'Kue kering tradisional Bugis-Makassar berbahan tepung beras, kelapa parut sangrai, dan gula aren asli Sinjai. Renyah di luar, lembut di dalam.',
    story:
      'Baruasa selalu hadir dalam setiap perayaan adat Bugis-Makassar sebagai simbol keharmonisan keluarga. Dipanggang perlahan tanpa bahan pengawet.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVvIrng3ap7YX0BTYqN94nKXfa57_rI6icoyu7H3pq0A&s=10',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVvIrng3ap7YX0BTYqN94nKXfa57_rI6icoyu7H3pq0A&s=10',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-3',
    creatorName: 'Kue Tradisional Baji Pamai',
    location: 'Mariso, Makassar',
    coordinates: [-5.1572, 119.4095],
    whatsapp: '6285243003303',
    isFeatured: true,
    isPopular: false,
    isEditorPick: true,
    createdAt: '2026-11-20',
  },
  {
    id: 'prod-04',
    name: 'Bumbu Pallubasa Kelapa Sangrai',
    price: 42000,
    category: 'Kuliner',
    description:
      'Paket lengkap bumbu Pallubasa Makassar beserta serundeng kelapa sangrai (kaluku) yang gurih dan aromatik.',
    story:
      'Keunikan Pallubasa terletak pada taburan kelapa sangrai halus yang memberi tekstur kaya dan aroma khas pesisir Makassar.',
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-1',
    creatorName: 'Dapur Daeng Rempah',
    location: 'Ujung Pandang, Makassar',
    coordinates: [-5.1408, 119.4068],
    whatsapp: '6281241001101',
    isFeatured: false,
    isPopular: true,
    isEditorPick: false,
    createdAt: '2026-11-12',
  },
  {
    id: 'prod-05',
    name: 'Jalangkote Frozen & Sambal Cair (Isi 10)',
    price: 55000,
    category: 'Kuliner',
    description:
      'Pastel khas Makassar dengan kulit renyah tipis, isian bihun, kentang, wortel, dan telur, lengkap dengan sambal cuka manis pedas.',
    story:
      'Jalangkote adalah camilan sore wajib warga Makassar sejak era pelabuhan niaga. Dikemas beku agar mudah digoreng hangat kapan saja.',
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-3',
    creatorName: 'Kue Tradisional Baji Pamai',
    location: 'Mariso, Makassar',
    coordinates: [-5.1572, 119.4095],
    whatsapp: '6285243003303',
    isFeatured: false,
    isPopular: false,
    isEditorPick: false,
    createdAt: '2026-12-01',
  },
  {
    id: 'prod-06',
    name: 'Drip Bag Kopi Toraja Rantepao (Box 10)',
    price: 85000,
    category: 'Kuliner',
    description:
      'Kemasan praktis seduh langsung kopi Arabika Toraja tanpa perlu alat seduh khusus. Cocok untuk perjalanan maupun kantor.',
    story:
      'Dirancang untuk penikmat kopi aktif yang tetap menginginkan cita rasa otentik dataran tinggi Toraja dalam hitungan menit.',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-2',
    creatorName: 'Kopi Puncak Rantepao',
    location: 'Tana Toraja',
    coordinates: [-2.9712, 119.8975],
    whatsapp: '6281342002202',
    isFeatured: false,
    isPopular: false,
    isEditorPick: true,
    createdAt: '2026-12-08',
  },

  // ================= FESYEN (6 produk, 3 featured) =================
  {
    id: 'prod-07',
    name: 'Sarung Sutra Sengkang Motif Balo Tettong',
    price: 450000,
    category: 'Fesyen',
    description:
      'Sarung tenun sutra asli Sengkang dengan motif garis vertikal Balo Tettong berwarna hijau hutan dan emas. Ditenun menggunakan ATBM.',
    story:
      'Motif Balo Tettong melambangkan keteguhan prinsip dan kejujuran. Setiap lembar membutuhkan waktu tenun hingga 14 hari oleh pengrajin di Wajo.',
    image:
      'https://www.karyakreatifindonesia.co.id/en/download/cHJvZHVjdDpwcm9kdWN0cy9pbWFnZXMvem9uMDY2NjItR3dHUnZGWi0yMDIyMDUyOC5qcGc=',
    gallery: [
      'https://www.karyakreatifindonesia.co.id/en/download/cHJvZHVjdDpwcm9kdWN0cy9pbWFnZXMvem9uMDY2NjItR3dHUnZGWi0yMDIyMDUyOC5qcGc=',
      'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-4',
    creatorName: 'Tenun Sutra Lagosi',
    location: 'Wajo (Sengkang)',
    coordinates: [-4.1264, 120.0315],
    whatsapp: '6281144004404',
    isFeatured: true,
    isPopular: true,
    isEditorPick: true,
    createdAt: '2026-11-25',
  },
  {
    id: 'prod-08',
    name: 'Kemeja Linen Motif Aksara Lontara',
    price: 275000,
    category: 'Fesyen',
    description:
      'Kemeja potongan modern berbahan katun linen adem dengan bordir halus aksara Lontara di bagian kerah dan saku.',
    story:
      'Mengangkat filosofi "Sipakatau, Sipakainge, Sipakalebbi" yang ditulis dalam aksara Lontara sebagai pengingat nilai saling memanusiakan.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTR2MUkeyj58KJitx2d8sW61bP7VI8VJVVJZZ5DZkyF6C0u788OMdPKus&s=10',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTR2MUkeyj58KJitx2d8sW61bP7VI8VJVVJZZ5DZkyF6C0u788OMdPKus&s=10',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-5',
    creatorName: 'Lontara Studio Apparel',
    location: 'Panakkukang, Makassar',
    coordinates: [-5.1502, 119.4426],
    whatsapp: '6282195005505',
    isFeatured: true,
    isPopular: true,
    isEditorPick: false,
    createdAt: '2026-12-06',
  },
  {
    id: 'prod-09',
    name: 'Selendang Tenun Bugis Pewarna Alam',
    price: 220000,
    category: 'Fesyen',
    description:
      'Selendang tenun tangan dengan pewarna alami dari kulit kayu mahoni dan daun indigo, lembut di kulit dan berkarakter.',
    story:
      'Proses pewarnaan alami memakan waktu 5 hari pencelupan untuk menghasilkan warna terracotta dan hijau hutan yang tidak mudah pudar.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTR2MUkeyj58KJitx2d8sW61bP7VI8VJVVJZZ5DZkyF6C0u788OMdPKus&s=10',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTR2MUkeyj58KJitx2d8sW61bP7VI8VJVVJZZ5DZkyF6C0u788OMdPKus&s=10',
    ],
    creatorId: 'creator-6',
    creatorName: 'Wastra Anging Mammiri',
    location: 'Ujung Pandang, Makassar',
    coordinates: [-5.1445, 119.4052],
    whatsapp: '6281356006606',
    isFeatured: true,
    isPopular: false,
    isEditorPick: true,
    createdAt: '2026-11-18',
  },
  {
    id: 'prod-10',
    name: 'Outerwear Tenun Kontemporer Pinisi',
    price: 385000,
    category: 'Fesyen',
    description:
      'Luaran kasual-formal dengan aksen kain tenun Sengkang pada bagian lengan dan kerah, cocok untuk acara kreatif maupun kerja.',
    story:
      'Dirancang agar kain tradisional dapat masuk ke ruang kerja modern tanpa kehilangan keanggunan teksturnya.',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-5',
    creatorName: 'Lontara Studio Apparel',
    location: 'Panakkukang, Makassar',
    coordinates: [-5.1502, 119.4426],
    whatsapp: '6282195005505',
    isFeatured: false,
    isPopular: false,
    isEditorPick: false,
    createdAt: '2026-12-03',
  },
  {
    id: 'prod-11',
    name: 'Tas Tote Kulit & Tenun Bugis',
    price: 320000,
    category: 'Fesyen',
    description:
      'Tas jinjing harian berkapasitas laptop 14 inci, memadukan kulit sapi samak nabati dengan panel kain tenun Bugis.',
    story:
      'Setiap potongan kain tenun dipilih secara kurasi sehingga tidak ada dua tas yang memiliki pola persis sama.',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-6',
    creatorName: 'Wastra Anging Mammiri',
    location: 'Ujung Pandang, Makassar',
    coordinates: [-5.1445, 119.4052],
    whatsapp: '6281356006606',
    isFeatured: false,
    isPopular: true,
    isEditorPick: false,
    createdAt: '2026-11-29',
  },
  {
    id: 'prod-12',
    name: 'Kain Tenun Sengkang Motif Makalu',
    price: 490000,
    category: 'Fesyen',
    description:
      'Kain tenun sutra sepanjang 2 meter dengan motif kotak-kotak klasik Makalu berwarna emas dan hijau zamrud.',
    story:
      'Motif Makalu secara tradisional digunakan dalam upacara adat sebagai simbol keagungan dan penghormatan kepada tamu.',
    image:
      'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-4',
    creatorName: 'Tenun Sutra Lagosi',
    location: 'Wajo (Sengkang)',
    coordinates: [-4.1264, 120.0315],
    whatsapp: '6281144004404',
    isFeatured: false,
    isPopular: false,
    isEditorPick: false,
    createdAt: '2026-11-10',
  },

  // ================= KRIYA (6 produk, 3 featured) =================
  {
    id: 'prod-13',
    name: 'Miniatur Kapal Pinisi Kayu Jati (45 cm)',
    price: 650000,
    category: 'Kriya',
    description:
      'Replika kapal layar legendaris Pinisi dari kayu jati tua dengan 7 layar kain katun dan tali-temali detail, lengkap dengan dudukan.',
    story:
      'Pinisi telah diakui UNESCO sebagai Warisan Budaya Takbenda. Miniatur ini dibuat oleh keturunan pembuat perahu tradisional di pesisir Makassar.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGXbOiLrcB8lK4kKf1JcxxYAXxMCZdh1Qb4-gmEfZTcyf61m7KEGOqKbDk&s=10',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGXbOiLrcB8lK4kKf1JcxxYAXxMCZdh1Qb4-gmEfZTcyf61m7KEGOqKbDk&s=10',
      'https://images.unsplash.com/photo-1513519245088-029295095038?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-7',
    creatorName: 'Galeri Pinisi Nusantara',
    location: 'Mariso, Makassar',
    coordinates: [-5.1618, 119.4041],
    whatsapp: '6281247007707',
    isFeatured: true,
    isPopular: true,
    isEditorPick: true,
    createdAt: '2026-12-02',
  },
  {
    id: 'prod-14',
    name: 'Keranjang Anyaman Lontar Set (3 Pcs)',
    price: 185000,
    category: 'Kriya',
    description:
      'Satu set keranjang penyimpanan serbaguna dari anyaman daun lontar dan rotan alami, cocok untuk dekorasi ruang tamu minimalis.',
    story:
      'Daun lontar yang dahulu digunakan untuk menulis naskah kuno kini diolah menjadi kriya ramah lingkungan oleh pengrajin pesisir.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3sIgwMY4YPI9NN7ac1_04ycc6v2lJuzcc7pI3Zg1FRrVrniWu3GPj0JY&s=10',
    gallery: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3sIgwMY4YPI9NN7ac1_04ycc6v2lJuzcc7pI3Zg1FRrVrniWu3GPj0JY&s=10',
    ],
    creatorId: 'creator-8',
    creatorName: 'Anyaman Lontar Takalar',
    location: 'Mariso, Makassar',
    coordinates: [-5.1684, 119.3988],
    whatsapp: '6285348008808',
    isFeatured: true,
    isPopular: false,
    isEditorPick: true,
    createdAt: '2026-11-22',
  },
  {
    id: 'prod-15',
    name: 'Panel Ukiran Kayu Pa’ssura Toraja',
    price: 420000,
    category: 'Kriya',
    description:
      'Hiasan dinding ukiran tangan bermotif Pa’barre Allo (matahari) di atas kayu ulin dengan pewarna alami tanah liat.',
    story:
      'Dalam budaya Toraja, motif Pa’barre Allo melambangkan sumber kehidupan dan kebijaksanaan yang menerangi rumah tangga.',
    image:
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-9',
    creatorName: 'Ukiran Kayu Tongkonan',
    location: 'Tana Toraja',
    coordinates: [-3.1018, 119.8524],
    whatsapp: '6281249009909',
    isFeatured: true,
    isPopular: true,
    isEditorPick: false,
    createdAt: '2026-12-07',
  },
  {
    id: 'prod-16',
    name: 'Miniatur Pinisi Dalam Botol Kaca',
    price: 165000,
    category: 'Kriya',
    description:
      'Karya kriya unik berupa miniatur kapal Pinisi yang dirakit di dalam botol kaca bening dengan teknik lipat tiang layar.',
    story:
      'Membutuhkan ketelitian tinggi dan pinset khusus untuk menegakkan tujuh layar Pinisi di dalam botol kaca.',
    image:
      'https://images.unsplash.com/photo-1513519245088-029295095038?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513519245088-029295095038?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-7',
    creatorName: 'Galeri Pinisi Nusantara',
    location: 'Mariso, Makassar',
    coordinates: [-5.1618, 119.4041],
    whatsapp: '6281247007707',
    isFeatured: false,
    isPopular: false,
    isEditorPick: false,
    createdAt: '2026-11-15',
  },
  {
    id: 'prod-17',
    name: 'Tatakan Meja & Coaster Lontar (6 Pcs)',
    price: 95000,
    category: 'Kriya',
    description:
      'Set tatakan gelas dan piring dari anyaman daun lontar berpola geometris, tahan panas dan mudah dibersihkan.',
    story:
      'Menghadirkan sentuhan hangat material alami Sulawesi ke meja makan modern.',
    image:
      'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-8',
    creatorName: 'Anyaman Lontar Takalar',
    location: 'Mariso, Makassar',
    coordinates: [-5.1684, 119.3988],
    whatsapp: '6285348008808',
    isFeatured: false,
    isPopular: false,
    isEditorPick: false,
    createdAt: '2026-11-30',
  },
  {
    id: 'prod-18',
    name: 'Kotak Perhiasan Ukir Pa’tedong',
    price: 245000,
    category: 'Kriya',
    description:
      'Kotak penyimpanan perhiasan dari kayu jati dengan tutup berukir motif Pa’tedong dan lapisan beludru lembut di bagian dalam.',
    story:
      'Motif Pa’tedong melambangkan kesejahteraan dan ketekunan bekerja dalam tradisi masyarakat Toraja.',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-9',
    creatorName: 'Ukiran Kayu Tongkonan',
    location: 'Tana Toraja',
    coordinates: [-3.1018, 119.8524],
    whatsapp: '6281249009909',
    isFeatured: false,
    isPopular: false,
    isEditorPick: false,
    createdAt: '2026-12-04',
  },

  // ================= SENI (6 produk, 3 featured) =================
  {
    id: 'prod-19',
    name: 'Lukisan Kanvas Tari Pakarena (60x80 cm)',
    price: 1250000,
    category: 'Seni',
    description:
      'Lukisan cat minyak di atas kanvas yang menggambarkan keanggunan penari Pakarena dengan palet warna hangat emas dan terracotta.',
    story:
      'Tari Pakarena melambangkan kesetiaan dan kelembutan perempuan Makassar di tengah kerasnya ombak lautan.',
    image:
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-10',
    creatorName: 'Sanggar Seni Somba Opu',
    location: 'Ujung Pandang, Makassar',
    coordinates: [-5.1342, 119.4054],
    whatsapp: '628114001010',
    isFeatured: true,
    isPopular: true,
    isEditorPick: true,
    createdAt: '2026-12-09',
  },
  {
    id: 'prod-20',
    name: 'Poster Seni Tipografi Aksara Lontara (A2)',
    price: 175000,
    category: 'Seni',
    description:
      'Cetakan seni arsip (giclée print) di atas kertas katun 300gsm menampilkan eksplorasi tipografi aksara Lontara dan petuah Bugis.',
    story:
      'Menghidupkan kembali aksara Lontara sebagai elemen desain grafis kontemporer yang dapat dinikmati di ruang kerja maupun galeri rumah.',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-11',
    creatorName: 'Kolektif Visual Lontara',
    location: 'Panakkukang, Makassar',
    coordinates: [-5.1541, 119.4462],
    whatsapp: '628229111212',
    isFeatured: true,
    isPopular: true,
    isEditorPick: false,
    createdAt: '2026-12-10',
  },
  {
    id: 'prod-21',
    name: 'Cetak Fine-Art Senja di Pelabuhan Paotere',
    price: 350000,
    category: 'Seni',
    description:
      'Fotografi dokumenter edisi terbatas (50 cetakan) yang menangkap siluet perahu Pinisi di Pelabuhan Paotere saat matahari terbenam.',
    story:
      'Diambil setelah menunggu tiga hari cuaca cerah di dermaga Paotere, merekam denyut nadi pelabuhan rakyat tertua di Makassar.',
    image:
      'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-12',
    creatorName: 'Lensa Pesisir Celebes',
    location: 'Panakkukang, Makassar',
    coordinates: [-5.1469, 119.4385],
    whatsapp: '628135222323',
    isFeatured: true,
    isPopular: false,
    isEditorPick: true,
    createdAt: '2026-11-26',
  },
  {
    id: 'prod-22',
    name: 'Ilustrasi Digital Legenda I La Galigo',
    price: 210000,
    category: 'Seni',
    description:
      'Ilustrasi naratif epik sastra terpanjang di dunia, I La Galigo, dicetak dengan tinta pigmen tahan pudar ukuran A3+.',
    story:
      'Mengvisualisasikan kisah Sawerigading dan pelayaran epiknya dengan gaya ilustrasi editorial modern.',
    image:
      'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-11',
    creatorName: 'Kolektif Visual Lontara',
    location: 'Panakkukang, Makassar',
    coordinates: [-5.1541, 119.4462],
    whatsapp: '628229111212',
    isFeatured: false,
    isPopular: false,
    isEditorPick: false,
    createdAt: '2026-11-19',
  },
  {
    id: 'prod-23',
    name: 'Lukisan Akrilik Benteng Fort Rotterdam',
    price: 890000,
    category: 'Seni',
    description:
      'Karya lukis akrilik yang menangkap arsitektur batu karang Fort Rotterdam dengan pencahayaan pagi yang hangat.',
    story:
      'Dilukis langsung secara plein-air di halaman dalam Benteng Fort Rotterdam.',
    image:
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-10',
    creatorName: 'Sanggar Seni Somba Opu',
    location: 'Ujung Pandang, Makassar',
    coordinates: [-5.1342, 119.4054],
    whatsapp: '628114001010',
    isFeatured: false,
    isPopular: false,
    isEditorPick: false,
    createdAt: '2026-11-14',
  },
  {
    id: 'prod-24',
    name: 'Seri Foto Dokumenter Kopi & Kabut Toraja',
    price: 310000,
    category: 'Seni',
    description:
      'Cetakan foto dokumenter kehidupan petani kopi di pegunungan Toraja, lengkap dengan bingkai kayu jati tipis.',
    story:
      'Sebuah penghormatan visual bagi tangan-tangan yang merawat tradisi kopi di dataran tinggi Sulawesi.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    ],
    creatorId: 'creator-12',
    creatorName: 'Lensa Pesisir Celebes',
    location: 'Panakkukang, Makassar',
    coordinates: [-5.1469, 119.4385],
    whatsapp: '628135222323',
    isFeatured: false,
    isPopular: false,
    isEditorPick: false,
    createdAt: '2026-12-11',
  },
];
