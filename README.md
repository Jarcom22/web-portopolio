# Portofolio Web — Software Engineer & Web Developer

Situs web portofolio pribadi dengan desain **hangat & kreatif** menggunakan **HTML, CSS, dan JavaScript murni** (tanpa dependensi build atau framework).

## Struktur Berkas

- `index.html` — Struktur semantik halaman utama, bagian Hero, Karya, Tentang, Keahlian, Prinsip Kerja, Kontak, dan Modal detail proyek.
- `styles.css` — Tema visual kertas hangat (terang & gelap), tipografi ekspresif (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`), dan layout responsif.
- `script.js` — Data proyek, pengalih tab kode di Hero, filter kategori karya, modal studi kasus, salin email, tema gelap/terang, dan validasi formulir kontak.
- `favicon.svg` — Ikon tab browser bergaya monogram.

## Cara Menjalankan

1. **Langsung di Browser**: Klik dua kali berkas `index.html` untuk membukanya langsung.
2. **Atau lewat Server Lokal** (opsional):
   ```powershell
   python -m http.server 8080
   ```
   Lalu buka `http://localhost:8080`.

## Cara Mengubah Data Menjadi Milik Anda

1. **Nama, Bio, Pengalaman, & Keahlian**: Edit teks placeholder (`Raka Pratama`, `halo@rakapratama.dev`, dan riwayat pengalaman) di `index.html`.
2. **Daftar Proyek & Ringkasan Kode**: Ubah objek `PROFIL_KODE` dan array `PROYEK` di bagian atas berkas `script.js`.
3. **Formulir Kontak Aktif**: Untuk menerima pesan ke email Anda secara nyata, tambahkan atribut `action="https://formspree.io/f/ID_ANDA"` pada tag `<form>` atau hubungkan ke layanan seperti EmailJS/Web3Forms.
