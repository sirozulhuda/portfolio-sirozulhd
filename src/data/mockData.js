// ============================================================
// MOCK DATA — Ganti isi data di sini dengan data asli nanti
// ============================================================

// ---- HERO / HOME SECTION ----
export const heroData = {
  greeting: "Haii, Saya",
  name: "Sirozul Huda",
  title: "Data Analyst & AI Enthusiast",
  subtitle:
    "Mengubah data kompleks menjadi wawasan bisnis yang tepat guna dan solusi berbasis AI untuk memecahkan masalah nyata.",
  ctaPrimary: "Lihat Portofolio",
  ctaSecondary: "Hubungi Saya",
  profileImage: "../../dist/assets/img/hero-img.jpeg",
};
// ---- ABOUT SECTION ----
export const aboutData = {
  bio: "Lulusan Teknik Informatika yang berfokus pada bidang Analis Data yang kreatif dan berorientasi pada detail, dengan ketertarikan kuat untuk menemukan pola tersembunyi di dalam data. Saya memiliki keahlian dalam mengubah kumpulan data yang kompleks menjadi wawasan yang jelas dan dapat ditindaklanjuti untuk mendukung pengambilan keputusan bisnis. Kompetensi saya mencakup pembersihan data, analisis statistik, serta pembuatan visualisasi data yang menarik.",
  skills: [
    "Microsoft Excel",
    "JavaScript",
    "Python",
    "SQL",
    "Git",
    "Data Studio (Looker)"
  ],
  profileImage: "../../dist/assets/img/about-img.jpeg",
};

// ---- EXPERIENCE SECTION ----
export const experienceData = [
  {
    id: 1,
    role: "Tim Verifikator",
    company: "Perum BULOG Kantor Cabang Bojonegoro",
    period: "Juni - Oktober 2026",
    description:
      "Melakukan verifikasi dan validasi data penyaluran bantuan pangan, baik dokumen fisik maupun digital.",
    icon: "💼",
  },
  {
    id: 2,
    role: "Internship",
    company: "PPSDM Migas Cepu",
    period: "April – Juni 2025",
    description:
      "Membangun sistem data mining untuk klasifikasi data peserta pelatihan dan sertifikasi, menggunakan algoritma Decision Tree (C4.5).",
    icon: "🚀",
  }
];

// ---- PROJECTS SECTION ----
export const projectsData = [
  {
    id: 1,
    title: "Website Landing Page Rumah Makan Lestari",
    description:
      "Membangun landing page responsif untuk Rumah Makan Lestari guna memperkenalkan profil usaha, menu andalan, serta informasi lokasi dan kontak secara jelas.",
    image: "../../dist/assets/img/porto1.png",
    techStack: ["React.js", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/sirozulhuda/rm_lestari",
    liveUrl: "https://rm-lestari.vercel.app/",
  },
  {
    id: 2,
    title: "Dashboard Penjualan (Google Looker Studio)",
    description:
      "Merancang dashboard penjualan interaktif menggunakan Google Looker Studio untuk memantau performa transaksi, tren penjualan, dan kontribusi produk secara visual.",
    image: "../../dist/assets/img/porto2.png",
    techStack: ["Data Studio (Looker)", "Microsoft Excel"],
    githubUrl: "#",
    liveUrl: "https://datastudio.google.com/reporting/23656196-fb8d-4ce5-a5ca-8a04563fa277/page/vY7CG",
  },
  {
    id: 3,
    title: "Publikasi Artikel Ilmiah SINTA 3",
    description:
      "Mengkaji dan membandingkan performa algoritma Support Vector Machine (SVM) dan Logistic Regression dalam mengklasifikasikan sentimen komentar YouTube terkait Menteri Keuangan.",
    image: "../../dist/assets/img/porto3.png",
    techStack: ["Microsoft Word", "Python", "Google Colabs"],
    githubUrl: "#",
    liveUrl: "https://ejurnal.stmik-budidarma.ac.id/index.php/JSON/article/view/9632/4444",
  },
];

// ---- CONTACT SECTION ----
export const contactData = {
  heading: "Let's Work Together!",
  subheading:
    "Punya proyek seru atau ingin berkolaborasi? Jangan ragu untuk menghubungi saya. Saya akan membalas secepat mungkin.",
  email: "sirozulhuda18@gmail.com",
  linkedin: "https://linkedin.com/in/sirozul-huda",
  github: "https://github.com/sirozulhuda",
};
