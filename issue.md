# 🚀 Build Responsive Portfolio Website

## 📋 Overview

Buat sebuah website **portfolio pribadi yang responsif** menggunakan teknologi berikut:

- **React.js** — untuk membangun tampilan (UI) berbasis komponen
- **Tailwind CSS** — untuk styling yang cepat dan konsisten
- **Framer Motion** — untuk animasi dan transisi yang keren

> **Catatan untuk developer:** Semua data (bio, pengalaman, proyek, kontak) akan diisi dengan **mock data (data palsu sementara)** terlebih dahulu. Data asli akan diupdate di lain waktu. Fokus dulu pada **struktur dan tampilan**.

---

## 📄 Halaman yang Harus Dibuat

Website terdiri dari **5 section/halaman** dalam satu halaman (Single Page Application):

| No | Halaman | Deskripsi Singkat |
|----|---------|-------------------|
| 1 | **Home** | Halaman utama / hero section |
| 2 | **About** | Tentang diri / profil singkat |
| 3 | **Experience** | Riwayat pengalaman kerja / pendidikan |
| 4 | **Projects** | Daftar proyek yang pernah dibuat |
| 5 | **Contact Me** | Form atau info untuk dihubungi |

---

## 🗂️ Struktur Folder yang Direkomendasikan

```
src/
├── components/
│   ├── Navbar.jsx          # Navigasi atas
│   ├── Hero.jsx            # Section Home
│   ├── About.jsx           # Section About
│   ├── Experience.jsx      # Section Experience
│   ├── Projects.jsx        # Section Projects
│   ├── Contact.jsx         # Section Contact Me
│   └── Footer.jsx          # Footer bawah
├── data/
│   └── mockData.js         # Semua mock data disimpan di sini
├── App.jsx
└── main.jsx
```

---

## 📦 Dependencies yang Digunakan

Install dengan perintah berikut:

```bash
npm create vite@latest portfolio -- --template react
cd portfolio
npm install
npm install tailwindcss @tailwindcss/vite
npm install framer-motion
npm install react-icons
```

> **Tailwind CSS v4** sudah menggunakan plugin vite, tidak perlu config manual seperti versi lama.

---

## 🧩 Detail Setiap Section

### 1. 🏠 Navbar
- Logo / nama di kiri
- Link navigasi di kanan: Home, About, Experience, Projects, Contact
- Navbar **sticky** (tetap di atas saat scroll)
- Responsive: tampilkan hamburger menu di mobile
- Animasi: fade-in dari atas saat halaman load

---

### 2. 🏠 Section: Home (Hero)

**Tampilan:**
- Teks sambutan besar, contoh: `"Hi, I'm [Nama] 👋"`
- Sub-teks profesi, contoh: `"Full Stack Developer"`
- Tombol CTA: `"View My Work"` dan `"Contact Me"`
- Bisa ditambahkan ilustrasi / foto profil di sisi kanan

**Mock Data (di `mockData.js`):**
```js
export const heroData = {
  greeting: "Hi, I'm",
  name: "Sirozul HD",
  title: "Full Stack Developer",
  subtitle: "I build responsive and interactive web applications.",
  ctaPrimary: "View My Work",
  ctaSecondary: "Contact Me",
  profileImage: "https://placehold.co/400x400?text=Photo", // ganti nanti
};
```

**Animasi (Framer Motion):**
- Teks muncul dengan efek **fade-in + slide-up** secara berurutan (stagger)
- Tombol muncul setelah teks

---

### 3. 👤 Section: About

**Tampilan:**
- Foto profil di sisi kiri
- Deskripsi singkat tentang diri di sisi kanan
- Daftar skill / teknologi yang dikuasai (dalam bentuk badge/tag)

**Mock Data:**
```js
export const aboutData = {
  bio: "Saya adalah seorang developer yang passionate dalam membuat aplikasi web yang modern dan user-friendly. Saya gemar belajar teknologi baru dan suka memecahkan masalah dengan kode.",
  skills: [
    "React.js", "Node.js", "Tailwind CSS",
    "JavaScript", "TypeScript", "PostgreSQL",
    "Git", "REST API", "Framer Motion"
  ],
  profileImage: "https://placehold.co/400x400?text=Photo",
};
```

**Animasi:**
- Foto muncul dari kiri, teks muncul dari kanan saat scroll masuk ke section ini (gunakan `whileInView` dari Framer Motion)

---

### 4. 💼 Section: Experience

**Tampilan:**
- Timeline vertikal (garis di tengah atau di kiri)
- Setiap item berisi: **Jabatan**, **Perusahaan**, **Periode**, **Deskripsi singkat**

**Mock Data:**
```js
export const experienceData = [
  {
    id: 1,
    role: "Frontend Developer",
    company: "PT. Contoh Teknologi",
    period: "Jan 2024 – Sekarang",
    description: "Membangun UI responsif menggunakan React.js dan Tailwind CSS. Berkolaborasi dengan tim backend untuk integrasi REST API.",
  },
  {
    id: 2,
    role: "Junior Web Developer",
    company: "Startup XYZ",
    period: "Jun 2023 – Des 2023",
    description: "Mengembangkan fitur-fitur website menggunakan HTML, CSS, dan JavaScript vanilla.",
  },
  {
    id: 3,
    role: "Intern Web Developer",
    company: "Agency Kreatif ABC",
    period: "Jan 2023 – Mei 2023",
    description: "Membantu tim dalam membuat landing page dan mengelola konten website klien.",
  },
];
```

**Animasi:**
- Setiap item timeline muncul bergantian saat di-scroll (efek stagger + slide-in)

---

### 5. 🛠️ Section: Projects

**Tampilan:**
- Grid kartu proyek (2–3 kolom di desktop, 1 kolom di mobile)
- Setiap kartu berisi: **Gambar thumbnail**, **Nama proyek**, **Deskripsi singkat**, **Tech stack**, **Tombol** (GitHub & Live Demo)

**Mock Data:**
```js
export const projectsData = [
  {
    id: 1,
    title: "E-Commerce App",
    description: "Aplikasi belanja online dengan fitur keranjang, autentikasi, dan pembayaran.",
    image: "https://placehold.co/600x400?text=Project+1",
    techStack: ["React.js", "Node.js", "MongoDB"],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: 2,
    title: "Task Manager",
    description: "Aplikasi manajemen tugas dengan fitur drag-and-drop dan notifikasi real-time.",
    image: "https://placehold.co/600x400?text=Project+2",
    techStack: ["Next.js", "Prisma", "PostgreSQL"],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Dashboard cuaca yang menampilkan data dari OpenWeatherMap API secara real-time.",
    image: "https://placehold.co/600x400?text=Project+3",
    techStack: ["React.js", "Tailwind CSS", "REST API"],
    githubUrl: "#",
    liveUrl: "#",
  },
];
```

**Animasi:**
- Kartu muncul dengan efek **fade-in + scale-up** saat masuk viewport
- Hover efek: sedikit membesar / naik (CSS `hover:scale` atau `whileHover` Framer Motion)

---

### 6. 📬 Section: Contact Me

**Tampilan:**
- Teks ajakan seperti `"Let's Work Together!"`
- Form sederhana: Nama, Email, Pesan, Tombol Kirim
- Di sisi lain (atau di bawah form): tampilkan info kontak (email, LinkedIn, GitHub)
- Form tidak perlu fungsional dulu — cukup tampilan (bisa ditambahkan `mailto:` di tombol kirim)

**Mock Data:**
```js
export const contactData = {
  heading: "Let's Work Together!",
  subheading: "Punya proyek seru atau ingin berkolaborasi? Jangan ragu untuk menghubungi saya.",
  email: "sirozul@example.com",
  linkedin: "https://linkedin.com/in/sirozulhd",
  github: "https://github.com/sirozulhd",
};
```

**Animasi:**
- Form muncul dari bawah saat scroll
- Tombol kirim punya efek hover

---

### 7. 🦶 Footer

- Teks copyright: `© 2025 Sirozul HD. All Rights Reserved.`
- Icon sosial media kecil (GitHub, LinkedIn)
- Desain minimalis

---

## 🎨 Panduan Desain

| Elemen | Rekomendasi |
|--------|-------------|
| **Warna utama** | Bisa pilih satu accent color (misal: biru `#3B82F6`, ungu `#8B5CF6`, atau hijau `#10B981`) |
| **Font** | Gunakan Google Fonts: `Inter` atau `Poppins` |
| **Background** | Dark mode (gelap) atau Light mode — pilih salah satu, konsisten |
| **Border radius** | Pakai `rounded-xl` atau `rounded-2xl` untuk kartu |
| **Spacing** | Gunakan section padding `py-20` untuk jarak antar section |

---

## ✅ Acceptance Criteria (Kriteria Selesai)

Tugas ini dianggap selesai jika:

- [ ] Semua 5 section tampil di halaman (Home, About, Experience, Projects, Contact)
- [ ] Website **responsif** di mobile (min. 375px), tablet, dan desktop
- [ ] Navbar bisa digunakan untuk scroll ke masing-masing section
- [ ] Semua section menggunakan **mock data** dari `mockData.js`
- [ ] Minimal ada **3 animasi** menggunakan Framer Motion
- [ ] Tidak ada error di console browser
- [ ] Kode rapi, menggunakan komponen terpisah per section

---

## 🚫 Yang Belum Perlu Dikerjakan (Out of Scope)

- ❌ Backend / API nyata
- ❌ Form contact yang benar-benar mengirim email
- ❌ Data asli (bio, foto, project, pengalaman nyata) — akan diisi nanti
- ❌ Deploy ke hosting — akan dikerjakan terpisah

---

## 📌 Catatan Tambahan

- Semua **data mock** harus diletakkan di file `src/data/mockData.js` agar mudah diupdate nanti tanpa harus menyentuh banyak file.
- Gunakan **komponen terpisah** untuk setiap section agar kode lebih mudah dibaca dan dikelola.
- Jika ada yang kurang jelas, cek dulu ke dokumentasi resmi:
  - React: https://react.dev
  - Tailwind CSS: https://tailwindcss.com/docs
  - Framer Motion: https://www.framer.com/motion/

---

**Label:** `enhancement` `good first issue` `frontend`  
**Assignee:** *(TBD)*  
**Milestone:** v1.0 — Initial Portfolio Build
