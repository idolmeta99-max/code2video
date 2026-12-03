# Code2Video

Render scene Three.js menjadi video stok langsung di browser (Chrome/Edge desktop).

## Deploy ke Vercel
1. Upload folder ini ke repo GitHub, lalu Import di vercel.com (Framework: "Other", tanpa build command).
   Atau pakai CLI: `npx vercel` di dalam folder ini.
2. Selesai. Ini situs statis, tidak butuh server.

## Coba lokal
`npx serve .` lalu buka http://localhost:3000 (jangan buka index.html langsung via file://).

## Aturan kode
Kode menerima `THREE, renderer, scene, camera, W, H, params` dan wajib
`return (t) => { ... }` dengan t = 0..1 sepanjang video. Jangan pakai waktu
nyata (Date.now, Clock, requestAnimationFrame), supaya hasil render presisi.

## Format output
- MP4 H.264: tanpa alpha, latar warna pilihan.
- WebM VP9 + alpha: hanya jika browser mendukung encode alpha.
- PNG sequence + alpha: selalu bisa (Chrome/Edge). Ubah ke ProRes 4444:
  ffmpeg -framerate 30 -i frame_%05d.png -c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le -alpha_bits 16 output.mov

Tambah preset sendiri di `presets.js`.

## Metadata tertanam
- MP4: judul, deskripsi, dan keyword langsung tertanam di file (XMP Adobe dc:title / dc:description /
  dc:subject + tag QuickTime title/comment). Terbaca di Adobe Bridge, Premiere, exiftool, Windows/macOS.
- PNG sequence: ikut terunduh file .xmp dan _buat_mov.txt berisi 2 perintah:
  ffmpeg (bikin ProRes 4444 + title/comment) lalu exiftool (menanam XMP ke .mov).
- WebM: metadata hanya lewat CSV.

## Metadata Adobe Stock (CSV)
Setiap render otomatis mengunduh `<nama>_metadata.csv` (Filename, Title, Keywords, Category, Releases).
Semua render juga dikumpulkan di "CSV batch", jadi satu CSV bisa diunggah untuk banyak video sekaligus
di Adobe Stock Contributor (Upload CSV). Nama file di CSV harus sama persis dengan file yang diunggah.
Untuk PNG sequence, CSV memakai nama .mov: beri nama hasil ProRes Anda sama dengan nama itu.
Matikan "Tag teknis otomatis" kalau animasi Anda tidak loop.
Metadata per preset diatur di `META` dalam presets.js.

## Addons (bloom, teks 3D, GLB, SVG, garis tebal)
Di dalam kode tersedia `ADDONS` dan `loadFont`:
  const { EffectComposer, RenderPass, UnrealBloomPass, OutputPass, ShaderPass, AfterimagePass, BokehPass,
          FXAAShader, RGBShiftShader, GLTFLoader, SVGLoader, FontLoader, Font, TextGeometry,
          RoomEnvironment, Line2, LineMaterial, LineGeometry, SimplexNoise, ImprovedNoise,
          BufferGeometryUtils } = ADDONS;
  const font = await loadFont('sans');   // atau 'mono' (DejaVu Bold, bebas dipakai komersial)
Pakai post-processing (bloom dll): return { composer, update: (t) => {...} }
Model/gambar sendiri: taruh di folder assets/ di repo, lalu muat dengan 'assets/nama.glb'.
