FOLDER VIDEO AKADEMI GELORA

Tambahkan video praktik berbentuk MP4 ke folder ini. Contoh nama file:
- horti-sortasi-grading.mp4
- kopi-pengeringan.mp4
- teh-pengolahan-bedana.mp4
- higiene-sanitasi.mp4

Kemudian buka assets/js/courses.js. Pada modul terkait, isi properti videoFile:
videoFile: 'assets/videos/horti-sortasi-grading.mp4',
videoId: null,

Atau untuk video YouTube, isi videoId dengan bagian ID dari URL:
https://www.youtube.com/watch?v=VIDEO_ID
menjadi:
videoId: 'VIDEO_ID',
videoFile: null,

Untuk mengganti video referensi yang sudah terpasang, ubah nilai videoId pada modul terkait.
Gunakan video milik sendiri, video yang memiliki izin untuk ditayangkan, atau video publik yang memang dapat di-embed. Jangan mengunggah ulang video milik pihak lain tanpa izin.
