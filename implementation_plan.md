# Implementation Plan — Complete Website Redesign (Apple Liquid Glass & visionOS)

> **Design Read:** *Reading this as: personal portfolio for recruiters & engineering leads, with an Apple Liquid Glass / visionOS / macOS Tahoe spatial language, leaning toward pure static HTML/CSS/JS with layered spatial CSS, GPU-accelerated motion, and refined `Plus Jakarta Sans` + `JetBrains Mono` typography.*

## Goal Description
Melakukan **complete redesign** dari nol pada [index.html](file:///c:/projects/rafiazharr17/index.html), [style.css](file:///c:/projects/rafiazharr17/style.css), dan [script.js](file:///c:/projects/rafiazharr17/script.js) dengan bahasa desain **Apple Liquid Glass, visionOS, dan macOS Tahoe** tanpa mengubah arsitektur static GitHub Pages maupun menghilangkan data proyek, sertifikat, CV, dan fitur bilingual (`ID`/`EN`) serta `Light`/`Dark` mode yang sudah ada.

## User Review Required
> [!IMPORTANT]
> Karena ini adalah perombakan menyeluruh (*ground-up redesign*) pada `index.html`, `style.css`, dan `script.js`, struktur DOM dan design tokens akan ditulis ulang dengan tetap mempertahankan seluruh data asli (11 proyek, 5 sertifikat, seluruh timeline pengalaman & pendidikan, 3 testimoni, kontak, CV PDF, dan terjemahan `ID`/`EN`).

---

## Proposed Design System (Phase 2)

### Color & Liquid Glass Material Tokens
Mempertahankan identitas warna utama **Cobalt Blue (`#1a6ef7` / `#78a9ff`)** dan **Emerald Status (`#0b8a47` / `#63d39a`)** di atas kanvas netral yang bersih:
- **Light Mode:** Warm alabaster canvas (`#f5f5f7`), bright translucent glass (`rgba(255, 255, 255, 0.62)` + `backdrop-filter: blur(22px) saturate(180%)`), specular inner highlight (`inset 0 1px 0 rgba(255, 255, 255, 0.85)`), hairline border (`rgba(15, 23, 42, 0.09)`).
- **Dark Mode:** Deep obsidian-charcoal (`#0b0e14`), dark translucent glass (`rgba(22, 27, 38, 0.64)` + `backdrop-filter: blur(24px) saturate(160%)`), specular top rim (`inset 0 1px 0 rgba(255, 255, 255, 0.12)`), subtle border (`rgba(255, 255, 255, 0.1)`).
- **Selective Glass Rule:** Glass hanya diterapkan pada elemen interaktif/elevated (floating navbar, glass orb/cards, segmented controls, modals, contact cards), bukan membungkus seluruh halaman dengan kotak kaca seragam.

---

## Proposed Changes (Phase 3 & 4)

### 1. Cinematic Splash Screen & Reveal (`index.html`, `style.css`, `script.js`)
- **Visual:** Kanvas gelap `#07090d` dengan subtle radial ambient light, translucent glass orb di tengah berisi monogram **`RA`** dengan specular reflection & light refraction ring, diikuti nama **`RAFI ALIF AZHAR`**, subtitle **`FULL STACK WEB DEVELOPER`**, dan progress bar minimalis.
- **Sequence (~1.8–2.2 detik):** Background fade-in → Glass orb scale-in → Monogram `RA` blur-to-focus → Name & role stagger → Progress complete → Smooth scale/blur fade-out + main page cinematic reveal.
- **Technical Safeguards:**
  - `sessionStorage` (`portfolio_splash_seen`) agar hanya tampil sekali per sesi browser.
  - Tombol **Skip Intro** yang aksesibel (`Escape` atau klik) dan `prefers-reduced-motion` bypass otomatis.
  - Overlay `position: fixed; inset: 0` sehingga zero layout shift (CLS = 0).

### 2. Floating Glass Navbar (`<header>` / `<nav>`)
- **Desktop:** Pill-shaped floating glass container (`border-radius: 999px`) di bagian atas dengan logo monogram `RA`, link navigasi di tengah dengan **animated glass pill indicator** yang mengikuti section aktif saat scroll, serta segmented `Theme` + `ID/EN` switcher + `Hire Me` pill CTA di kanan.
- **Scroll Behavior:** Menyusut tipis (*compact dock state*) dengan shadow dan specular border yang lebih tegas saat `scrollY > 40`.
- **Mobile (`< 900px`):** Compact floating top bar (logo `RA` + theme/lang + menu trigger) dan floating glass drawer/sheet yang rapi tanpa overflow horizontal.

### 3. Hero Section — Spatial Layered Composition
- **Content:** Status pill (`Available for Full-Time Opportunities`), display headline besar **Rafi Alif Azhar**, role **Full Stack Web Developer** (typed/animated), deskripsi baru (*"Saya membangun aplikasi web modern, scalable, dan berorientasi pada solusi bisnis melalui teknologi frontend dan backend."* + versi EN), 3 CTA baru (**Explore My Work**, **Download CV**, **Let's Connect**), serta metric strip (`90+` Repos, `3.85` GPA, `11+` Projects, `BNSP & Certiport`).
- **Spatial & Motion:** Layered glass depth frame di sekitar foto profil (`photo-desktop.webp` / `photo-mobile.webp`), subtle ambient mesh + pointer-reactive parallax ringan (non-blocking, GPU-only `transform`), dan scroll indicator minimalis di bawah.

### 4. Unified Glass Button System
- **Primary Button (`.btn-glass-primary`):** Tinted glass surface dengan subtle cobalt highlight, specular inner top edge, rounded pill, moving light sheen saat hover, `scale(1.02)` hover / `scale(0.97)` active, dan icon nudge.
- **Secondary Button (`.btn-glass-secondary`):** Transparent glass + hairline border + subtle backdrop blur.
- Diterapkan seragam ke seluruh CTA, filter segmented control, project actions, certificate close/nav, theme & language switchers, dan contact links.

### 5. About & Interactive Tech Stack Showcase
- **Editorial Asymmetric Layout:** Kolom kiri narasi personal & highlight kredensial (Pendidikan S1 TI UMY, IPK `3.85 / 4.00`, TOEFL Pred. `601`, Lokasi Karawang, Sertifikasi BNSP & Certiport, Status Open to Work).
- **Interactive Tech Stack Showcase:** Dikelompokkan dalam 5 kategori interaktif (**Frontend Development**, **Backend Development**, **Database**, **DevOps & Tools**, **API & Integration**) dengan hover reflection & detail micro-interaction.

### 6. Projects Showcase, Segmented Control & MeetSpace Slider
- **macOS Segmented Glass Control:** Filter `All Projects` / `Full Stack` / `Frontend` dengan **sliding animated glass thumb** (`transform: translateX`).
- **Apple Product-Style Project Cards:** Preview besar, sudut halus, specular border, hover image zoom + smooth reveal overlay/action indicator, mempertahankan semua **11 proyek asli** dan seluruh link live/repo.
- **MeetSpace Flagship Card (`Nov – Dec 2026`):** Slider interaktif 2 gambar (`images/projects/booking-1.jpeg` & `booking-2.jpeg`) dengan tombol Prev/Next, dots, counter `1 / 2`, touch swipe, keyboard arrow, dan navigasi 2-slide di dalam glass lightbox modal.

### 7. Certificates, Experience Timeline, Testimonial Carousel, Contact & Footer
- **Certificates:** Glass gallery cards dengan hover elevation, animated border highlight, dan glass lightbox modal (`Excel.jpg`, `HTML5.jpg`, `BNSP.jpg`, `TLab.jpg`, `TOEFL.jpg`).
- **Experience & Education Timeline:** Vertical spatial timeline dengan glowing active dot indicator saat masuk viewport, struktur rapi untuk recruiter (Role, Org, Period, Responsibilities, Tech).
- **Testimonials:** **Elegant Glass Carousel** (menggantikan grid statis 3 kolom) dengan navigasi Prev/Next, dots, swipe, 5-star rating, quote decoration, identitas & organisasi reviewer.
- **Contact:** Headline **"Let's Build Something Meaningful."**, interactive glass contact cards (Email, LinkedIn, GitHub, WhatsApp) dengan subtle pointer-follow light reflection, dan primary CTA **"Start a Conversation"**.
- **Footer:** Minimalist glass-accented footer dengan monogram `RA`, personal branding, quick navigation links, social links, copyright, dan **Back to Top** smooth button.

### 8. Scroll Choreography (`script.js` + `style.css`)
- Intersection Observer teroptimasi untuk kombinasi animasi **fade-up + blur-to-focus + staggered reveal**, menghormati `prefers-reduced-motion`, tanpa library berat tambahan.

---

## Verification Plan (Phase 5 & 6)
1. **Static & Syntax Checks:** `node --check script.js`, verifikasi kelengkapan seluruh key `data-i18n` (`id` & `en`), dan verifikasi 100% asset lokal (`images/projects/*`, `*.jpg`, `*.webp`, `cv-rafi-alif-azhar.pdf`).
2. **Local Server & Playwright End-to-End + Visual Inspection:**
   - Jalankan local HTTP server dan uji via Playwright pada viewport **Desktop (1440×900)**, **Tablet (768×1024)**, dan **Mobile (390×844)**.
   - Verifikasi: Splash screen (muncul pertama kali, lalu tersimpan di `sessionStorage`), Floating Navbar & active section pill, Light/Dark mode toggle, ID/EN language switcher, Segmented project filter, MeetSpace 2-image slider + lightbox slide navigation, Testimonial carousel, Contact links, Download CV link, serta zero console errors & zero horizontal overflow.
   - Ambil screenshot hasil akhir untuk visual inspection sebelum menyelesaikan pekerjaan.
