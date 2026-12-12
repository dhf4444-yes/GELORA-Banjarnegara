/*
 * KATALOG KURSUS AKADEMI GELORA
 * Video dan bacaan dipilih sebagai referensi pembelajaran terbuka.
 * Untuk mengganti video YouTube, ubah videoId pada modul terkait.
 * Untuk video langsung MP4, gunakan videoFile dan cantumkan videoSourceUrl.
 * Tautan bacaan ditambahkan sebagai resources (label, source, description, url).
 * Materi tetap perlu ditinjau instruktur sebelum menjadi kurikulum operasional.
 */
window.GELORA_COURSES = [
  {
    "id": "pascapanen-hortikultura",
    "title": "Penanganan Pascapanen Hortikultura",
    "category": "hortikultura",
    "categoryLabel": "Hortikultura",
    "location": "Rumah Display UPLAND Batur",
    "level": "Dasar",
    "duration": "75 menit",
    "lessonsCount": 3,
    "description": "Memahami cara menjaga mutu hasil panen melalui penanganan yang hati-hati, sortasi, grading, pembersihan, dan pengemasan.",
    "image": "assets/images/kursus-01-pascapanen-hortikultura.jpg",
    "accent": "sage",
    "featured": true,
    "lessons": [
      {
        "title": "Karakter hasil hortikultura setelah panen",
        "minutes": 18,
        "body": [
          {
            "heading": "Mengapa penanganan cepat dan hati-hati penting?",
            "text": "Buah dan sayuran tetap mengalami proses biologis setelah dipanen. Benturan, luka, suhu yang tidak sesuai, dan penanganan yang terlambat dapat mempercepat penurunan mutu. Karena itu, alur pascapanen perlu disusun sesingkat mungkin dan mengurangi pemindahan produk yang tidak perlu."
          },
          {
            "heading": "Hal yang perlu diamati",
            "list": [
              "Kondisi fisik: bentuk, ukuran, warna, tingkat kematangan, dan kerusakan.",
              "Kebersihan produk serta kemungkinan tercampur tanah, benda asing, atau bagian busuk.",
              "Kondisi wadah, ruang simpan, dan alat angkut.",
              "Kebutuhan pasar: bentuk produk, keseragaman, dan cara pengemasan."
            ]
          },
          {
            "heading": "Catatan praktik",
            "text": "Karakteristik tiap komoditas berbeda. Prosedur untuk kentang, salak, atau carica tidak boleh disamakan begitu saja. Gunakan spesifikasi komoditas dan arahan instruktur sebelum praktik."
          }
        ],
        "videoTitle": "Penanganan Pascapanen: Sortasi, Cleaning, Grading, dan Packing pada Tomat",
        "videoId": "uW6sNm4xIko",
        "resources": [
          {
            "label": "Cara Penanganan Pascapanen Hortikultura yang Baik (GHP)",
            "source": "Kementerian Pertanian · Repositori resmi",
            "description": "Pedoman penanganan, kebersihan, penyimpanan, pengangkutan, dan distribusi hasil hortikultura.",
            "url": "https://repository.pertanian.go.id/handle/123456789/11212"
          },
          {
            "label": "Post-harvest Management of Horticultural Crops",
            "source": "FAO · Food and Agriculture Organization of the United Nations",
            "description": "Bacaan tentang sortasi, pengemasan, suhu, kelembapan, penyimpanan, dan mutu pascapanen (bahasa Inggris).",
            "url": "https://www.fao.org/4/y5431e/y5431e04.htm"
          }
        ],
        "task": "Pilih satu komoditas hortikultura yang tersedia di wilayahmu. Catat kondisi ketika diterima, tiga potensi penyebab kerusakan, dan langkah penanganan awal yang paling tepat.",
        "videoCredit": "Intan Nurpita Sari · Fakultas Pertanian, Universitas Tidar (praktikum, 2021)"
      },
      {
        "title": "Sortasi, pembersihan, dan grading",
        "minutes": 27,
        "body": [
          {
            "heading": "Sortasi berbeda dari grading",
            "text": "Sortasi adalah pemisahan produk yang baik dari produk cacat, rusak, busuk, atau tercampur benda asing. Grading adalah pengelompokan produk yang lolos sortasi ke dalam kelas mutu berdasarkan kriteria yang disepakati, seperti ukuran, bentuk, warna, atau tingkat kematangan."
          },
          {
            "heading": "Urutan kerja yang disarankan",
            "list": [
              "Siapkan area dan wadah bersih serta pisahkan produk yang akan diperiksa.",
              "Lakukan sortasi awal untuk memisahkan produk rusak dan benda asing.",
              "Bersihkan produk dengan metode yang sesuai karakter komoditas.",
              "Lakukan grading berdasarkan spesifikasi yang ditetapkan bersama pembeli atau pengelola.",
              "Catat jumlah atau berat setiap kelompok mutu dan dokumentasikan hasilnya."
            ]
          },
          {
            "heading": "Mengapa pencatatan dibutuhkan?",
            "text": "Pencatatan membantu kelompok produsen melihat persentase produk yang memenuhi spesifikasi, mengevaluasi kerusakan, dan menyepakati harga berdasarkan mutu."
          }
        ],
        "videoTitle": "Penanganan Pascapanen: Sortasi, Cleaning, Grading, dan Packing pada Tomat",
        "videoId": "uW6sNm4xIko",
        "videoCredit": "Intan Nurpita Sari · Fakultas Pertanian, Universitas Tidar (praktikum, 2021)",
        "resources": [
          {
            "label": "Cara Penanganan Pascapanen Hortikultura yang Baik (GHP)",
            "source": "Kementerian Pertanian · Repositori resmi",
            "description": "Pedoman penanganan, kebersihan, penyimpanan, pengangkutan, dan distribusi hasil hortikultura.",
            "url": "https://repository.pertanian.go.id/handle/123456789/11212"
          },
          {
            "label": "Pedoman Teknis Pengembangan Rumah Kemasan Hortikultura",
            "source": "Kementerian Pertanian · Repositori resmi",
            "description": "Acuan fasilitas dan penanganan di rumah kemasan/packing house hortikultura.",
            "url": "https://repository.pertanian.go.id/handle/123456789/16978"
          }
        ],
        "task": "Buat tabel sortasi sederhana untuk satu batch komoditas: kategori layak, perlu penanganan lanjutan, dan afkir. Tuliskan kriteria yang dipakai agar hasilnya konsisten."
      },
      {
        "title": "Pengemasan, penyimpanan, dan distribusi",
        "minutes": 30,
        "body": [
          {
            "heading": "Pengemasan melindungi mutu",
            "text": "Kemasan membantu mengurangi kerusakan mekanis, memudahkan penanganan, dan menjaga produk tetap bersih selama penyimpanan maupun distribusi. Jenis kemasan harus disesuaikan dengan karakter komoditas, lama perjalanan, kondisi penyimpanan, dan kebutuhan pembeli."
          },
          {
            "heading": "Periksa sebelum produk dikirim",
            "list": [
              "Produk telah disortasi dan dikelompokkan sesuai spesifikasi.",
              "Wadah bersih, tidak merusak produk, dan sesuai kebutuhan sirkulasi udara.",
              "Berat atau jumlah, identitas kelompok, serta tanggal penanganan tercatat.",
              "Susunan muatan tidak menekan atau merusak produk.",
              "Kondisi penyimpanan dan kendaraan sesuai karakter komoditas."
            ]
          },
          {
            "heading": "Kesalahan yang perlu dihindari",
            "text": "Mencampur produk dengan mutu berbeda tanpa identitas, memakai wadah kotor, mengemas produk yang masih basah tanpa penanganan sesuai, atau menumpuk muatan secara berlebihan dapat menurunkan mutu."
          }
        ],
        "videoTitle": "Penanganan Pascapanen: Sortasi, Cleaning, Grading, dan Packing pada Tomat",
        "videoId": "uW6sNm4xIko",
        "resources": [
          {
            "label": "Pedoman Teknis Pengembangan Rumah Kemasan Hortikultura",
            "source": "Kementerian Pertanian · Repositori resmi",
            "description": "Acuan fasilitas dan penanganan di rumah kemasan/packing house hortikultura.",
            "url": "https://repository.pertanian.go.id/handle/123456789/16978"
          },
          {
            "label": "Post-harvest Management of Horticultural Crops",
            "source": "FAO · Food and Agriculture Organization of the United Nations",
            "description": "Bacaan tentang sortasi, pengemasan, suhu, kelembapan, penyimpanan, dan mutu pascapanen (bahasa Inggris).",
            "url": "https://www.fao.org/4/y5431e/y5431e04.htm"
          }
        ],
        "task": "Rancang satu alur sederhana mulai dari penerimaan hingga pengiriman. Sertakan titik pemeriksaan mutu dan siapa yang bertanggung jawab pada setiap tahap.",
        "videoCredit": "Intan Nurpita Sari · Fakultas Pertanian, Universitas Tidar (praktikum, 2021)"
      }
    ],
    "quiz": [
      {
        "q": "Apa fungsi utama sortasi dalam penanganan pascapanen?",
        "options": [
          "Menentukan desain merek produk",
          "Memisahkan produk baik dari produk rusak atau benda asing",
          "Menentukan harga jual akhir",
          "Mengubah produk segar menjadi produk kering"
        ],
        "answer": 1,
        "explanation": "Sortasi memisahkan produk yang baik dari produk cacat, rusak, busuk, atau tercampur benda asing."
      },
      {
        "q": "Apa perbedaan utama grading dengan sortasi?",
        "options": [
          "Grading mengelompokkan produk berdasarkan kelas mutu",
          "Grading hanya dilakukan setelah pengiriman",
          "Sortasi menentukan merek kemasan",
          "Keduanya selalu berarti hal yang sama"
        ],
        "answer": 0,
        "explanation": "Grading menyusun produk yang telah lolos sortasi ke kelas mutu berdasarkan kriteria yang ditetapkan."
      },
      {
        "q": "Mengapa spesifikasi komoditas perlu diperhatikan?",
        "options": [
          "Semua komoditas memiliki perlakuan yang sama",
          "Agar produk tidak perlu dicatat",
          "Karena karakter dan kebutuhan penanganan tiap komoditas berbeda",
          "Agar semua produk dapat disimpan pada kondisi yang sama"
        ],
        "answer": 2,
        "explanation": "Karakter komoditas berbeda sehingga metode pembersihan, kemasan, dan penyimpanan perlu disesuaikan."
      }
    ],
    "assignment": "Buat satu lembar catatan pascapanen yang memuat identitas komoditas, tanggal penerimaan, berat awal, hasil sortasi, kelas mutu, jenis kemasan, dan catatan distribusi."
  },
  {
    "id": "diversifikasi-hortikultura",
    "title": "Diversifikasi Produk Hortikultura",
    "category": "hortikultura",
    "categoryLabel": "Hortikultura",
    "location": "Batur · Kolaborasi UMKM dan produsen",
    "level": "Menengah",
    "duration": "90 menit",
    "lessonsCount": 3,
    "description": "Menyusun gagasan produk olahan berdasarkan potensi bahan baku, kebutuhan konsumen, kelayakan proses, dan nilai tambah.",
    "image": "assets/images/kursus-02-diversifikasi-hortikultura.jpg",
    "accent": "clay",
    "lessons": [
      {
        "title": "Memilih bahan baku dan peluang produk",
        "minutes": 25,
        "body": [
          {
            "heading": "Mulai dari potensi dan masalah",
            "text": "Diversifikasi produk bukan sekadar membuat variasi baru. Pengembangan perlu berangkat dari ketersediaan bahan baku, pola panen, karakter bahan, kemampuan pelaku usaha, dan persoalan pasar yang ingin dijawab."
          },
          {
            "heading": "Pertanyaan awal pengembangan",
            "list": [
              "Bahan baku apa yang tersedia dan kapan musimnya?",
              "Bagian atau mutu bahan mana yang belum termanfaatkan optimal?",
              "Siapa calon konsumen dan kebutuhan apa yang ingin dipenuhi?",
              "Peralatan, keterampilan, dan kapasitas produksi apa yang sudah tersedia?",
              "Bagaimana mengelola sisa proses dan menjaga konsistensi mutu?"
            ]
          }
        ],
        "videoId": "e-XLZ-QM_C0",
        "videoTitle": "Contoh Pengolahan Salak Menjadi Keripik",
        "resources": [
          {
            "label": "Home-based Fruit and Vegetable Processing",
            "source": "FAO",
            "description": "Buku panduan pengolahan buah dan sayuran skala kecil, termasuk pengendalian mutu dan proses sederhana (bahasa Inggris).",
            "url": "https://www.fao.org/4/a1549e/a1549e01.pdf"
          },
          {
            "label": "Pedoman Penerapan Cara Penanganan Pascapanen/Pengolahan Pangan Hasil Pertanian yang Baik",
            "source": "Kementerian Pertanian · Repositori resmi",
            "description": "Pedoman penerapan jaminan mutu dan keamanan dalam penanganan serta pengolahan pangan hasil pertanian.",
            "url": "https://repository.pertanian.go.id/handle/123456789/14110"
          }
        ],
        "task": "Pilih satu bahan baku lokal dan tulis tiga alternatif produk. Nilai tiap alternatif dari ketersediaan bahan, proses, alat, target pasar, dan risiko.",
        "videoCredit": "Usaha Rumahan (demonstrasi pengolahan skala rumah tangga, 2020)"
      },
      {
        "title": "Menyusun alur produksi dan titik kendali",
        "minutes": 35,
        "body": [
          {
            "heading": "Uraikan proses secara berurutan",
            "text": "Alur produksi menjelaskan perjalanan bahan dari penerimaan hingga menjadi produk akhir. Alur yang tertulis membantu pelaku usaha menyiapkan bahan, alat, tenaga kerja, waktu proses, dan titik pemeriksaan."
          },
          {
            "heading": "Contoh urutan umum",
            "list": [
              "Penerimaan dan pemeriksaan bahan baku.",
              "Sortasi dan pembersihan sesuai karakter bahan.",
              "Persiapan bahan dan proses pengolahan.",
              "Pendinginan atau penanganan setelah proses jika diperlukan.",
              "Pengemasan, pelabelan, dan penyimpanan.",
              "Pemeriksaan produk akhir dan pencatatan batch."
            ]
          },
          {
            "heading": "Titik kendali",
            "text": "Tentukan bagian proses yang paling berpengaruh terhadap keamanan dan mutu, misalnya kebersihan bahan dan peralatan, konsistensi proses, kondisi pengemasan, serta penyimpanan."
          }
        ],
        "videoId": "e-XLZ-QM_C0",
        "videoTitle": "Contoh Pengolahan Salak Menjadi Keripik",
        "resources": [
          {
            "label": "Pedoman Penerapan Cara Penanganan Pascapanen/Pengolahan Pangan Hasil Pertanian yang Baik",
            "source": "Kementerian Pertanian · Repositori resmi",
            "description": "Pedoman penerapan jaminan mutu dan keamanan dalam penanganan serta pengolahan pangan hasil pertanian.",
            "url": "https://repository.pertanian.go.id/handle/123456789/14110"
          },
          {
            "label": "Panduan Aplikasi SPP-IRT",
            "source": "Badan Pengawas Obat dan Makanan (BPOM)",
            "description": "Panduan penggunaan aplikasi SPP-IRT yang terintegrasi dengan OSS.",
            "url": "https://sppirt.pom.go.id/panduan"
          }
        ],
        "task": "Buat diagram alir produksi untuk satu ide produk. Tandai minimal tiga titik pemeriksaan dan jelaskan risiko jika pemeriksaan dilewatkan.",
        "videoCredit": "Usaha Rumahan (demonstrasi pengolahan skala rumah tangga, 2020)"
      },
      {
        "title": "Uji coba produk dan evaluasi",
        "minutes": 30,
        "body": [
          {
            "heading": "Lakukan uji coba kecil terlebih dahulu",
            "text": "Sebelum meningkatkan kapasitas, lakukan uji coba skala kecil untuk menilai rasa, bentuk, tekstur, kemudahan proses, kemasan, dan tanggapan calon konsumen."
          },
          {
            "heading": "Catat hasil secara terstruktur",
            "list": [
              "Komposisi dan berat bahan yang digunakan.",
              "Urutan proses dan waktu pengerjaan.",
              "Jumlah produk jadi dan produk gagal.",
              "Masukan dari calon konsumen.",
              "Perubahan yang akan dilakukan pada uji coba berikutnya."
            ]
          }
        ],
        "videoId": "e-XLZ-QM_C0",
        "videoTitle": "Contoh Pengolahan Salak Menjadi Keripik",
        "resources": [
          {
            "label": "Portal SPP-IRT BPOM",
            "source": "Badan Pengawas Obat dan Makanan (BPOM)",
            "description": "Portal resmi informasi dan layanan SPP-IRT untuk pangan olahan industri rumah tangga.",
            "url": "https://sppirt.pom.go.id/"
          },
          {
            "label": "Pedoman Penerapan Cara Penanganan Pascapanen/Pengolahan Pangan Hasil Pertanian yang Baik",
            "source": "Kementerian Pertanian · Repositori resmi",
            "description": "Pedoman penerapan jaminan mutu dan keamanan dalam penanganan serta pengolahan pangan hasil pertanian.",
            "url": "https://repository.pertanian.go.id/handle/123456789/14110"
          }
        ],
        "task": "Susun rencana uji coba produk satu halaman: tujuan, bahan, alat, tahapan, aspek mutu yang dinilai, serta calon responden.",
        "videoCredit": "Usaha Rumahan (demonstrasi pengolahan skala rumah tangga, 2020)"
      }
    ],
    "quiz": [
      {
        "q": "Apa langkah awal yang paling tepat dalam diversifikasi produk?",
        "options": [
          "Membeli mesin paling mahal",
          "Menentukan potensi bahan baku dan kebutuhan pasar",
          "Mendesain kemasan sebelum mengenal produk",
          "Menetapkan target produksi maksimum"
        ],
        "answer": 1,
        "explanation": "Pengembangan produk perlu dimulai dari kecocokan bahan baku, kemampuan proses, dan kebutuhan konsumen."
      },
      {
        "q": "Mengapa uji coba skala kecil penting?",
        "options": [
          "Untuk menghindari pencatatan",
          "Agar produk langsung diproduksi massal",
          "Untuk mengevaluasi proses dan penerimaan konsumen sebelum ditingkatkan",
          "Untuk menggantikan seluruh standar mutu"
        ],
        "answer": 2,
        "explanation": "Uji coba membantu menemukan kekurangan produk dan proses sebelum produksi diperluas."
      },
      {
        "q": "Apa manfaat diagram alir produksi?",
        "options": [
          "Menunjukkan urutan proses dan titik pemeriksaan",
          "Menghilangkan kebutuhan tenaga kerja",
          "Menjamin penjualan produk",
          "Menggantikan pengujian produk"
        ],
        "answer": 0,
        "explanation": "Diagram alir membantu memahami tahapan dan menentukan titik kendali mutu."
      }
    ],
    "assignment": "Buat ringkasan konsep produk lokal: masalah yang dijawab, bahan baku, alur proses, calon konsumen, kebutuhan alat, perkiraan biaya utama, dan rencana uji coba."
  },
  {
    "id": "pascapanen-kopi",
    "title": "Pascapanen dan Pengolahan Kopi",
    "category": "kopi",
    "categoryLabel": "Kopi",
    "location": "Warehouse UPLAND Pagentan",
    "level": "Dasar–Menengah",
    "duration": "100 menit",
    "lessonsCount": 4,
    "description": "Mengenal penanganan buah kopi, pemilahan, pilihan proses pascapanen, pengeringan, dan penyimpanan biji.",
    "image": "assets/images/kursus-03-pascapanen-kopi.jpg",
    "accent": "coffee",
    "featured": true,
    "lessons": [
      {
        "title": "Penerimaan dan pemilihan buah kopi",
        "minutes": 20,
        "body": [
          {
            "heading": "Mutu dimulai dari bahan baku",
            "text": "Kondisi buah saat diterima akan memengaruhi tahapan berikutnya. Pemeriksaan awal perlu melihat tingkat kematangan, kerusakan, kontaminasi, dan keseragaman bahan."
          },
          {
            "heading": "Pemeriksaan awal",
            "list": [
              "Pisahkan buah yang matang sesuai kebutuhan proses dari buah yang belum sesuai.",
              "Singkirkan buah busuk, rusak, dan material asing.",
              "Catat asal bahan, tanggal penerimaan, dan berat.",
              "Gunakan wadah bersih dan hindari penumpukan yang menimbulkan kerusakan."
            ]
          },
          {
            "heading": "Catatan penting",
            "text": "Kriteria pemetikan dan sortasi perlu mengikuti jenis kopi, metode proses, dan standar mutu yang digunakan oleh kelompok atau pembeli."
          }
        ],
        "videoId": "hClF-UXr1V0",
        "videoTitle": "Di Balik Secangkir Kopi: Pentingnya Pengolahan yang Tepat",
        "resources": [
          {
            "label": "Panen dan Pengolahan Kopi",
            "source": "Kementerian Pertanian · Pusat Perpustakaan dan Penyebaran Teknologi Pertanian",
            "description": "Leaflet pengenalan panen, sortasi, dan alur pengolahan kopi.",
            "url": "https://repository.pertanian.go.id/handle/123456789/6232"
          },
          {
            "label": "Pedoman Teknis Penanganan Pascapanen Kopi",
            "source": "Direktorat Jenderal Perkebunan · Kementerian Pertanian",
            "description": "Pedoman teknis untuk menjaga mutu bahan baku dan penerapan GAP/GHP pada kopi.",
            "url": "https://repository.pertanian.go.id/items/0189e92c-1fd2-4f6f-a890-65b326c41f74"
          }
        ],
        "task": "Buat lembar penerimaan bahan kopi yang mencatat asal, tanggal, berat, kondisi buah, hasil sortasi, dan catatan penanganan.",
        "videoCredit": "Direktorat Jenderal Perkebunan, Kementerian Pertanian (2026)"
      },
      {
        "title": "Mengenal metode proses pascapanen",
        "minutes": 28,
        "body": [
          {
            "heading": "Gambaran metode",
            "text": "Secara umum, kopi dapat diproses melalui pendekatan kering (natural) atau basah (washed), serta variasi proses lain yang mengatur tahap pengupasan, fermentasi, pencucian, dan pengeringan. Pemilihan metode memengaruhi alur kerja, kebutuhan air, waktu proses, dan karakter produk."
          },
          {
            "heading": "Garis besar proses natural",
            "list": [
              "Buah kopi disortasi untuk memilih bahan yang sesuai.",
              "Buah dikeringkan dengan kulit dan daging buah masih menyelimuti biji.",
              "Pengeringan dipantau dan bahan dibalik secara berkala sesuai prosedur.",
              "Setelah kondisi sesuai, lapisan kulit kering dipisahkan pada proses lanjutan."
            ]
          },
          {
            "heading": "Garis besar proses basah",
            "list": [
              "Buah disortasi dan bagian kulit/daging buah dipisahkan sesuai metode.",
              "Biji menjalani tahapan fermentasi atau pencucian bila diterapkan.",
              "Biji dikeringkan dan diperiksa mutunya sebelum disimpan."
            ]
          }
        ],
        "videoTitle": "Proses Pascapanen Kopi Robusta Metode Natural",
        "videoId": "nmUB1ZHXWSw",
        "videoCredit": "Uda Donal Coffee Clinics (demonstrasi proses, 2026)",
        "resources": [
          {
            "label": "Panen dan Pengolahan Kopi",
            "source": "Kementerian Pertanian · Pusat Perpustakaan dan Penyebaran Teknologi Pertanian",
            "description": "Leaflet pengenalan panen, sortasi, dan alur pengolahan kopi.",
            "url": "https://repository.pertanian.go.id/handle/123456789/6232"
          },
          {
            "label": "Teknologi Pengolahan Kopi: Upaya Peningkatan Mutu dan Nilai Tambah Kopi Rakyat",
            "source": "Kementerian Pertanian · IAARD Press",
            "description": "Buku tentang tahapan pengolahan kopi dari panen hingga produk akhir dan upaya peningkatan mutu.",
            "url": "https://repository.pertanian.go.id/handle/123456789/15488"
          }
        ],
        "task": "Bandingkan metode natural dan washed dalam tabel: tahapan, kebutuhan sarana, penggunaan air, risiko mutu, dan hal yang perlu dipantau."
      },
      {
        "title": "Pengeringan dan pemantauan proses",
        "minutes": 27,
        "body": [
          {
            "heading": "Tujuan pengeringan",
            "text": "Pengeringan menurunkan kadar air bahan agar lebih stabil untuk penanganan dan penyimpanan berikutnya. Pengeringan yang tidak merata atau terlalu lama pada kondisi yang tidak sesuai dapat meningkatkan risiko cacat mutu."
          },
          {
            "heading": "Parameter yang perlu dicatat",
            "list": [
              "Tanggal mulai dan selesai pengeringan.",
              "Metode dan lokasi pengeringan.",
              "Kondisi cuaca atau kondisi alat pengering.",
              "Frekuensi pembalikan dan pemeriksaan bahan.",
              "Hasil pengukuran kadar air apabila alat tersedia dan digunakan oleh operator terlatih."
            ]
          },
          {
            "heading": "Jangan hanya mengandalkan perkiraan",
            "text": "Penilaian akhir harus mengikuti prosedur dan spesifikasi mutu yang digunakan. Catatan proses membantu mengidentifikasi penyebab bila hasil antar-batch berbeda."
          }
        ],
        "videoId": "hClF-UXr1V0",
        "videoTitle": "Di Balik Secangkir Kopi: Pentingnya Pengolahan yang Tepat",
        "resources": [
          {
            "label": "Pedoman Teknis Penanganan Pascapanen Kopi",
            "source": "Direktorat Jenderal Perkebunan · Kementerian Pertanian",
            "description": "Pedoman teknis untuk menjaga mutu bahan baku dan penerapan GAP/GHP pada kopi.",
            "url": "https://repository.pertanian.go.id/items/0189e92c-1fd2-4f6f-a890-65b326c41f74"
          },
          {
            "label": "Teknologi Pengolahan Kopi: Upaya Peningkatan Mutu dan Nilai Tambah Kopi Rakyat",
            "source": "Kementerian Pertanian · IAARD Press",
            "description": "Buku tentang tahapan pengolahan kopi dari panen hingga produk akhir dan upaya peningkatan mutu.",
            "url": "https://repository.pertanian.go.id/handle/123456789/15488"
          }
        ],
        "task": "Rancang logbook pengeringan kopi yang memuat batch, tanggal, metode, kondisi proses, pemeriksaan, dan keputusan akhir operator.",
        "videoCredit": "Direktorat Jenderal Perkebunan, Kementerian Pertanian (2026)"
      },
      {
        "title": "Penyimpanan dan penyiapan biji",
        "minutes": 25,
        "body": [
          {
            "heading": "Menjaga kondisi bahan setelah proses",
            "text": "Biji yang sudah selesai diproses harus disimpan dalam kondisi bersih, terlindung dari kelembapan berlebih, bau asing, hama, dan kontaminasi. Gunakan wadah yang sesuai dan pisahkan lot atau batch agar asal-usul produk dapat ditelusuri."
          },
          {
            "heading": "Checklist sebelum penyimpanan",
            "list": [
              "Bahan telah melalui pemeriksaan mutu sesuai spesifikasi.",
              "Wadah bersih, kering, dan diberi identitas batch.",
              "Ruang simpan bersih dan tidak lembap.",
              "Produk tidak diletakkan langsung pada lantai.",
              "Stok dicatat berdasarkan tanggal masuk dan urutan pengeluaran."
            ]
          }
        ],
        "videoId": "hClF-UXr1V0",
        "videoTitle": "Di Balik Secangkir Kopi: Pentingnya Pengolahan yang Tepat",
        "resources": [
          {
            "label": "Teknologi Pengolahan Kopi: Upaya Peningkatan Mutu dan Nilai Tambah Kopi Rakyat",
            "source": "Kementerian Pertanian · IAARD Press",
            "description": "Buku tentang tahapan pengolahan kopi dari panen hingga produk akhir dan upaya peningkatan mutu.",
            "url": "https://repository.pertanian.go.id/handle/123456789/15488"
          },
          {
            "label": "Pedoman Teknis Penanganan Pascapanen Kopi",
            "source": "Direktorat Jenderal Perkebunan · Kementerian Pertanian",
            "description": "Pedoman teknis untuk menjaga mutu bahan baku dan penerapan GAP/GHP pada kopi.",
            "url": "https://repository.pertanian.go.id/items/0189e92c-1fd2-4f6f-a890-65b326c41f74"
          }
        ],
        "task": "Buat rancangan label identitas batch untuk karung kopi yang memuat asal, tanggal proses, metode, dan status pemeriksaan mutu.",
        "videoCredit": "Direktorat Jenderal Perkebunan, Kementerian Pertanian (2026)"
      }
    ],
    "quiz": [
      {
        "q": "Apa tujuan sortasi buah kopi sebelum proses?",
        "options": [
          "Mempercepat desain kemasan",
          "Memisahkan bahan yang tidak sesuai dan benda asing",
          "Mengubah kadar air secara langsung",
          "Menentukan harga mesin"
        ],
        "answer": 1,
        "explanation": "Sortasi awal membantu menjaga keseragaman bahan dan mengurangi risiko mutu dari buah rusak atau benda asing."
      },
      {
        "q": "Apa ciri umum metode natural?",
        "options": [
          "Buah dikeringkan dengan kulit dan daging buah masih menyelimuti biji",
          "Biji selalu dicuci sebelum dikeringkan",
          "Biji langsung disangrai tanpa pengeringan",
          "Tidak memerlukan pemantauan"
        ],
        "answer": 0,
        "explanation": "Pada proses natural, buah dikeringkan utuh sebelum tahapan pemisahan kulit kering."
      },
      {
        "q": "Mengapa logbook pengeringan diperlukan?",
        "options": [
          "Untuk menggantikan alat ukur",
          "Agar proses tidak perlu diawasi",
          "Untuk menelusuri kondisi proses dan membandingkan hasil antar-batch",
          "Hanya untuk keperluan dekorasi"
        ],
        "answer": 2,
        "explanation": "Pencatatan membantu operator memantau proses dan menelusuri sumber perbedaan mutu."
      }
    ],
    "assignment": "Susun diagram alur pascapanen kopi untuk metode yang dipilih. Tambahkan kebutuhan alat, catatan proses, potensi risiko mutu, dan pemeriksaan pada setiap tahapan."
  },
  {
    "id": "mutu-kopi",
    "title": "Pengendalian Mutu dan Penyimpanan Kopi",
    "category": "kopi",
    "categoryLabel": "Kopi",
    "location": "Koperasi Produsen Page Land Farm · Pagentan",
    "level": "Menengah",
    "duration": "80 menit",
    "lessonsCount": 3,
    "description": "Membangun konsistensi mutu melalui identifikasi cacat, pemisahan lot, pencatatan, penyimpanan, dan pengemasan.",
    "image": "assets/images/kursus-04-mutu-kopi.jpg",
    "accent": "coffee",
    "lessons": [
      {
        "title": "Mengenali mutu dan cacat produk",
        "minutes": 25,
        "body": [
          {
            "heading": "Mutu perlu didefinisikan",
            "text": "Sebelum pemeriksaan, tetapkan spesifikasi yang digunakan bersama pembeli atau mitra. Parameter dapat mencakup kondisi fisik, keseragaman, aroma, kebersihan, kadar air, serta kriteria lain sesuai produk dan standar yang dirujuk."
          },
          {
            "heading": "Pemeriksaan terstruktur",
            "list": [
              "Ambil sampel sesuai prosedur yang disepakati.",
              "Amati bentuk, ukuran, kebersihan, dan cacat yang tampak.",
              "Gunakan alat ukur hanya sesuai petunjuk dan kemampuan operator.",
              "Catat hasil serta keputusan penerimaan, pemisahan, atau penanganan ulang."
            ]
          }
        ],
        "videoId": "hClF-UXr1V0",
        "videoTitle": "Di Balik Secangkir Kopi: Pentingnya Pengolahan yang Tepat",
        "resources": [
          {
            "label": "Teknologi Pengolahan Kopi: Upaya Peningkatan Mutu dan Nilai Tambah Kopi Rakyat",
            "source": "Kementerian Pertanian · IAARD Press",
            "description": "Buku tentang tahapan pengolahan kopi dari panen hingga produk akhir dan upaya peningkatan mutu.",
            "url": "https://repository.pertanian.go.id/handle/123456789/15488"
          },
          {
            "label": "Pedoman Teknis Penanganan Pascapanen Kopi",
            "source": "Direktorat Jenderal Perkebunan · Kementerian Pertanian",
            "description": "Pedoman teknis untuk menjaga mutu bahan baku dan penerapan GAP/GHP pada kopi.",
            "url": "https://repository.pertanian.go.id/items/0189e92c-1fd2-4f6f-a890-65b326c41f74"
          }
        ],
        "task": "Buat formulir pemeriksaan mutu sederhana berisi parameter, metode pemeriksaan, hasil, batas penerimaan dari spesifikasi yang dipakai, dan keputusan.",
        "videoCredit": "Direktorat Jenderal Perkebunan, Kementerian Pertanian (2026)"
      },
      {
        "title": "Penyimpanan dan ketertelusuran",
        "minutes": 25,
        "body": [
          {
            "heading": "Pisahkan berdasarkan lot",
            "text": "Pencampuran lot tanpa catatan dapat menyulitkan penelusuran bila terjadi penurunan mutu. Setiap lot perlu memiliki kode dan informasi minimal tentang asal bahan, tanggal proses, metode, serta hasil pemeriksaan."
          },
          {
            "heading": "Kondisi gudang",
            "list": [
              "Ruang bersih, kering, memiliki sirkulasi yang sesuai, dan terlindung dari hama.",
              "Wadah tertutup atau terproteksi sesuai kebutuhan produk.",
              "Produk dipisahkan dari bahan berbau tajam atau sumber kontaminasi.",
              "Terapkan pencatatan stok dan urutan keluar-masuk barang."
            ]
          }
        ],
        "videoId": "nmUB1ZHXWSw",
        "videoTitle": "Proses Pascapanen Kopi Robusta Metode Natural",
        "resources": [
          {
            "label": "Pedoman Teknis Penanganan Pascapanen Kopi",
            "source": "Direktorat Jenderal Perkebunan · Kementerian Pertanian",
            "description": "Pedoman teknis untuk menjaga mutu bahan baku dan penerapan GAP/GHP pada kopi.",
            "url": "https://repository.pertanian.go.id/items/0189e92c-1fd2-4f6f-a890-65b326c41f74"
          },
          {
            "label": "Teknologi Pengolahan Kopi: Upaya Peningkatan Mutu dan Nilai Tambah Kopi Rakyat",
            "source": "Kementerian Pertanian · IAARD Press",
            "description": "Buku tentang tahapan pengolahan kopi dari panen hingga produk akhir dan upaya peningkatan mutu.",
            "url": "https://repository.pertanian.go.id/handle/123456789/15488"
          }
        ],
        "task": "Susun sistem kode lot dan kartu stok sederhana untuk melacak masuk, keluar, dan posisi penyimpanan kopi.",
        "videoCredit": "Uda Donal Coffee Clinics (demonstrasi proses, 2026)"
      },
      {
        "title": "Konsistensi produk dan umpan balik pasar",
        "minutes": 30,
        "body": [
          {
            "heading": "Hubungkan data mutu dengan pasar",
            "text": "Catatan mutu berguna ketika dibandingkan dengan keluhan, penilaian, atau permintaan pembeli. Dengan begitu, kelompok dapat mengetahui tahapan yang perlu diperbaiki dan menjaga konsistensi antar-batch."
          },
          {
            "heading": "Siklus perbaikan",
            "list": [
              "Kumpulkan spesifikasi dan umpan balik pembeli.",
              "Bandingkan hasil pemeriksaan antar-batch.",
              "Identifikasi proses yang memicu perbedaan.",
              "Rencanakan tindakan koreksi dan uji kembali.",
              "Dokumentasikan perubahan prosedur."
            ]
          }
        ],
        "videoId": "hClF-UXr1V0",
        "videoTitle": "Di Balik Secangkir Kopi: Pentingnya Pengolahan yang Tepat",
        "resources": [
          {
            "label": "Teknologi Pengolahan Kopi: Upaya Peningkatan Mutu dan Nilai Tambah Kopi Rakyat",
            "source": "Kementerian Pertanian · IAARD Press",
            "description": "Buku tentang tahapan pengolahan kopi dari panen hingga produk akhir dan upaya peningkatan mutu.",
            "url": "https://repository.pertanian.go.id/handle/123456789/15488"
          },
          {
            "label": "Minisite Informasi UMKM",
            "source": "Bank Indonesia",
            "description": "Portal informasi pengembangan UMKM, akses pembiayaan, dan sumber daya usaha.",
            "url": "https://www.bi.go.id/id/umkm/Default.aspx"
          }
        ],
        "task": "Buat format rekap keluhan pelanggan dan hubungkan setiap keluhan dengan tahapan produksi yang mungkin perlu diperiksa.",
        "videoCredit": "Direktorat Jenderal Perkebunan, Kementerian Pertanian (2026)"
      }
    ],
    "quiz": [
      {
        "q": "Mengapa spesifikasi mutu perlu ditetapkan sebelum pemeriksaan?",
        "options": [
          "Agar keputusan pemeriksaan konsisten dan dapat dipahami bersama",
          "Agar semua batch otomatis lulus",
          "Supaya produk tidak perlu dicatat",
          "Agar sampel tidak perlu diperiksa"
        ],
        "answer": 0,
        "explanation": "Spesifikasi menjadi acuan pemeriksaan dan keputusan mutu yang konsisten."
      },
      {
        "q": "Apa kegunaan kode lot pada penyimpanan?",
        "options": [
          "Mengganti nama produk",
          "Membantu menelusuri asal dan riwayat proses suatu batch",
          "Menambah berat produk",
          "Menghilangkan kebutuhan kartu stok"
        ],
        "answer": 1,
        "explanation": "Kode lot menghubungkan produk dengan informasi asal, proses, dan pemeriksaan."
      },
      {
        "q": "Apa tindakan yang tepat ketika hasil mutu antar-batch berbeda?",
        "options": [
          "Campur semua batch tanpa catatan",
          "Abaikan perbedaan",
          "Telusuri catatan proses dan cari tahapan penyebab perbedaan",
          "Hapus catatan pemeriksaan"
        ],
        "answer": 2,
        "explanation": "Pencatatan membantu menemukan sumber variasi dan menyusun tindakan perbaikan."
      }
    ],
    "assignment": "Buat format kartu kendali mutu dan ketertelusuran minimal untuk tiga batch kopi. Tunjukkan bagaimana data tersebut digunakan untuk menindaklanjuti umpan balik pembeli."
  },
  {
    "id": "pengolahan-teh",
    "title": "Pengolahan Teh dan Pengendalian Proses",
    "category": "teh",
    "categoryLabel": "Teh",
    "location": "UMKM Bedana Maju · Kalibening",
    "level": "Dasar–Menengah",
    "duration": "90 menit",
    "lessonsCount": 3,
    "description": "Mengenali tahapan pengolahan daun teh, fungsi peralatan, kendali proses, dan pemeriksaan produk akhir.",
    "image": "assets/images/kursus-05-pengolahan-teh.jpg",
    "accent": "tea",
    "featured": true,
    "lessons": [
      {
        "title": "Penerimaan dan persiapan pucuk teh",
        "minutes": 20,
        "body": [
          {
            "heading": "Kualitas bahan masuk menentukan proses",
            "text": "Daun teh yang diterima perlu diperiksa berdasarkan kesegaran, kebersihan, keseragaman, dan kondisi fisiknya. Bahan yang tidak sesuai perlu dipisahkan atau ditangani berdasarkan prosedur yang disepakati."
          },
          {
            "heading": "Pemeriksaan awal",
            "list": [
              "Periksa kondisi daun dan kemungkinan tercampur material asing.",
              "Catat asal bahan, waktu penerimaan, dan berat.",
              "Pastikan alat, area, serta wadah siap dan bersih.",
              "Gunakan urutan kerja yang mencegah pencampuran lot."
            ]
          }
        ],
        "videoId": "Vz_HK7P1-24",
        "videoTitle": "Panen dan Pascapanen Teh",
        "resources": [
          {
            "label": "Budidaya dan Pascapanen Teh",
            "source": "Pusat Penelitian dan Pengembangan Perkebunan · IAARD Press",
            "description": "Buku referensi budidaya, pemetikan, pascapanen, dan diversifikasi usaha teh.",
            "url": "https://repository.pertanian.go.id/handle/123456789/21053"
          },
          {
            "label": "Pengolahan Teh Hijau",
            "source": "Cyber Extension · Kementerian Pertanian",
            "description": "Materi teknis tahapan pelayuan, penggulungan, pengeringan, sortasi, grading, dan pengemasan teh hijau.",
            "url": "https://cybext.id/detail/materi/pengolahan-teh-hijau"
          }
        ],
        "task": "Buat formulir penerimaan daun teh yang mencatat kondisi bahan dan keputusan penerimaan atau pemisahan.",
        "videoCredit": "Arif Umami · video perkuliahan Fisiologi dan Teknologi Pascapanen (2026)"
      },
      {
        "title": "Pelayuan, penggulungan, dan pembentukan mutu",
        "minutes": 30,
        "body": [
          {
            "heading": "Proses membentuk karakter produk",
            "text": "Pengolahan teh melibatkan tahapan yang saling berkaitan. Pelayuan membantu mengubah kondisi daun agar siap untuk proses berikutnya. Penggulungan atau pengolahan mekanis memengaruhi bentuk dan kondisi jaringan daun. Perlakuan berikutnya bergantung pada jenis teh yang diproduksi."
          },
          {
            "heading": "Pentingnya kendali proses",
            "list": [
              "Ikuti urutan tahapan sesuai jenis produk teh.",
              "Gunakan mesin sesuai petunjuk operasi dan kapasitas yang ditetapkan.",
              "Catat waktu proses, kondisi bahan, dan pengaturan alat yang digunakan.",
              "Lakukan pemeriksaan visual dan catat penyimpangan proses.",
              "Jangan mengubah pengaturan mesin tanpa otorisasi atau arahan operator penanggung jawab."
            ]
          },
          {
            "heading": "Kaitannya dengan simpul Bedana",
            "text": "Rancangan GELORA mengaitkan pembelajaran pengolahan teh dengan UMKM Bedana Maju. Materi operasional harus disesuaikan lagi dengan jenis produk, kondisi peralatan, SOP, serta kesiapan fasilitas yang telah diverifikasi."
          }
        ],
        "videoId": "MScZ39GnQ7E",
        "videoTitle": "Melihat Langsung Proses Pengolahan Teh Hitam di Pabrik Teh Kaligua",
        "resources": [
          {
            "label": "Pengolahan Teh Hijau",
            "source": "Cyber Extension · Kementerian Pertanian",
            "description": "Materi teknis tahapan pelayuan, penggulungan, pengeringan, sortasi, grading, dan pengemasan teh hijau.",
            "url": "https://cybext.id/detail/materi/pengolahan-teh-hijau"
          },
          {
            "label": "Budidaya dan Pascapanen Teh",
            "source": "Pusat Penelitian dan Pengembangan Perkebunan · IAARD Press",
            "description": "Buku referensi budidaya, pemetikan, pascapanen, dan diversifikasi usaha teh.",
            "url": "https://repository.pertanian.go.id/handle/123456789/21053"
          }
        ],
        "task": "Gambarkan alur proses teh yang digunakan di unit praktik. Tandai peralatan pada setiap tahap dan catat parameter yang wajib dipantau menurut SOP lokasi.",
        "videoCredit": "Tanilink TV (kunjungan proses produksi, 2020)"
      },
      {
        "title": "Pengeringan, sortasi, dan pengemasan teh",
        "minutes": 40,
        "body": [
          {
            "heading": "Pengeringan dan pemeriksaan",
            "text": "Pengeringan membantu menurunkan kadar air dan menstabilkan produk. Kondisi pengeringan harus mengikuti jenis teh, spesifikasi produk, dan petunjuk peralatan. Setelah pengeringan, produk perlu diperiksa sebelum dilanjutkan ke sortasi dan pengemasan."
          },
          {
            "heading": "Tahap akhir",
            "list": [
              "Periksa keseragaman dan kebersihan produk.",
              "Pisahkan bagian yang tidak sesuai spesifikasi.",
              "Gunakan kemasan yang melindungi produk dari kelembapan, kontaminasi, dan kerusakan.",
              "Beri identitas batch dan tanggal proses.",
              "Simpan produk di ruang yang sesuai dan catat stoknya."
            ]
          }
        ],
        "videoTitle": "Melihat Langsung Proses Pengolahan Teh Hitam di Pabrik Teh Kaligua",
        "videoId": "MScZ39GnQ7E",
        "videoCredit": "Tanilink TV (kunjungan proses produksi, 2020)",
        "resources": [
          {
            "label": "Budidaya dan Pascapanen Teh",
            "source": "Pusat Penelitian dan Pengembangan Perkebunan · IAARD Press",
            "description": "Buku referensi budidaya, pemetikan, pascapanen, dan diversifikasi usaha teh.",
            "url": "https://repository.pertanian.go.id/handle/123456789/21053"
          },
          {
            "label": "Diversifikasi Hasil dan Usaha Perbaikan Mutu Teh Rakyat",
            "source": "Pusat Penelitian Perkebunan Gambung · Repositori Kementerian Pertanian",
            "description": "Referensi teknis mengenai diversifikasi produk dan perbaikan mutu teh rakyat.",
            "url": "https://repository.pertanian.go.id/handle/123456789/22770"
          }
        ],
        "task": "Susun checklist akhir proses teh yang mencakup pemeriksaan produk, pengemasan, identitas batch, penyimpanan, dan pencatatan stok."
      }
    ],
    "quiz": [
      {
        "q": "Apa yang perlu diperiksa ketika daun teh diterima?",
        "options": [
          "Hanya warna kemasan",
          "Kesegaran, kebersihan, keseragaman, dan kondisi fisik",
          "Harga mesin pengering",
          "Jumlah pembeli akhir"
        ],
        "answer": 1,
        "explanation": "Pemeriksaan awal memastikan bahan sesuai sebelum masuk tahapan proses."
      },
      {
        "q": "Mengapa urutan proses dan pengaturan mesin harus mengikuti SOP?",
        "options": [
          "Agar proses dapat berubah setiap saat",
          "Untuk menjaga kendali proses, keselamatan, dan konsistensi mutu",
          "Agar pencatatan tidak diperlukan",
          "Supaya seluruh jenis teh memiliki proses identik"
        ],
        "answer": 1,
        "explanation": "Urutan dan parameter operasi harus sesuai jenis produk, alat, dan prosedur yang ditetapkan."
      },
      {
        "q": "Apa tujuan identitas batch pada kemasan?",
        "options": [
          "Memperindah label saja",
          "Menaikkan berat produk",
          "Membantu ketertelusuran asal dan waktu proses",
          "Menggantikan pemeriksaan mutu"
        ],
        "answer": 2,
        "explanation": "Identitas batch menghubungkan produk dengan catatan proses dan pemeriksaan."
      }
    ],
    "assignment": "Buat lembar pengamatan proses teh dari penerimaan sampai pengemasan. Isikan tahapan, peralatan, parameter yang diperiksa menurut SOP, temuan, dan tindakan koreksi."
  },
  {
    "id": "higiene-keamanan-pangan",
    "title": "Higiene, Sanitasi, dan Keamanan Pangan",
    "category": "lintas",
    "categoryLabel": "Lintas klaster",
    "location": "Materi dasar untuk seluruh simpul dan TEFA",
    "level": "Dasar",
    "duration": "70 menit",
    "lessonsCount": 3,
    "description": "Menerapkan kebiasaan kerja bersih, sanitasi peralatan, pencegahan kontaminasi, dan pencatatan sederhana dalam pengolahan pangan.",
    "image": "assets/images/kursus-06-higiene-keamanan-pangan.jpg",
    "accent": "sage",
    "lessons": [
      {
        "title": "Memahami bahaya dan kontaminasi",
        "minutes": 22,
        "body": [
          {
            "heading": "Tiga kelompok bahaya",
            "text": "Keamanan pangan perlu memperhatikan bahaya biologis, kimia, dan fisik. Kontaminasi dapat terjadi dari bahan baku, pekerja, air, alat, lingkungan, penyimpanan, atau kemasan yang tidak sesuai."
          },
          {
            "heading": "Contoh pencegahan",
            "list": [
              "Periksa dan pilih bahan baku yang layak.",
              "Pisahkan bahan mentah dari produk yang sudah siap.",
              "Gunakan air dan bahan pembersih yang sesuai peruntukannya.",
              "Lindungi produk dari debu, hama, benda asing, dan bahan kimia.",
              "Hentikan proses dan laporkan bila ditemukan kondisi tidak aman."
            ]
          }
        ],
        "videoId": "Jk1_cqvgLZk",
        "videoTitle": "Penyuluhan Keamanan Pangan bagi Pelaku Usaha IRTP",
        "resources": [
          {
            "label": "Pedoman Higiene Sanitasi Sentra Pangan Jajanan/Kantin yang Aman dan Sehat",
            "source": "Kementerian Kesehatan RI · Repositori resmi",
            "description": "Pedoman higiene dan sanitasi pangan; dapat digunakan sebagai pengantar pengendalian risiko kontaminasi.",
            "url": "https://repository.kemkes.go.id/book/88"
          },
          {
            "label": "Tangkal Kontaminasi dengan Higiene Sanitasi Pangan",
            "source": "Kementerian Kesehatan RI",
            "description": "Infografik prinsip higiene sanitasi pangan, pemilihan bahan, penyimpanan, pengolahan, dan pengangkutan.",
            "url": "https://kms.kemkes.go.id/contents/1745469088783-InfographicTangkalKontaminasidenganHigieneSanitasiPangan1.pdf"
          }
        ],
        "task": "Identifikasi lima potensi sumber kontaminasi di ruang praktik atau unit produksi, lalu tulis cara pencegahannya.",
        "videoCredit": "BPOM Sijunjung (kegiatan penyuluhan, 2026)"
      },
      {
        "title": "Kebersihan pekerja, alat, dan ruang",
        "minutes": 24,
        "body": [
          {
            "heading": "Praktik higienis sebelum bekerja",
            "text": "Pekerja perlu menjaga kebersihan diri, menggunakan pakaian kerja yang sesuai, mencuci tangan pada waktu yang tepat, dan tidak bekerja menangani pangan ketika mengalami kondisi yang berisiko mencemari produk."
          },
          {
            "heading": "Sanitasi fasilitas",
            "list": [
              "Sediakan prosedur pembersihan alat dan area kerja.",
              "Pisahkan alat untuk bahan mentah dan produk akhir bila diperlukan.",
              "Simpan bahan pembersih secara terpisah dari bahan pangan.",
              "Gunakan daftar periksa untuk memastikan pembersihan dilakukan.",
              "Catat jadwal, pelaksana, dan temuan sanitasi."
            ]
          }
        ],
        "videoId": null,
        "videoTitle": "Video ILM Keamanan Pangan Aman di Rumah Tangga",
        "resources": [
          {
            "label": "Pedoman Higiene Sanitasi Sentra Pangan Jajanan/Kantin yang Aman dan Sehat",
            "source": "Kementerian Kesehatan RI · Repositori resmi",
            "description": "Pedoman higiene dan sanitasi pangan; dapat digunakan sebagai pengantar pengendalian risiko kontaminasi.",
            "url": "https://repository.kemkes.go.id/book/88"
          },
          {
            "label": "Pedoman Penerapan Cara Penanganan Pascapanen/Pengolahan Pangan Hasil Pertanian yang Baik",
            "source": "Kementerian Pertanian · Repositori resmi",
            "description": "Pedoman penerapan jaminan mutu dan keamanan dalam penanganan serta pengolahan pangan hasil pertanian.",
            "url": "https://repository.pertanian.go.id/handle/123456789/14110"
          }
        ],
        "task": "Buat jadwal pembersihan harian untuk satu ruang produksi, termasuk area, alat, metode, pelaksana, dan waktu pemeriksaan.",
        "videoFile": "https://ayosehat.kemkes.go.id/download/hsjj/3a7f9e5ce4d4e7e05b85ffc18956ebc5.mp4",
        "videoCredit": "Ayo Sehat · Kementerian Kesehatan RI (2025)",
        "videoSourceUrl": "https://ayosehat.kemkes.go.id/video-ilm-keamanan-pangan-aman-di-rumah-tangga-format-mp4"
      },
      {
        "title": "Menyusun checklist keamanan pangan",
        "minutes": 24,
        "body": [
          {
            "heading": "Dokumentasi membuat praktik konsisten",
            "text": "Checklist sederhana membantu pekerja memastikan langkah penting dilakukan berulang dengan cara yang sama. Dokumen harus sesuai skala usaha dan prosedur aktual, bukan sekadar formulir untuk disimpan."
          },
          {
            "heading": "Elemen checklist",
            "list": [
              "Kondisi bahan baku dan air.",
              "Kebersihan pekerja dan alat.",
              "Kebersihan ruang dan pengendalian hama.",
              "Pemisahan bahan, produk, dan bahan kimia.",
              "Kondisi kemasan, penyimpanan, dan catatan penyimpangan."
            ]
          }
        ],
        "videoId": "Jk1_cqvgLZk",
        "videoTitle": "Penyuluhan Keamanan Pangan bagi Pelaku Usaha IRTP",
        "resources": [
          {
            "label": "Tangkal Kontaminasi dengan Higiene Sanitasi Pangan",
            "source": "Kementerian Kesehatan RI",
            "description": "Infografik prinsip higiene sanitasi pangan, pemilihan bahan, penyimpanan, pengolahan, dan pengangkutan.",
            "url": "https://kms.kemkes.go.id/contents/1745469088783-InfographicTangkalKontaminasidenganHigieneSanitasiPangan1.pdf"
          },
          {
            "label": "Panduan Aplikasi SPP-IRT",
            "source": "Badan Pengawas Obat dan Makanan (BPOM)",
            "description": "Panduan penggunaan aplikasi SPP-IRT yang terintegrasi dengan OSS.",
            "url": "https://sppirt.pom.go.id/panduan"
          }
        ],
        "task": "Susun checklist keamanan pangan satu halaman dan uji penggunaannya selama satu simulasi proses produksi.",
        "videoCredit": "BPOM Sijunjung (kegiatan penyuluhan, 2026)"
      }
    ],
    "quiz": [
      {
        "q": "Manakah yang termasuk bahaya fisik pada pangan?",
        "options": [
          "Pecahan kaca atau serpihan logam",
          "Bakteri",
          "Residu bahan kimia",
          "Perubahan harga jual"
        ],
        "answer": 0,
        "explanation": "Bahaya fisik berupa benda asing, seperti kaca, logam, atau material lain yang dapat masuk ke produk."
      },
      {
        "q": "Mengapa bahan pembersih harus disimpan terpisah dari bahan pangan?",
        "options": [
          "Agar mudah tertukar",
          "Untuk mencegah kontaminasi kimia",
          "Supaya label produk terlihat",
          "Agar ruang penyimpanan penuh"
        ],
        "answer": 1,
        "explanation": "Pemisahan mencegah bahan kimia mencemari bahan maupun produk pangan."
      },
      {
        "q": "Apa fungsi checklist sanitasi?",
        "options": [
          "Menggantikan semua SOP",
          "Mencatat penjualan",
          "Memastikan langkah kebersihan dilakukan konsisten dan dapat ditelusuri",
          "Menentukan harga produk"
        ],
        "answer": 2,
        "explanation": "Checklist membantu memastikan rutinitas sanitasi dilaksanakan dan dicatat."
      }
    ],
    "assignment": "Buat checklist inspeksi singkat yang memeriksa pekerja, alat, ruang, bahan, dan penyimpanan. Berikan kolom sesuai/tidak sesuai dan tindakan perbaikan."
  },
  {
    "id": "kemasan-label-mutu",
    "title": "Pengemasan, Pelabelan, dan Identitas Produk",
    "category": "lintas",
    "categoryLabel": "Lintas klaster",
    "location": "Materi dasar untuk UMKM dan TEFA",
    "level": "Dasar–Menengah",
    "duration": "65 menit",
    "lessonsCount": 3,
    "description": "Memilih kemasan sesuai karakter produk, membangun identitas produk, dan menyiapkan informasi label yang jelas.",
    "image": "assets/images/kursus-07-kemasan-label.jpg",
    "accent": "clay",
    "lessons": [
      {
        "title": "Fungsi dan pemilihan kemasan",
        "minutes": 20,
        "body": [
          {
            "heading": "Kemasan sebagai pelindung dan informasi",
            "text": "Kemasan melindungi produk selama penyimpanan dan distribusi sekaligus menjadi media informasi bagi konsumen. Pemilihan kemasan perlu mempertimbangkan sifat produk, ketahanan, keamanan bahan kontak pangan, biaya, dan kebutuhan pasar."
          },
          {
            "heading": "Pertimbangan pemilihan",
            "list": [
              "Perlindungan terhadap kelembapan, cahaya, udara, atau kerusakan fisik sesuai kebutuhan produk.",
              "Kemudahan penyimpanan, pengangkutan, dan penggunaan.",
              "Kesesuaian ukuran kemasan dengan target konsumen.",
              "Ketersediaan bahan kemasan dan biaya per unit.",
              "Kemudahan memperoleh kemasan secara konsisten."
            ]
          }
        ],
        "videoId": "uW6sNm4xIko",
        "videoTitle": "Penanganan Pascapanen: Sortasi, Cleaning, Grading, dan Packing pada Tomat",
        "resources": [
          {
            "label": "Pedoman Teknis Pengembangan Rumah Kemasan Hortikultura",
            "source": "Kementerian Pertanian · Repositori resmi",
            "description": "Acuan fasilitas dan penanganan di rumah kemasan/packing house hortikultura.",
            "url": "https://repository.pertanian.go.id/handle/123456789/16978"
          },
          {
            "label": "Post-harvest Management of Horticultural Crops",
            "source": "FAO · Food and Agriculture Organization of the United Nations",
            "description": "Bacaan tentang sortasi, pengemasan, suhu, kelembapan, penyimpanan, dan mutu pascapanen (bahasa Inggris).",
            "url": "https://www.fao.org/4/y5431e/y5431e04.htm"
          }
        ],
        "task": "Bandingkan dua alternatif kemasan untuk satu produk GELORA dari aspek perlindungan, biaya, kemudahan distribusi, dan tampilan.",
        "videoCredit": "Intan Nurpita Sari · Fakultas Pertanian, Universitas Tidar (praktikum, 2021)"
      },
      {
        "title": "Menyusun informasi label",
        "minutes": 20,
        "body": [
          {
            "heading": "Informasi harus jelas dan dapat dipertanggungjawabkan",
            "text": "Label merupakan sumber informasi bagi konsumen. Isi label harus mengikuti ketentuan yang berlaku untuk kategori produk dan jenis perizinannya. Hindari mencantumkan klaim yang belum dapat dibuktikan."
          },
          {
            "heading": "Elemen yang perlu diperiksa",
            "list": [
              "Nama atau identitas produk.",
              "Informasi pelaku usaha dan kontak sesuai ketentuan.",
              "Berat bersih atau isi bersih.",
              "Komposisi, tanggal, kode produksi, dan informasi lain sesuai kategori produk.",
              "Nomor izin atau sertifikasi hanya dicantumkan jika sudah dimiliki dan sesuai ketentuan."
            ]
          }
        ],
        "videoId": "C2kQ7IkhnVg",
        "videoTitle": "MeLabel POL! – Memahami Label Pangan Olahan",
        "resources": [
          {
            "label": "Portal SPP-IRT BPOM",
            "source": "Badan Pengawas Obat dan Makanan (BPOM)",
            "description": "Portal resmi informasi dan layanan SPP-IRT untuk pangan olahan industri rumah tangga.",
            "url": "https://sppirt.pom.go.id/"
          },
          {
            "label": "Panduan Aplikasi SPP-IRT",
            "source": "Badan Pengawas Obat dan Makanan (BPOM)",
            "description": "Panduan penggunaan aplikasi SPP-IRT yang terintegrasi dengan OSS.",
            "url": "https://sppirt.pom.go.id/panduan"
          }
        ],
        "task": "Buat contoh rancangan label produk. Tandai informasi yang sudah tersedia dan informasi yang perlu diverifikasi terhadap ketentuan produk.",
        "videoCredit": "Direktorat Standardisasi Pangan Olahan, BPOM (2025)"
      },
      {
        "title": "Identitas merek dan konsistensi",
        "minutes": 25,
        "body": [
          {
            "heading": "Merek perlu mencerminkan produk",
            "text": "Nama, warna, logo, dan gaya komunikasi sebaiknya mudah dikenali dan sesuai karakter produk. Identitas visual yang konsisten membantu konsumen mengingat produk, tetapi mutu dan pengalaman konsumen tetap menjadi dasar kepercayaan."
          },
          {
            "heading": "Uji rancangan",
            "list": [
              "Pastikan nama mudah dibaca dan diingat.",
              "Tampilkan pembeda produk secara jujur.",
              "Periksa keterbacaan label pada ukuran kemasan sebenarnya.",
              "Minta tanggapan calon konsumen.",
              "Perbaiki rancangan berdasarkan hasil uji."
            ]
          }
        ],
        "videoId": "eKxmVdQjd7Q",
        "videoTitle": "Digital Marketing bagi UMKM",
        "resources": [
          {
            "label": "Minisite Informasi UMKM",
            "source": "Bank Indonesia",
            "description": "Portal informasi pengembangan UMKM, akses pembiayaan, dan sumber daya usaha.",
            "url": "https://www.bi.go.id/id/umkm/Default.aspx"
          },
          {
            "label": "Portal SPP-IRT BPOM",
            "source": "Badan Pengawas Obat dan Makanan (BPOM)",
            "description": "Portal resmi informasi dan layanan SPP-IRT untuk pangan olahan industri rumah tangga.",
            "url": "https://sppirt.pom.go.id/"
          }
        ],
        "task": "Buat satu lembar konsep identitas produk yang berisi nama, target konsumen, keunggulan yang dapat dibuktikan, dan sketsa label.",
        "videoCredit": "BRIN Indonesia · Bimbingan Teknis DRID (2023)"
      }
    ],
    "quiz": [
      {
        "q": "Apa prinsip utama dalam memilih kemasan?",
        "options": [
          "Memilih kemasan paling mahal",
          "Menyesuaikan kemasan dengan karakter produk dan kebutuhan distribusi",
          "Menggunakan satu jenis kemasan untuk seluruh produk",
          "Mendahulukan warna daripada perlindungan produk"
        ],
        "answer": 1,
        "explanation": "Kemasan perlu melindungi produk dan sesuai kebutuhan penyimpanan, distribusi, serta pasar."
      },
      {
        "q": "Bagaimana mencantumkan klaim pada label?",
        "options": [
          "Boleh mencantumkan klaim apa pun",
          "Mengikuti tren media sosial",
          "Hanya mencantumkan klaim yang dapat dibuktikan dan sesuai ketentuan",
          "Tidak perlu memeriksa kebenarannya"
        ],
        "answer": 2,
        "explanation": "Klaim harus benar, dapat dibuktikan, dan mematuhi aturan yang berlaku."
      },
      {
        "q": "Apa manfaat konsistensi identitas produk?",
        "options": [
          "Membantu produk dikenali dan diingat konsumen",
          "Menjamin produk selalu laku",
          "Menghilangkan kebutuhan menjaga mutu",
          "Menggantikan izin usaha"
        ],
        "answer": 0,
        "explanation": "Identitas yang konsisten memperkuat pengenalan produk, tetapi tidak menggantikan mutu maupun persyaratan usaha."
      }
    ],
    "assignment": "Buat mock-up label sederhana untuk satu produk lokal. Sertakan daftar elemen label yang sudah pasti, yang masih perlu diuji, dan yang membutuhkan pemeriksaan regulasi."
  },
  {
    "id": "wirausaha-agroindustri",
    "title": "Kewirausahaan Agroindustri dan Akses Pasar",
    "category": "lintas",
    "categoryLabel": "Lintas klaster",
    "location": "BLK Klampok · Pendampingan usaha dan mitra",
    "level": "Dasar–Menengah",
    "duration": "85 menit",
    "lessonsCount": 3,
    "description": "Menyusun model usaha sederhana, menghitung biaya dan harga, memahami konsumen, serta menyiapkan pemasaran dan kemitraan.",
    "image": "assets/images/kursus-08-wirausaha-agroindustri.jpg",
    "accent": "tea",
    "lessons": [
      {
        "title": "Mengenali konsumen dan nilai produk",
        "minutes": 25,
        "body": [
          {
            "heading": "Mulai dari kebutuhan konsumen",
            "text": "Usaha yang baik menawarkan solusi atau manfaat yang dibutuhkan konsumen. Pelaku usaha perlu mengenali siapa pembeli, kapan mereka membeli, apa yang mereka nilai, dan apa yang membuat produk berbeda."
          },
          {
            "heading": "Pertanyaan untuk validasi pasar",
            "list": [
              "Siapa calon konsumen utama?",
              "Masalah atau kebutuhan apa yang dihadapi?",
              "Produk seperti apa yang dicari?",
              "Di mana konsumen biasa membeli?",
              "Apa alternatif produk pesaing dan keunggulan yang bisa dibuktikan?"
            ]
          }
        ],
        "videoId": "eKxmVdQjd7Q",
        "videoTitle": "Digital Marketing bagi UMKM",
        "resources": [
          {
            "label": "Minisite Informasi UMKM",
            "source": "Bank Indonesia",
            "description": "Portal informasi pengembangan UMKM, akses pembiayaan, dan sumber daya usaha.",
            "url": "https://www.bi.go.id/id/umkm/Default.aspx"
          },
          {
            "label": "Panduan dan Video SIAPIK",
            "source": "Bank Indonesia · Knowledge Base",
            "description": "Tautan panduan literasi, petunjuk teknis, dan video penggunaan aplikasi pencatatan keuangan SIAPIK.",
            "url": "https://bicara131.bi.go.id/knowledgebase/article/KA-01185/en-us"
          }
        ],
        "task": "Wawancarai minimal tiga calon konsumen. Catat kebutuhan, kisaran harga yang dianggap wajar, dan masukan terhadap konsep produk.",
        "videoCredit": "BRIN Indonesia · Bimbingan Teknis DRID (2023)"
      },
      {
        "title": "Biaya produksi dan harga jual",
        "minutes": 30,
        "body": [
          {
            "heading": "Pisahkan komponen biaya",
            "text": "Perhitungan biaya membantu pelaku usaha memahami kebutuhan modal dan batas harga yang dapat diterima. Catat biaya bahan baku, kemasan, tenaga kerja, energi, transportasi, penyusutan alat, dan biaya lain yang relevan sesuai skala usaha."
          },
          {
            "heading": "Langkah sederhana",
            "list": [
              "Tentukan satuan produk dan ukuran batch.",
              "Catat seluruh bahan dan jumlah yang digunakan.",
              "Hitung biaya kemasan dan tenaga kerja.",
              "Masukkan biaya energi, distribusi, serta biaya pendukung.",
              "Bagi total biaya dengan jumlah produk layak jual untuk memperoleh biaya per unit.",
              "Bandingkan harga jual dengan biaya dan harga pasar."
            ]
          },
          {
            "heading": "Jangan keliru membaca pendapatan",
            "text": "Omzet adalah total penjualan, bukan keuntungan bersih. Keuntungan perlu dihitung setelah biaya yang relevan diperhitungkan."
          }
        ],
        "videoId": "HHu46cOwr5s",
        "videoTitle": "Cara Menghitung HPP Makanan dan Minuman untuk UMKM",
        "resources": [
          {
            "label": "Panduan dan Video SIAPIK",
            "source": "Bank Indonesia · Knowledge Base",
            "description": "Tautan panduan literasi, petunjuk teknis, dan video penggunaan aplikasi pencatatan keuangan SIAPIK.",
            "url": "https://bicara131.bi.go.id/knowledgebase/article/KA-01185/en-us"
          },
          {
            "label": "Minisite Informasi UMKM",
            "source": "Bank Indonesia",
            "description": "Portal informasi pengembangan UMKM, akses pembiayaan, dan sumber daya usaha.",
            "url": "https://www.bi.go.id/id/umkm/Default.aspx"
          }
        ],
        "task": "Susun tabel biaya produksi satu batch. Hitung biaya per unit berdasarkan jumlah produk yang benar-benar layak dijual.",
        "videoCredit": "KalKuliner Indonesia (2025) · materi contoh, bukan pedoman resmi"
      },
      {
        "title": "Pemasaran, kemitraan, dan rencana usaha",
        "minutes": 30,
        "body": [
          {
            "heading": "Bangun saluran penjualan",
            "text": "Pemasaran dapat dilakukan melalui penjualan langsung, toko, pameran, reseller, kanal digital, atau kerja sama dengan pembeli institusi. Pilihan saluran perlu disesuaikan dengan kapasitas produksi, margin, logistik, dan karakter konsumen."
          },
          {
            "heading": "Rencana tindak lanjut",
            "list": [
              "Pilih satu segmen konsumen dan saluran penjualan prioritas.",
              "Susun foto, deskripsi, dan informasi produk yang jujur.",
              "Siapkan catatan stok, pesanan, dan keluhan.",
              "Identifikasi mitra pemasok, pengolah, dan pembeli.",
              "Tetapkan target uji pasar dan jadwal evaluasi."
            ]
          }
        ],
        "videoId": "8o5cReMdJcU",
        "videoTitle": "Pengenalan SI APIK untuk Pencatatan Keuangan UMKM",
        "resources": [
          {
            "label": "Panduan dan Video SIAPIK",
            "source": "Bank Indonesia · Knowledge Base",
            "description": "Tautan panduan literasi, petunjuk teknis, dan video penggunaan aplikasi pencatatan keuangan SIAPIK.",
            "url": "https://bicara131.bi.go.id/knowledgebase/article/KA-01185/en-us"
          },
          {
            "label": "Minisite Informasi UMKM",
            "source": "Bank Indonesia",
            "description": "Portal informasi pengembangan UMKM, akses pembiayaan, dan sumber daya usaha.",
            "url": "https://www.bi.go.id/id/umkm/Default.aspx"
          }
        ],
        "task": "Buat rencana usaha satu halaman yang berisi produk, konsumen, proses, biaya utama, harga, saluran pemasaran, mitra, dan target uji pasar.",
        "videoCredit": "Monalisa TV Channel (liputan pemanfaatan SI APIK, 2024)"
      }
    ],
    "quiz": [
      {
        "q": "Apa yang sebaiknya dilakukan sebelum menetapkan produk untuk pasar?",
        "options": [
          "Langsung membeli alat",
          "Mengenali kebutuhan calon konsumen dan menguji gagasan produk",
          "Membuat stok sebanyak mungkin",
          "Menetapkan harga tanpa menghitung biaya"
        ],
        "answer": 1,
        "explanation": "Validasi konsumen membantu memastikan gagasan produk sesuai kebutuhan pasar."
      },
      {
        "q": "Omzet berbeda dari keuntungan karena ...",
        "options": [
          "Omzet sudah dikurangi semua biaya",
          "Keuntungan hanya menghitung jumlah kemasan",
          "Omzet adalah penjualan kotor, sedangkan keuntungan memperhitungkan biaya",
          "Keduanya selalu sama"
        ],
        "answer": 2,
        "explanation": "Keuntungan dihitung setelah biaya yang relevan dikurangkan dari pendapatan."
      },
      {
        "q": "Apa pertimbangan utama memilih saluran pemasaran?",
        "options": [
          "Saluran yang sedang viral saja",
          "Kapasitas produksi, margin, logistik, dan karakter konsumen",
          "Jumlah pengikut akun saja",
          "Lokasi usaha tanpa memperhatikan pembeli"
        ],
        "answer": 1,
        "explanation": "Saluran pemasaran harus sesuai kemampuan usaha dan pola belanja konsumen."
      }
    ],
    "assignment": "Buat rencana usaha satu halaman untuk produk berbasis potensi lokal Banjarnegara. Sertakan hasil validasi konsumen, perhitungan biaya per unit, harga, target pasar, dan rencana uji penjualan."
  }
];
