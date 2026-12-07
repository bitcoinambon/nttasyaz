# nttasyaz — Instagram Profile Clone

Rebuild statis halaman profil Instagram [@nttasyaz](https://www.instagram.com/nttasyaz/) menggunakan **React 18 (JavaScript)** + **Vite 6**.

Tampilan didesain agar identik dengan halaman aslinya pada viewport desktop 1440px, lalu diukur ulang piksel demi piksel terhadap tangkapan layar referensi.

## Menjalankan

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # hasil produksi di dist/
npm run preview  # pratinjau hasil build
```

## Struktur

```
src/
  App.jsx        # markup halaman: nav, header profil, highlights, tab, grid foto, footer
  icons.jsx      # SVG yang diambil dari halaman asli (logo, ikon tab, link, carousel)
  styles.css     # seluruh tata letak & tipografi desktop + fallback mobile
  main.jsx
public/assets/   # foto profil, highlight, dan 12 foto grid
```

## Catatan akurasi

- Geometri diukur langsung dari halaman asli melalui Chrome DevTools Protocol.
- Pada 1440px, selisih piksel di luar area 12 foto grid sebesar **13 piksel dari 3,8 juta piksel** (≈0,000%).
- Sisa selisih berada di dalam foto (perbedaan rasterisasi/kompresi JPEG), bukan pada tata letak.

## Kepemilikan aset

Semua foto di `public/assets/` adalah milik pemilik akun **@nttasyaz**. Aset disertakan hanya untuk keperluan rebuild profil pribadi ini; jangan digunakan ulang untuk keperluan lain tanpa izin pemiliknya.
