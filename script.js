/* ============================================================
   script.js — Portfolio Rafi Alif Azhar
   ============================================================ */

// ─── TRANSLATIONS / I18N ─────────────────────────────────────
const i18nData = {
  id: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_certificates: "Certificates",
    nav_experience: "Experience",
    nav_testimonials: "Testimoni",
    nav_contact: "Contact",
    nav_cta: "Hire Me",
    hero_available:
      '<span class="available-dot"></span> Available for full-time roles',
    hero_desc:
      "Full Stack Web Developer berbasis di Karawang, Jawa Barat. Membangun aplikasi yang scalable dan responsif menggunakan Laravel, React.js &amp; Node.js. Bersertifikasi BNSP dan Certiport.",
    hero_btn_projects:
      '<span>Lihat Proyek</span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    hero_btn_cv:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg><span>Download CV</span>',
    hero_btn_contact:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg><span>Hubungi Saya</span>',
    about_title: 'Tentang <span class="muted">Saya</span>',
    about_p1:
      "Saya adalah <strong>Full Stack Web Developer</strong> yang berorientasi pada detail, dengan dasar yang kuat dalam pengembangan web, desain sistem, dan integrasi API.",
    about_p2:
      "Mahir membangun aplikasi scalable menggunakan teknologi modern di sisi frontend maupun backend, dengan pemahaman mendalam tentang GitHub untuk version control dan pengembangan kolaboratif.",
    about_p3:
      "Telah menyelesaikan gelar S1 Teknologi Informasi di <strong>Universitas Muhammadiyah Yogyakarta</strong> dengan IPK 3.85/4.00.",
    projects_title: 'Proyek yang <span class="muted">Telah Dibangun</span>',
    filter_all: "Semua",
    filter_fullstack: "Full Stack",
    filter_frontend: "Frontend",
    btn_demo:
      '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg><span>Live Demo</span>',
    link_github: "Lihat di GitHub →",
    link_github_be: "GitHub Backend →",
    link_github_fe: "GitHub Frontend →",
    fallback_hint: "Screenshot Segera Hadir",
    badge_latest: "Terbaru",
    meetspace_fallback_title:
      "MeetSpace – Meeting Room Booking &amp; Pantry System",
    meetspace_fallback_hint: "Sistem booking ruang meeting &amp; pantry",
    meetspace_title: "MeetSpace – Meeting Room Booking &amp; Pantry System",
    proj_sub_meetspace:
      "Booking Ruang Meeting Multi-Plant, Tablet Display &amp; Preview 3D",
    proj_desc_meetspace:
      "Sistem pemesanan ruang meeting dan pantry multi-plant untuk PT. Inoac Polytechno Indonesia: jadwal berulang, tampilan tablet di depan ruangan, notifikasi OB real-time via SSE, preview ruangan 3D dengan Three.js, serta dukungan dwibahasa ID/JP.",
    hrd_comp_fallback_title: "HRD Competency &amp; Training Portal",
    hrd_comp_fallback_hint: "Portal kompetensi &amp; pelatihan HRD",
    hrd_comp_title: "HRD Competency &amp; Training Portal",
    proj_sub_hrd_comp: "Portal Penilaian Kompetensi &amp; Pelatihan Karyawan",
    proj_desc_hrd_comp:
      "Portal penilaian kompetensi dan pelatihan HRD untuk PT. Inoac Polytechno Indonesia: pelacakan kompetensi karyawan, penilaian multi-peran, impor/ekspor Excel dengan PhpSpreadsheet, notifikasi email, serta pelaporan terstruktur.",
    mis_asset_fallback_title: "Management Information System (MIS) Aset",
    mis_asset_fallback_hint: "Sistem manajemen aset",
    mis_asset_title: "Management Information System (MIS) Aset",
    proj_sub_mis_asset: "Manajemen Inventaris Aset TI Terpusat",
    proj_desc_mis_asset:
      "Sistem Django terpusat untuk mengelola inventaris aset TI, dashboard, pencarian, audit trail, QR code, dan pencetakan memo aset.",
    stock_monitoring_title: "Monitoring Stok &amp; Kontrol Delivery",
    job_setup_title: "Verifikasi Job Setup",
    job_setup_fallback_title: "Verifikasi Job Setup",
    job_setup_fallback_hint: "Sistem alur kerja produksi",
    proj_sub_job_setup: "Kontrol &amp; Alur Approval Job Setup",
    proj_desc_job_setup:
      "Sistem web untuk memvalidasi parameter Job Setup Shift 1 dan Shift 2 serta mengelola approval digital berurutan pada mesin HR7.",
    proj_sub_1:
      "Sistem Monitoring Produksi, Inventaris &amp; Logistik Real-Time",
    proj_desc_1:
      "Platform kontrol pabrik untuk memantau delivery, produksi, inventory, inbound, outbound, dan dokumen BMB/BPB secara real-time.",
    proj_sub_2: "Website Resmi &amp; Sistem Informasi PPDB Online",
    proj_desc_2:
      "Website resmi TKQ An Naurah dengan profil lembaga dan sistem PPDB online berbasis React, Express.js, Node.js, dan MySQL.",
    proj_sub_3: "Final Project — Universitas Muhammadiyah Yogyakarta",
    proj_desc_3:
      "Aplikasi manajemen sekolah untuk PPDB online, penjadwalan, dan pengelolaan nilai dengan validasi Black Box Testing dan SUS.",
    proj_sub_4: "Magang — Diskominfo Kab. Bantul",
    proj_desc_4:
      "Aplikasi antrean layanan publik real-time berbasis WebSocket dengan backend Node.js dan antarmuka React.js.",
    proj_sub_5: "Full Stack Web Developer",
    proj_desc_5:
      "Platform LMS terpusat berbasis Laravel dengan autentikasi Breeze dan akses berbeda untuk Admin, Guru, dan Siswa.",
    proj_sub_6: "Movie Discovery Platform",
    proj_desc_6:
      "Platform penemuan film berbasis React.js dengan pencarian genre, autentikasi Supabase, dan animasi Framer Motion.",
    proj_sub_7: "Brand Landing Page",
    proj_desc_7:
      "Landing page multi-halaman responsif untuk Canela Dessert dengan validasi form JavaScript dan deployment GitHub Pages.",
    exp_role_1: "MIS / IT Staff Intern",
    exp_period_1: "Agu 2026 – Sekarang",
    exp_point_1_1:
      "Mengembangkan frontend enterprise untuk <strong>Stock Monitoring &amp; Delivery Control</strong> dengan React 19, TypeScript, Vite, dan Tailwind CSS, termasuk Dashboard Plan vs Actual vs On Process serta Shop-Floor TV Display untuk kebutuhan PPIC, Warehouse, dan Logistik.",
    exp_point_1_2:
      "Mengembangkan <strong>Job Setup Verification</strong> untuk mendigitalisasi verifikasi Form F-PR10-HR09 pada mesin HR7, mencakup validasi parameter Shift 1 dan Shift 2, observasi suhu dan Release Agent, serta approval berurutan dengan tanda tangan digital menggunakan PHP dan MySQL.",
    exp_point_1_3:
      "Mengembangkan <strong>Management Information System (MIS) Aset</strong> untuk mengelola inventaris aset TI, dashboard, pencarian aset, audit trail, QR code, dan pencetakan memo aset menggunakan Python, Django, PostgreSQL, Docker, dan Nginx.",
    exp_point_1_4:
      "Mengembangkan <strong>MeetSpace – Meeting Room Booking &amp; Pantry System</strong> multi-plant dengan jadwal berulang, tampilan tablet ruangan, notifikasi OB real-time (SSE), preview ruangan 3D menggunakan Three.js, dan dukungan dwibahasa ID/JP.",
    exp_point_1_5:
      "Mengembangkan <strong>HRD Competency &amp; Training Portal</strong> untuk pelacakan kompetensi karyawan, penilaian multi-peran, impor/ekspor Excel dengan PhpSpreadsheet, serta notifikasi email menggunakan PHPMailer.",
    exp_role_freelance: "Freelance",
    exp_period_freelance: "2026 – Sekarang",
    exp_point_freelance_1:
      "Mengembangkan <strong>Website TKQ An Naurah</strong> dan sistem PPDB online menggunakan React, Vite, Tailwind CSS, Express.js, Node.js, dan MySQL.",
    certs_title: 'Sertifikasi <span class="muted">&amp; Pencapaian</span>',
    exp_title: 'Pengalaman <span class="muted">&amp; Pendidikan</span>',
    testi_label: "Recommendations",
    testi_title: 'Testimoni <span class="muted">&amp; Rekomendasi</span>',
    testi_quote_1:
      '"Rafi menunjukkan dedikasi dan inisiatif tinggi saat magang. Aplikasi manajemen antrean real-time berbasis WebSocket yang ia bangun berjalan responsif, stabil, dan sangat membantu kelancaran loket pelayanan publik kami."',
    testi_role_1: "Diskominfo Kab. Bantul",
    testi_quote_2:
      '"Pengerjaan tugas akhir School Management App untuk MIM Troketon dieksekusi dengan sangat terencana, mulai dari perancangan arsitektur hingga pengujian SUS. Rafi memiliki dasar rekayasa web yang kuat dan kode yang terstruktur rapi."',
    testi_role_2: "Universitas Muhammadiyah Yogyakarta",
    testi_quote_3:
      '"Kami sangat terbantu dengan kehadiran website resmi dan sistem PPDB online TKQ An Naurah. Aplikasinya memudahkan pendaftaran santri baru secara online, mudah diakses orang tua, dan pengelolaan datanya sangat tertata."',
    testi_role_3: "TKQ An Naurah Islamic School",
    contact_title: 'Mari <span class="muted">Berkolaborasi</span>',
    contact_sub:
      "Saya aktif mencari peluang kerja penuh waktu sebagai Web Developer. Baik Anda punya proyek atau sekadar ingin berkenalan — inbox saya selalu terbuka.",
    footer_text:
      "Dirancang &amp; Dibangun oleh Rafi Alif Azhar &mdash; Karawang, Indonesia &copy; 2026",
  },
  en: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_certificates: "Certificates",
    nav_experience: "Experience",
    nav_testimonials: "Testimonials",
    nav_contact: "Contact",
    nav_cta: "Hire Me",
    hero_available:
      '<span class="available-dot"></span> Available for full-time roles',
    hero_desc:
      "Full Stack Web Developer based in Karawang, West Java. Building scalable and responsive web applications using Laravel, React.js &amp; Node.js. BNSP and Certiport Certified.",
    hero_btn_projects:
      '<span>View Projects</span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    hero_btn_cv:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg><span>Download CV</span>',
    hero_btn_contact:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg><span>Contact Me</span>',
    about_title: 'About <span class="muted">Me</span>',
    about_p1:
      "I am a detail-oriented <strong>Full Stack Web Developer</strong> with a strong foundation in web development, system design, and API integration.",
    about_p2:
      "Proficient in engineering scalable applications using modern technologies across both frontend and backend, with a deep understanding of GitHub for version control and collaborative development.",
    about_p3:
      "Graduated with a Bachelor's degree in Information Technology from <strong>Universitas Muhammadiyah Yogyakarta</strong> with a GPA of 3.85 / 4.00.",
    projects_title: 'Featured <span class="muted">Projects</span>',
    filter_all: "All",
    filter_fullstack: "Full Stack",
    filter_frontend: "Frontend",
    btn_demo:
      '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg><span>Live Demo</span>',
    link_github: "View on GitHub →",
    link_github_be: "GitHub Backend →",
    link_github_fe: "GitHub Frontend →",
    fallback_hint: "Screenshot Coming Soon",
    badge_latest: "Latest",
    meetspace_fallback_title:
      "MeetSpace – Meeting Room Booking &amp; Pantry System",
    meetspace_fallback_hint: "Meeting room booking &amp; pantry system",
    meetspace_title: "MeetSpace – Meeting Room Booking &amp; Pantry System",
    proj_sub_meetspace:
      "Multi-Plant Room Booking, Tablet Display &amp; 3D Preview",
    proj_desc_meetspace:
      "Multi-plant meeting room booking and pantry ordering system for PT. Inoac Polytechno Indonesia: recurring schedules, tablet room displays, real-time OB notifications via SSE, 3D room preview with Three.js, and ID/JP bilingual support.",
    hrd_comp_fallback_title: "HRD Competency &amp; Training Portal",
    hrd_comp_fallback_hint: "HRD competency &amp; training portal",
    hrd_comp_title: "HRD Competency &amp; Training Portal",
    proj_sub_hrd_comp: "Employee Competency &amp; Training Assessment Portal",
    proj_desc_hrd_comp:
      "HRD competency and training assessment portal for PT. Inoac Polytechno Indonesia: employee competency tracking, multi-role assessments, Excel import/export with PhpSpreadsheet, email notifications, and structured reporting.",
    mis_asset_fallback_title: "Management Information System (MIS) Aset",
    mis_asset_fallback_hint: "Asset management system",
    mis_asset_title: "Management Information System (MIS) Aset",
    proj_sub_mis_asset: "Centralized IT Asset Inventory Management",
    proj_desc_mis_asset:
      "Centralized Django system for IT asset inventory, dashboards, search, audit trails, QR codes, and asset memo printing.",
    stock_monitoring_title: "Stock Monitoring &amp; Delivery Control",
    job_setup_title: "Job Setup Verification",
    job_setup_fallback_title: "Job Setup Verification",
    job_setup_fallback_hint: "Production workflow system",
    proj_sub_job_setup: "Digital Job Setup Control &amp; Approval Workflow",
    proj_desc_job_setup:
      "Web system for validating Shift 1 and Shift 2 Job Setup parameters and managing sequential digital approval on the HR7 machine.",
    proj_sub_1:
      "Real-Time Production, Inventory &amp; Logistics Monitoring System",
    proj_desc_1:
      "Replaces manual spreadsheet records at PT. Inoac Polytechno Indonesia Plant #2 with an enterprise real-time monitoring platform built with React 19, TypeScript, and Tailwind CSS integrated via REST API. Features Recharts data visualization and Shop-Floor TV Displays to deliver instant Plan vs Actual metrics and accelerate Finish Good inventory reconciliation across divisions (PPIC, Warehouse, Logistics).",
    proj_sub_2: "Official Website &amp; Online PPDB Information System",
    proj_desc_2:
      "Official TKQ An Naurah website with institutional information and an online PPDB system built with React, Express.js, Node.js, and MySQL.",
    proj_sub_3: "Final Project — Universitas Muhammadiyah Yogyakarta",
    proj_desc_3:
      "Academic administration and student enrollment at MIM Troketon previously suffered from error-prone and slow manual record-keeping. We built a full-stack school management web app using Node.js, React.js, Tailwind CSS, and MySQL featuring online PPDB, grade management, and integrated scheduling. The system proved robust through Black Box Testing and achieved high usability scores on System Usability Scale (SUS) evaluations.",
    proj_sub_4: "Internship — Bantul Regency Dept. of Communications &amp; IT",
    proj_desc_4:
      "In-person public service counters required zero-latency queue calling displayed instantly on monitors without page refreshes. We developed a real-time queue management system with WebSockets, a Node.js backend, and a feature-based React.js modular interface. The result delivered zero-delay queue updates, boosting counter officer productivity and creating an orderly waiting lounge for visitors.",
    proj_sub_5: "Full Stack Web Developer",
    proj_desc_5:
      "Distributing learning materials and collecting homework via messaging apps made archiving and grading cumbersome. We built a centralized LMS platform using Laravel, MySQL, and Tailwind CSS with secure Laravel Breeze authentication and Role-Based Access Control (RBAC) across 3 roles: Admin, Teacher, and Student. The platform unifies classroom interactions, courseware repositories, and assignment deadlines into a single structured portal.",
    proj_sub_6: "Movie Discovery Platform",
    proj_desc_6:
      "Users often struggle to find personalized movie recommendations due to static and clunky catalogs. We designed a modern movie discovery web app using React.js and Tailwind CSS, enriched with fluid micro-animations via Framer Motion and user authentication via Supabase. The app delivers a fast, responsive, and visually engaging browsing experience from genre exploration to trailer previews.",
    proj_sub_7: "Brand Landing Page",
    proj_desc_7:
      "Culinary SME Canela Dessert required a visually compelling multi-page digital presence to strengthen brand identity and facilitate customer inquiries. We developed a responsive multi-page website built with HTML, CSS, and interactive vanilla JavaScript form validation, deployed to GitHub Pages for instant public access. The site elevated brand appeal while providing customers with an accessible online ordering channel.",
    exp_role_1: "MIS / IT Staff Intern",
    exp_period_1: "Aug 2026 – Present",
    exp_point_1_1:
      "Engineered the enterprise frontend for <strong>Stock Monitoring &amp; Delivery Control</strong> using React 19, TypeScript, Vite, and Tailwind CSS, including Plan vs Actual vs On Process dashboards and Shop-Floor TV Displays for PPIC, Warehouse, and Logistics operations.",
    exp_point_1_2:
      "Developed <strong>Job Setup Verification</strong> to digitize Form F-PR10-HR09 verification for the HR7 machine, covering Shift 1 and Shift 2 parameter validation, temperature and Release Agent observations, and sequential approval with digital signatures using PHP and MySQL.",
    exp_point_1_3:
      "Developed <strong>Management Information System (MIS) Aset</strong> to manage IT asset inventory, dashboards, asset search, audit trails, QR codes, and asset memo printing using Python, Django, PostgreSQL, Docker, and Nginx.",
    exp_point_1_4:
      "Developed <strong>MeetSpace – Meeting Room Booking &amp; Pantry System</strong> for multi-plant operations with recurring schedules, tablet room displays, real-time OB notifications (SSE), 3D room previews via Three.js, and ID/JP language support.",
    exp_point_1_5:
      "Developed <strong>HRD Competency &amp; Training Portal</strong> for employee competency tracking, multi-role assessments, Excel import/export with PhpSpreadsheet, and automated email notifications using PHPMailer.",
    exp_role_freelance: "Freelance",
    exp_period_freelance: "2026 – Present",
    exp_point_freelance_1:
      "Developed the <strong>TKQ An Naurah Website</strong> and online PPDB system using React, Vite, Tailwind CSS, Express.js, Node.js, and MySQL.",
    certs_title: 'Certifications <span class="muted">&amp; Credentials</span>',
    exp_title: 'Experience <span class="muted">&amp; Education</span>',
    testi_label: "Recommendations",
    testi_title:
      'Testimonials <span class="muted">&amp; Recommendations</span>',
    testi_quote_1:
      '"Rafi demonstrated great dedication and initiative during his internship. The real-time queue management system with WebSockets he developed proved responsive, stable, and greatly aided our public service counters."',
    testi_role_1: "Bantul Regency Dept. of Communications &amp; IT",
    testi_quote_2:
      '"The School Management App capstone project for MIM Troketon was executed with excellence from architecture to SUS evaluation. Rafi has a solid foundation in web engineering and clean, organized code."',
    testi_role_2: "Universitas Muhammadiyah Yogyakarta",
    testi_quote_3:
      '"We are extremely grateful for the official website and online PPDB system for TKQ An Naurah. It made new student enrollment seamless, accessible for parents, and keeps records secure and organized."',
    testi_role_3: "TKQ An Naurah Islamic School",
    contact_title: 'Let\'s <span class="muted">Collaborate</span>',
    contact_sub:
      "I am actively seeking full-time opportunities as a Web Developer. Whether you have an open role or just want to connect — my inbox is always open.",
    footer_text:
      "Designed &amp; Built by Rafi Alif Azhar &mdash; Karawang, Indonesia &copy; 2026",
  },
};

const phrasesData = {
  id: [
    "Full Stack Web Developer.",
    "Spesialis Laravel, Node.js, & React.js.",
    "Terbuka untuk Posisi Penuh Waktu.",
  ],
  en: [
    "Full Stack Web Developer.",
    "Laravel, Node.js, & React.js Specialist.",
    "Open to Full-Time Roles.",
  ],
};

let currentLang = localStorage.getItem("portfolio_lang") || "id";

// ─── TYPED TEXT EFFECT ───────────────────────────────────────
let phrases = phrasesData[currentLang] || phrasesData.id;
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeTimeout = null;

const typedEl = document.getElementById("typed-text");

function typeNext() {
  if (!typedEl) return;
  const current = phrases[phraseIndex];

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      typeTimeout = setTimeout(typeNext, 2200);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeTimeout = setTimeout(typeNext, 400);
      return;
    }
  }

  typeTimeout = setTimeout(typeNext, isDeleting ? 32 : 60);
}

function resetTypedText() {
  if (typeTimeout) clearTimeout(typeTimeout);
  phrases = phrasesData[currentLang] || phrasesData.id;
  phraseIndex = 0;
  charIndex = 0;
  isDeleting = false;
  typeNext();
}

typeNext();

// ─── LANGUAGE TOGGLER ────────────────────────────────────────
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio_lang", lang);

  // Update toggle button UI
  const langIdEl = document.getElementById("lang-id");
  const langEnEl = document.getElementById("lang-en");
  if (langIdEl && langEnEl) {
    langIdEl.classList.toggle("active", lang === "id");
    langEnEl.classList.toggle("active", lang === "en");
  }

  // Update html lang attribute
  document.documentElement.lang = lang;

  // Update all [data-i18n] elements
  const langTable = i18nData[lang] || i18nData.id;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (langTable[key] !== undefined) {
      el.innerHTML = langTable[key];
    }
  });

  // Reset typed effect with new language phrases
  resetTypedText();
}

const themeToggleBtn = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
  if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
  if (themeToggleBtn) {
    themeToggleBtn.setAttribute(
      "aria-label",
      isDark ? "Aktifkan light mode" : "Aktifkan dark mode",
    );
  }
}

const savedTheme = localStorage.getItem("portfolio_theme");
const preferredTheme =
  savedTheme ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
setTheme(preferredTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
}

const langToggleBtn = document.getElementById("lang-toggle");
if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    const nextLang = currentLang === "id" ? "en" : "id";
    setLanguage(nextLang);
  });
}

// Apply the saved language on first render, including the default Indonesian locale.
setLanguage(currentLang);

// ─── SCROLL REVEAL ───────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = i * 0.06 + "s";
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

// ─── PROJECT FILTER ──────────────────────────────────────────
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update active button
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Show / hide cards
    const filter = btn.dataset.filter;
    document.querySelectorAll(".proj-card").forEach((card) => {
      const match = filter === "all" || card.dataset.type === filter;
      card.style.display = match ? "flex" : "none";
    });
  });
});

// ─── PROJECT IMAGE SLIDER ────────────────────────────────────
document.querySelectorAll("[data-slider]").forEach((slider) => {
  const track = slider.querySelector(".proj-slider-track");
  const slides = Array.from(slider.querySelectorAll(".proj-slider-slide"));
  const prevBtn = slider.querySelector(".proj-slider-prev");
  const nextBtn = slider.querySelector(".proj-slider-next");
  const dots = Array.from(slider.querySelectorAll(".proj-slider-dot"));
  const counter = slider.querySelector(".proj-slider-counter");
  if (!track || slides.length <= 1) return;

  let activeIndex = 0;

  function goToSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
    dots.forEach((dot, i) => {
      const isCurrent = i === activeIndex;
      dot.classList.toggle("active", isCurrent);
      dot.setAttribute("aria-selected", String(isCurrent));
    });
    if (counter) {
      counter.textContent = `${activeIndex + 1} / ${slides.length}`;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      goToSlide(activeIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      goToSlide(activeIndex + 1);
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      e.stopPropagation();
      const targetIndex = Number(dot.dataset.slide);
      if (!Number.isNaN(targetIndex)) goToSlide(targetIndex);
    });
  });

  // Touch swipe support
  let touchStartX = 0;
  slider.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  slider.addEventListener(
    "touchend",
    (e) => {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 40) {
        goToSlide(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    },
    { passive: true },
  );

  // Keyboard navigation when slider container is focused
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToSlide(activeIndex + 1);
    }
  });
});

// ─── CERTIFICATE LIGHTBOX ────────────────────────────────────
const certModal = document.getElementById("cert-modal");
const certModalImg = document.getElementById("cert-modal-img");
const certModalClose = document.getElementById("cert-modal-close");
const certModalPrev = document.getElementById("cert-modal-prev");
const certModalNext = document.getElementById("cert-modal-next");
const certModalCounter = document.getElementById("cert-modal-counter");

let modalGallery = [];
let modalIndex = 0;

function loadModalImage(src, alt) {
  if (!src || !certModal || !certModalImg) return;
  certModal.classList.add("loading");
  certModalImg.alt = alt || "Sertifikat penuh";
  certModalImg.style.opacity = "0";

  const tempImg = new Image();
  tempImg.onload = () => {
    certModalImg.src = src;
    certModal.classList.remove("loading");
    certModalImg.style.opacity = "1";
  };
  tempImg.onerror = () => {
    certModalImg.src = src;
    certModal.classList.remove("loading");
    certModalImg.style.opacity = "1";
  };
  tempImg.src = src;
}

function updateModalGalleryControls() {
  const hasGallery = modalGallery.length > 1;
  if (certModalPrev) certModalPrev.classList.toggle("hidden", !hasGallery);
  if (certModalNext) certModalNext.classList.toggle("hidden", !hasGallery);
  if (certModalCounter) {
    certModalCounter.classList.toggle("hidden", !hasGallery);
    if (hasGallery) {
      certModalCounter.textContent = `${modalIndex + 1} / ${modalGallery.length}`;
    }
  }
}

function stepModalGallery(delta) {
  if (modalGallery.length <= 1) return;
  modalIndex = (modalIndex + delta + modalGallery.length) % modalGallery.length;
  const item = modalGallery[modalIndex];
  updateModalGalleryControls();
  loadModalImage(item.src, item.alt);
}

function openCertModal(src, alt, gallery = [], startIndex = 0) {
  if (!src || !certModal || !certModalImg) return;

  modalGallery = Array.isArray(gallery) && gallery.length > 1 ? gallery : [];
  modalIndex = modalGallery.length > 1 ? startIndex : 0;
  updateModalGalleryControls();

  certModal.classList.add("open");
  document.body.style.overflow = "hidden";
  loadModalImage(src, alt);
}

function closeCertModal() {
  if (!certModal) return;
  certModal.classList.remove("open");
  certModal.classList.remove("loading");
  document.body.style.overflow = "";
  modalGallery = [];
  modalIndex = 0;
  updateModalGalleryControls();
}

// Make all website photos clickable.
document.querySelectorAll(".cert-clickable, .hero-photo, .proj-img").forEach((img) => {
  img.tabIndex = 0;
  img.setAttribute("role", "button");
  img.setAttribute("aria-label", `Buka foto penuh: ${img.alt || "foto"}`);
  const open = () => {
    const src = img.dataset.full || img.currentSrc || img.src;
    const slider = img.closest("[data-slider]");
    if (slider) {
      const sliderImgs = Array.from(slider.querySelectorAll(".proj-img"));
      const gallery = sliderImgs.map((sImg) => ({
        src: sImg.dataset.full || sImg.currentSrc || sImg.src,
        alt: sImg.alt,
      }));
      const startIndex = Math.max(0, sliderImgs.indexOf(img));
      openCertModal(src, img.alt, gallery, startIndex);
      return;
    }
    openCertModal(src, img.alt);
  };
  img.addEventListener("click", open);
  img.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
});

if (certModalClose) certModalClose.addEventListener("click", closeCertModal);
if (certModalPrev) certModalPrev.addEventListener("click", () => stepModalGallery(-1));
if (certModalNext) certModalNext.addEventListener("click", () => stepModalGallery(1));

if (certModal) {
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (!certModal || !certModal.classList.contains("open")) return;
  if (e.key === "Escape") {
    closeCertModal();
  } else if (e.key === "ArrowLeft") {
    stepModalGallery(-1);
  } else if (e.key === "ArrowRight") {
    stepModalGallery(1);
  }
});

// ─── ACTIVE NAV ON SCROLL & CLICK ────────────────────────────
const navSections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
let isClickScrolling = false;
let clickScrollTimeout = null;

function updateActiveNav() {
  if (isClickScrolling) return;

  const scrollY = window.scrollY;
  const windowHeight = window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;

  // Jika scroll mencapai bagian bawah halaman, pastikan #contact yang aktif
  if (windowHeight + scrollY >= docHeight - 80) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#contact");
    });
    return;
  }

  let currentId = "";
  navSections.forEach((section) => {
    if (scrollY >= section.offsetTop - 120) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + currentId,
    );
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });

// Tangani klik navigasi langsung agar menu langsung aktif tanpa salah sorot
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      isClickScrolling = true;
      clearTimeout(clickScrollTimeout);
      clickScrollTimeout = setTimeout(() => {
        isClickScrolling = false;
        updateActiveNav();
      }, 700);
    }
  });
});
