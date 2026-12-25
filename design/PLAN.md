# Revamp portofolio Eka Risyana

Asumsi awal — pembaca utama adalah perekrut dan calon rekan kerja. Pertahankan bahasa Inggris. Dalam layar pertama, pembaca harus bisa mengenali peran Eka, spesialisasi Vue, dan cara melihat proyek atau menghubungi Eka.

Jalankan npm run docs:dev pada port 5173 dan buka design/index.html di browser. Tombol A/B/C mengganti rancangan beranda. Tautan internal menuju situs lokal yang ada.

## Pilihan

- A Editorial — latar krem #f8f5eb, hijau #146048, judul Georgia dan teks sans-serif. Prioritaskan karya dan email. Pada ponsel, letakkan ilustrasi setelah tombol. Rekomendasi awal karena bio saat ini cukup untuk mendukung desain ini.
- B Engineering — latar #10151d, aksen #abf7c8, label monospace. Prioritaskan GitHub dan konteks teknis. Panel pekerjaan mengulang sebagian bio sampai tersedia studi kasus yang boleh dipublikasikan.
- C Explorer — latar #f4f5ff dan biru #373ada. Tiga kartu menjadi satu kolom di ponsel. Cocok jika pengunjung sudah tahu bagian mana yang dicari.

## Urutan pengerjaan

1. Pilih desain dan tinjau teks. Konfirmasi status pekerjaan, durasi, dan proyek yang boleh ditonjolkan. Gunakan data yang sudah ada tanpa menambah klaim hasil.
2. Buat komponen beranda Vue di docs/components dan daftarkan di docs/.vitepress/theme/index.ts. Gunakan layout khusus di docs/index.md. Pertahankan navigasi VitePress tanpa header ganda. Atur warna, jarak, tipografi, fokus keyboard, dan tema gelap di theme/style.css.
3. Di bawah pratinjau beranda, tampilkan maksimal dua proyek pilihan dengan nama, deskripsi, teknologi dan tautan yang tersedia. Pakai satu sumber data Firebase bersama MyPortfolio.vue. Sediakan status memuat, kosong, gagal dan coba lagi. Lepas listener saat komponen ditutup. Pastikan bio dan kontak tetap tersedia tanpa Firebase.
4. Selaraskan /portfolio, /skills dan /work-experience dengan desain terpilih. Gunakan kembali data riwayat kerja untuk ringkasan beranda. Pertahankan URL dan tautan GitHub.
5. Uji pada lebar 360, 768 dan 1440 piksel, mode terang/gelap, keyboard, kontras AA dan reduced motion. Cek tautan email, proyek, GitHub dan data Firebase. Jalankan npm run docs:build dan npm run docs:preview sebelum publikasi.
