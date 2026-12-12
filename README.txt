GELORA BANJARNEGARA — WEBSITE + AKADEMI GELORA

ISI PAKET
- index.html                     Halaman utama profil program GELORA.
- akademi.html                   Halaman katalog dan ruang belajar online.
- assets/images/                 Ilustrasi visual website yang dapat diganti dengan foto.
- assets/js/courses.js           Data kursus, modul, materi ringkas, video, referensi, dan pertanyaan kuis.
- assets/js/akademi.js           Fungsi katalog, pencarian, progres, player, kuis, dan unduh lembar kerja.
- assets/videos/README.txt       Petunjuk menambahkan video pembelajaran milik GELORA.

CARA MEMBUKA DI VS CODE
1. Ekstrak ZIP ke satu folder.
2. Buka folder GELORA_Website di VS Code.
3. Buka index.html atau akademi.html di browser. Bisa memakai ekstensi Live Server.
4. Dari halaman utama, klik menu "Akademi Online" atau tombol "Belajar Online". Akademi dibuka pada tab baru agar tidak terjebak pada tampilan sematan/preview yang membatasi navigasi.
5. Untuk pengujian lokal, jalankan Live Server dari VS Code pada index.html. Hindari membuka file HTML dari preview yang tidak mendukung navigasi ke halaman lokal lain.

FITUR AKADEMI GELORA
- Katalog 8 kursus pengantar yang dikelompokkan menjadi Hortikultura, Kopi, Teh, dan Lintas Klaster.
- Pencarian kursus dan filter klaster; ketika klaster dipilih, hanya kursus pada kategori tersebut yang ditampilkan. Tombol filter diikat langsung ke fungsi katalog dan ringkasan jumlah kursus diperbarui.
- Panel jalur belajar: tombol "Mulai jalur" menampilkan urutan kursus yang disarankan, lalu peserta dapat membuka setiap kursus dari panel tersebut atau memulai kursus pertama. Tombol jalur diikat langsung ke fungsi panel.
- Modul pembelajaran dengan pemutar video YouTube atau video MP4 lokal.
- Ringkasan materi, bahan bacaan eksternal, dan tautan sumber.
- Kuis pilihan ganda dengan penilaian otomatis dan pembahasan jawaban.
- Tombol tandai modul selesai, progres per kursus, dan fitur lanjutkan belajar.
- Simpan kursus ke daftar favorit.
- Unduh lembar kerja praktik dalam format TXT.
- Seluruh 25 modul sudah diisi video referensi dari YouTube atau MP4 resmi Kementerian Kesehatan. Jika video eksternal tidak dapat disematkan, tersedia tautan untuk membukanya di sumber asli.
- Semua 25 modul sudah dilengkapi tautan bahan bacaan yang mengarah ke repositori Kementerian Pertanian, Kementerian Kesehatan, BPOM, Bank Indonesia, FAO, atau Cyber Extension.

CARA MENAMBAHKAN / MENGGANTI VIDEO
A. Menggunakan video YouTube
1. Buka assets/js/courses.js.
2. Cari kursus dan modul yang akan diberi video.
3. Isi videoId dengan ID dari URL YouTube. Contoh URL:
   https://www.youtube.com/watch?v=AbCdEf12345
   ID videonya adalah AbCdEf12345.
4. Isi videoTitle dan videoCredit untuk keterangan video. Tautan sumber video akan otomatis dibuat dari ID YouTube. Video eksternal disematkan jika pemilik mengizinkan pemutaran di situs lain; bila tidak, gunakan tautan "Buka sumber video" di bawah player.

B. Menggunakan video lokal milik GELORA
1. Simpan video MP4 di assets/videos/. Contoh: assets/videos/praktik-sortasi-batur.mp4.
2. Buka assets/js/courses.js.
3. Pada modul yang sesuai, tambahkan:
   videoFile: 'assets/videos/praktik-sortasi-batur.mp4',
   videoId: null,
4. Simpan dan refresh website.

Gunakan video yang dimiliki GELORA atau yang izin penayangannya jelas. Jangan mengunggah ulang video milik pihak lain tanpa izin.

CARA MENAMBAH KURSUS
1. Buka assets/js/courses.js.
2. Tambahkan objek kursus baru di dalam array window.GELORA_COURSES.
3. Setiap kursus membutuhkan id, title, category, categoryLabel, location, level, duration, description, image, lessons, quiz, dan assignment.
4. Setiap modul (lessons) membutuhkan title, minutes, body, serta task. Video dan resources bersifat opsional.
5. Untuk kuis, isi q, options, answer (nomor opsi dimulai dari 0), dan explanation.
6. Pastikan id kursus berbeda dari kursus lainnya.

CARA MENGEDIT MATERI / BACAAN
- Semua isi materi ringkas, video, kuis, dan bacaan ada di assets/js/courses.js.
- Tambahkan atau ubah bagian body untuk materi.
- Tambahkan bacaan di resources dengan properti label, source, description, dan url.
- Prioritaskan tautan resmi yang dapat dibuka tanpa akun. Gunakan laman repositori atau laman dokumen pemilik sumber; hindari tautan LMS yang meminta login apabila kursus ditujukan untuk publik.
- Tautan bacaan tampil sebagai kartu yang dapat diklik dan dibuka pada tab baru.
- Tinjau isi teknis bersama instruktur/ahli sebelum dipakai sebagai kurikulum resmi.

PENYIMPANAN PROGRES
- Progres belajar tersimpan pada localStorage browser di perangkat yang sedang digunakan.
- Data tidak tersinkron ke perangkat lain atau akun peserta lain.
- Untuk sistem operasional multi-pengguna diperlukan backend, sistem login, database, penyimpanan video, panel admin, dan pengelolaan data peserta.
- Hasil kuis saat ini hanya penilaian latihan. Tidak menerbitkan sertifikat resmi atau sertifikat kompetensi BNSP.

MODEL PELAKSANAAN YANG DISARANKAN
1. Online: peserta membaca materi, menonton video, dan mengerjakan kuis persiapan.
2. Tatap muka/praktik: peserta mengikuti demonstrasi dan praktik terarah di BLK Klampok, simpul pelatihan, atau TEFA sesuai klaster.
3. Portofolio: peserta menyusun lembar kerja, catatan proses, dan hasil praktik.
4. Asesmen formal: uji kompetensi dilaksanakan terpisah mengikuti skema dan ketentuan LSP/BNSP yang berwenang.

SUMBER REFERENSI UTAMA YANG DITANAMKAN
- Kementerian Pertanian, Cara Penanganan Pascapanen Hortikultura yang Baik: https://repository.pertanian.go.id/handle/123456789/11212
- FAO, Post-harvest Management of Horticultural Crops: https://www.fao.org/4/y5431e/y5431e04.htm
- Kementerian Pertanian, Teknologi Pengolahan Kopi: https://repository.pertanian.go.id/handle/123456789/15488
- Kementerian Pertanian, Budidaya dan Pascapanen Teh: https://repository.pertanian.go.id/handle/123456789/21053
- Kementerian Pertanian, Pengolahan Teh Hijau (Cyber Extension): https://cybext.id/detail/materi/pengolahan-teh-hijau
- Kementerian Kesehatan, Pedoman Higiene Sanitasi Pangan: https://repository.kemkes.go.id/book/88
- BPOM, Portal SPP-IRT dan panduan: https://sppirt.pom.go.id/ dan https://sppirt.pom.go.id/panduan
- Bank Indonesia, Panduan dan video SIAPIK: https://bicara131.bi.go.id/knowledgebase/article/KA-01185/en-us
- Bank Indonesia, Minisite Informasi UMKM: https://www.bi.go.id/id/umkm/Default.aspx

CATATAN PENTING
Website ini merupakan prototipe front-end untuk perencanaan dan demonstrasi fitur. Materi kursus adalah draft pengantar, bukan kurikulum resmi atau standar kompetensi final. Sebelum dipakai operasional, konten perlu divalidasi oleh instruktur, mitra industri, dan instansi yang berwenang. Informasi kelas, jadwal, kuota, pendaftaran, akun, forum, pengumpulan tugas, dan penerbitan sertifikat belum terhubung ke backend.

MENGUNGGAH KE GITHUB PAGES
1. Buat repository GitHub baru.
2. Unggah SELURUH folder website: index.html, akademi.html, dan seluruh folder assets.
3. Buka Settings > Pages.
4. Pilih Deploy from a branch, branch main, folder /(root), lalu Save.
5. Setelah diterbitkan, halaman utama tersedia di alamat repository Pages dan Akademi dibuka melalui alamat yang sama diikuti /akademi.html. Tautan di dalam website menggunakan alamat relatif agar bisa bekerja pada repository Pages dengan nama proyek.
6. Jangan hanya mengunggah index.html. Folder assets diperlukan agar gambar, script, video, dan data kursus dapat terbaca.
7. Jika perubahan katalog belum tampak setelah unggah, pastikan file assets/js/akademi.js dan assets/js/courses.js ikut diperbarui. Kemudian lakukan hard refresh (Ctrl + Shift + R) atau buka situs di jendela incognito. Versi script diberi parameter cache-busting agar browser mengambil file terbaru.


CATATAN PEMUTAR VIDEO YOUTUBE (ERROR 153)
-----------------------------------------
Akademi menggunakan pemutar resmi YouTube. Pemutar tertanam memerlukan HTTP Referer
agar YouTube dapat mengenali halaman GELORA. Pengaturan Referrer-Policy di halaman
dan atribut referrerpolicy pada iframe sudah diatur ke strict-origin-when-cross-origin.
Tautan dari halaman utama menuju Akademi juga tidak menggunakan rel="noreferrer".

PENTING SAAT MEMBUKA WEBSITE:
- Untuk pengujian lokal, jalankan melalui server lokal (misalnya VS Code Live Server).
- Jangan menguji video dengan membuka akademi.html langsung melalui alamat file:///...
  karena skema file tidak memberikan HTTP Referer yang dibutuhkan pemutar YouTube.
- Pada GitHub Pages, buka website melalui alamat https://...github.io/... dan lakukan
  hard refresh (Ctrl + Shift + R) setelah mengunggah versi terbaru.
- Jika satu video masih tidak dapat diputar setelah perbaikan ini, pemilik video mungkin
  menonaktifkan penyematan. Gunakan tautan "Buka sumber video" yang disediakan di bawah player.

Dokumentasi resmi YouTube:
https://developers.google.com/youtube/terms/required-minimum-functionality
https://developers.google.com/youtube/iframe_api_reference
