# Layar Film

Website katalog film multi-halaman yang dibuat dengan React, Vite, dan React Router.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal.

## Halaman dan fitur

- Beranda dengan pilihan film unggulan.
- Koleksi enam film dengan pencarian judul/sutradara dan filter genre.
- Halaman detail film dinamis di `/movies/:id`.
- Halaman Tentang.
- Halaman 404 untuk URL yang tidak tersedia.
- Navbar `NavLink` dengan indikator halaman aktif serta layout bersama.
- Tombol kembali pada detail menggunakan `useNavigate`.
- `useEffect` pada beranda untuk memperbarui judul tab browser.
