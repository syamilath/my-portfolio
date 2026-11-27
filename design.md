# DESIGN.md — SATHALLA. Portfolio Design System

> **Single source of truth** untuk seluruh komponen di `src/components/` dan styling di `src/app/globals.css`.  
> Dokumen ini mengunci identitas visual, token warna, tipografi, ritme layout, gerak (motion), serta aturan **anti-AI-slop** agar setiap perubahan UI tetap konsisten, tajam, dan terasa seperti karya engineer sungguhan — bukan template generik.

---

## 1. Design Read & Identity

- **Design Read:** Developer & Cybersecurity Portfolio untuk recruiter teknis, juri/rekan kompetisi CTF, dan kolaborator proyek — menggunakan bahasa visual **dark-first, presisi teknis, dan restrained editorial** di atas Next.js + Tailwind CSS v4 + Geist + Motion.
- **Persona:** Syamil Athalla Rahman (`SATHALLA.`) — Cybersecurity Enthusiast & Software Developer (SMKN 1 Cibinong, NEVTIK).
- **Calibration Dials:**
  - `DESIGN_VARIANCE`: **6 / 10** — Terstruktur dan mudah dipindai recruiter, tetapi tidak serba-center monoton.
  - `MOTION_INTENSITY`: **5 / 10** — Gerak fungsional dan bermakna (transisi state, reveal ringan, feedback taktil), tanpa gimmick yang mengganggu bacaan.
  - `VISUAL_DENSITY`: **4 / 10** — Lega, fokus pada karya nyata (proyek, sertifikat, rekam jejak), tanpa teks basa-basi.

---

## 2. Color System (Dark-First & Color Consistency Lock)

Halaman ini **terkunci pada 1 tema gelap (Dark Mode Only)** di seluruh section. Tidak boleh ada section yang tiba-tiba berganti ke tema terang, dan tidak boleh mencampur skala abu-abu hangat (`stone`) dengan dingin (`slate`/`zinc`). Gunakan **Neutral Zinc** + **1 Warna Aksen Utama (Copper / Burnished Amber `#C3874C`)**.

### Semantic Tokens (Wajib di `src/app/globals.css`)
Ganti hardcoded hex (`#0D0D0D`, `bg-black`, `#C3874C`, `text-amber-600`, dll.) dengan token berikut:

| Token | Value | Penggunaan |
|---|---|---|
| `--bg-canvas` | `#09090B` (`zinc-950`) | Latar utama halaman (`body`, `<main>`) |
| `--bg-surface` | `#111114` | Permukaan card, modal, panel section bergantian |
| `--bg-elevated` | `#18181B` (`zinc-900`) | Input form, footer, elemen terangkat |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Garis pemisah section, divider, border card default |
| `--border-strong` | `rgba(255, 255, 255, 0.16)` | Border hover, elemen aktif, glass edge |
| `--text-primary` | `#FAFAFA` (`zinc-50`) | Heading utama, teks konten penting |
| `--text-secondary` | `#A1A1AA` (`zinc-400`) | Deskripsi, body copy, subtitle |
| `--text-muted` | `#71717A` (`zinc-500`) | Metadata, copyright, helper text |
| `--accent` | `#C3874C` | Aksen tunggal (CTA utama, active state, indikator) |
| `--accent-hover` | `#D49A60` | Hover state tombol/link aksen |
| `--accent-muted` | `rgba(195, 135, 76, 0.14)` | Tint badge, focus ring, highlight halus |
| `--status-success` | `#22C55E` | Feedback sukses (form terkirim) |
| `--status-error` | `#F43F5E` | Feedback error validasi / API |

### Aturan Warna
1. **Satu aksen saja (`#C3874C`)**: Dilarang menambah gradien ungu/biru neon ("AI purple glow"), cyan random, atau `text-amber-600` yang bentrok.
2. **Kontras WCAG AA wajib**:
   - Teks di atas tombol `--accent` (`#C3874C`) gunakan `#09090B` (gelap, kontras tinggi) atau pastikan kontras ≥ 4.5:1 — hindari teks putih tipis di atas copper terang.
   - Input form wajib memakai `--text-primary` (`#FAFAFA`) untuk nilai input dan `--text-muted` (`#71717A`) untuk placeholder — **jangan** samakan warna placeholder dengan teks input (`#C3874C` untuk keduanya bikin form susah dibaca).
3. **Variasi latar antar section**: Gunakan selang-seling halus antara `--bg-canvas` (`#09090B`) dan `--bg-surface` (`#111114`) dengan `border-t border-white/8` — jangan tempel semua section dengan `bg-black` mentah dan negative margin.

---

## 3. Typography System

`src/app/layout.js` sudah memuat **Geist** (`--font-geist-sans`) dan **Geist Mono** (`--font-geist-mono`). Wajib sambungkan keduanya di `src/app/globals.css` (hapus `--font-roboto` yang tidak terdefinisi).

| Role | Font | Size & Leading | Tracking | Penggunaan |
|---|---|---|---|---|
| **Display / Hero H1** | `Geist` (`700`) | `text-4xl md:text-6xl leading-[1.08]` | `tracking-tight` | Nama / headline utama Hero (maks. 2 baris) |
| **Section Heading (H2)** | `Geist` (`700`) | `text-3xl md:text-4xl leading-tight` | `tracking-tight` | Judul setiap section |
| **Card / Item Title (H3)** | `Geist` (`600`) | `text-lg md:text-xl leading-snug` | `tracking-tight` | Judul proyek, pengalaman, sertifikat |
| **Body Copy** | `Geist` (`400`) | `text-sm md:text-base leading-relaxed` | `normal` | Paragraf deskripsi (`max-w-[65ch]`) |
| **Technical Meta / Tags** | `Geist Mono` (`500`) | `text-xs leading-none` | `tracking-wider` | Tanggal, tech stack, nomor urut (`01 / 18`), kategori |

### Aturan Tipografi
- **Jangan pakai serif** kecuali ada kebutuhan editorial khusus.
- **Jangan pakai `TextType` / typewriter effect pada paragraf panjang** (seperti di `About.jsx`): mengganggu kecepatan baca. Jika ingin efek ketik, batasi hanya untuk 1 frase pendek (≤ 5 kata).
- **Eyebrow Restraint (Anti-Template)**: Label kecil uppercase di atas H2 (`EXPERTISE`, `GET IN TOUCH`) maksimal dipakai di **2 section saja** dalam satu halaman — tidak perlu menaruh eyebrow di atas setiap section.

---

## 4. Spacing, Grid & Layout Rhythm

### Container & Viewport
- **Container utama**: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8` (konsisten di semua section, bukan campur `max-w-4xl`, `max-w-6xl`, `max-w-7xl` secara acak).
- **Padding section standar**: `py-20 md:py-28`.
- **Dilarang negative margin / translate hack** untuk menempelkan section (`-translate-y-40`, `marginTop: "-130px"`, `md:mt-[1800px]`). Setiap section harus berdiri di flow dokumen normal.
- **Viewport stability**: Gunakan `min-h-[100dvh]` untuk Hero (bukan `h-screen` / `min-h-screen` yang melompat di mobile Safari).

### Layout Diversification (Anti-Center Bias)
Jangan membuat semua 6 section rata tengah (`text-center`). Variasikan komposisi per section:

| Section | Layout Family | Catatan Penting |
|---|---|---|
| **Navbar** | Single-line floating bar (`max-w-5xl`, tinggi `≤ 64px`) | Glass tipis (`bg-zinc-950/75 backdrop-blur-md border-white/10`), 1 CTA saja |
| **Hero** | Asymmetric / Left-aligned editorial atau Split dengan visual kuat | Fit di initial viewport (`pt-24` maks), maks. 4 elemen teks, 1 primary + 1 secondary CTA |
| **About** | 2-Column Split (Foto portrait di kiri/kanan + bio ringkas & fakta cepat) | Tanpa watermark teks raksasa yang bertabrakan; link CV wajib ke `/cv-syamil.pdf` |
| **Expertise / Journey** | Vertical Timeline atau Grouped 2-Column List | Hindari scroll-hijack (`wheel preventDefault`) yang menjebak scroll halaman user |
| **Achievement** | Interactive Showcase / Carousel dengan metadata jelas | Tampilkan judul asli sertifikat, penerbit, tahun, dan counter `01 / 18` |
| **Projects** | Asymmetric Grid / 3-Column Card Grid + Clean Portal Modal | Modal wajib pakai React Portal / `fixed inset-0` bersih di luar `ScrollSmoother` |
| **Contact & Footer** | 2-Column Split (Info & sosial di kiri, form berlabel di kanan) + Footer ringkas | Label wajib di atas input; tidak boleh placeholder-as-label |

---

## 5. Shape Consistency Lock & Surface Rules

Kunci skala `border-radius` di seluruh halaman agar tidak campur aduk antara pill, rounded-3xl, dan kotak tajam (`0px`):

- **Buttons & Filter Pills**: `rounded-full` (untuk CTA utama/navigasi) atau `rounded-lg` (untuk tombol utilitas/submit form) — pilih konsisten per peran.
- **Cards, Modals & Containers**: `rounded-2xl` (`16px`).
- **Form Inputs & Textareas**: `rounded-xl` (`12px`).
- **Badges / Tech Tags**: `rounded-md` (`6px`) dengan `font-mono text-xs`.

### Materiality & Cards
- Gunakan **border 1px (`border-white/10`) + surface contrast (`#111114`)** sebagai default, bukan drop shadow berat atau glassmorphism di semua elemen.
- **Glassmorphism terbatas**: Hanya untuk **Navbar** dan **overlay kontrol carousel/modal**, selalu disertai `border-white/10` dan fallback warna solid.
- **Hapus shimmer/gloss div palsu** yang berulang di tombol (`Hero`, `About`, `Expertise`). Gunakan transisi warna + border + tactile press (`active:scale-[0.98]`).

---

## 6. Interactive States, CTA & Forms

1. **Tactile Feedback**: Semua tombol interaktif wajib memiliki state `hover:`, `focus-visible:ring-2 focus-visible:ring-[#C3874C]`, `active:scale-[0.98]`, dan `disabled:opacity-50 disabled:cursor-not-allowed`.
2. **One Label Per CTA Intent**: Jangan mengulang tujuan yang sama dengan label berbeda-beda. Kunci label:
   - Navigasi ke Contact: **"Get in Touch"**
   - Navigasi ke Projects: **"View Projects"**
   - Unduh CV: **"Download CV"**
   - Kirim Form: **"Send Message"**
3. **CTA Single-Line**: Teks tombol tidak boleh wrap ke 2 baris di desktop (maks. 2–3 kata).
4. **Element Semantics**: Jangan bungkus teks non-interaktif (seperti badge tanggal di `Expertise.jsx`) dengan tag `<button>`. Gunakan `<span>`.
5. **Form Accessibility (`Contact.jsx`)**:
   - Wajib ada `<label htmlFor="...">` di atas setiap `<input>` dan `<textarea>`.
   - Tampilkan inline feedback untuk loading, success, dan error.

---

## 7. Icons & Motion Discipline

### Icons
- **Satu library icon saja**: Proyek sudah memakai `lucide-react` — gunakan `lucide-react` di **semua** komponen (ganti inline `<svg>` manual di `Navbar.jsx` dan `Projects.jsx` dengan `Menu`, `X`, `ChevronLeft`, `ChevronRight`).
- **Standar stroke**: `strokeWidth={1.75}` dan ukuran konsisten (`w-4 h-4` inline, `w-5 h-5` button, `w-6 h-6` nav/modal).
- **Tanpa emoji** di UI atau copy kecuali diminta eksplisit.

### Motion
- **Satu library animasi UI**: Gunakan `motion/react` (`motion` package) secara konsisten; hapus import legacy `framer-motion` dari `Achievement.jsx`.
- **GSAP hanya untuk kebutuhan spesifik** (atau pertimbangkan hapus `ScrollSmootherWrapper` jika merusak `position: fixed` pada modal dan scroll natural).
- **Motivated Motion**: Setiap animasi harus punya tujuan (hierarchy, state transition, atau feedback). Hapus animasi loop tanpa tujuan (seperti `animate-bounce` atau infinite sheen).
- **Reduced Motion**: Hormati `prefers-reduced-motion` pada semua animasi Motion/CSS.
- **Performa**: Jangan simpan posisi mouse / scroll di `useState`; gunakan `useMotionValue` + `useSpring` (seperti pola di `ProjectCard`) dan nonaktifkan efek 3D tilt di perangkat sentuh (`pointer: coarse`).

---

## 8. Content & Copywriting Guardrails (Anti-AI-Slop)

1. **Dilarang placeholder copy**:
   - Ganti label `"XYZ"` pada `ProjectCard` dengan tahun atau kategori proyek (`2025`, `CYBERSEC`, `WEB`).
   - Ganti judul/deskripsi generik `"Web Development Excellence"` pada 11 sertifikat di `Achievement.jsx` dengan nama sertifikat dan penerbit aslinya.
   - Hapus teks merendahkan diri seperti `"Just a simple example. There are still many things that need to be improved."` dan `"Best experienced on desktop for full 3D effect"`.
2. **Konsistensi bahasa**: Pilih satu bahasa utama untuk seluruh UI (Inggris profesional — perbaiki inkonsistensi seperti `"Juli 2023"`, `"Desember 2023"`, dan pesan toast `"Pesan terkirim"` jika halaman berbahasa Inggris).
3. **URL eksternal rapi**: Jangan tempel raw Google Docs URL mentah di dalam paragraf deskripsi proyek (`Projects.jsx`); jadikan tombol/link **"Read Documentation"** yang bersih.
4. **Asset WebP & Naming**: Semua gambar di `public/` wajib terkompresi (`.webp`) dan nama filenya **bebas karakter spesial URL** (`+`, `#`, `%`, `?`, `&`).

---

## 9. Pre-Flight Checklist (Wajib Cek Sebelum Merge / Deploy)

- [ ] `globals.css` sudah menghubungkan `--font-geist-sans` & `--font-geist-mono` (tidak ada `--font-roboto`).
- [ ] Semua warna memakai semantic tokens (`--bg-canvas`, `--bg-surface`, `--accent`, dll.) tanpa hardcoded random.
- [ ] Tidak ada negative margin hack (`-translate-y-40`, `marginTop: -130px`, `mt-[1800px]`).
- [ ] Tidak ada duplikasi library animasi (`framer-motion` vs `motion/react`) atau inline `<svg>` yang seharusnya pakai `lucide-react`.
- [ ] Semua form punya `<label>`, kontras teks lolos WCAG AA, dan tombol punya `:focus-visible` + `:active`.
- [ ] Semua copy asli (tidak ada `"XYZ"`, placeholder berulang, atau typo bahasa).
- [ ] Semua gambar sertifikat/proyek `.webp`, terverifikasi load 200 OK, dan responsive di mobile (`< 768px`) tanpa horizontal overflow.
