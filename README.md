# LMS Modular - Learning Management System

LMS interaktif dengan interface siswa dan guru. Dibangun dengan HTML, CSS, dan vanilla JavaScript.

## 🚀 Fitur

### Portal Siswa
- ✅ Akses modul pembelajaran
- ✅ Scroll materi seperti NetAcad
- ✅ Quiz di akhir setiap sub bab (2-3 soal)
- ✅ Progress tracking otomatis
- ✅ Responsive (laptop & mobile)

### Portal Guru
- ✅ Monitor aktivitas siswa
- ✅ Lihat log quiz siswa
- ✅ Filter berdasarkan siswa/modul
- ✅ Dashboard sederhana

## 📁 Struktur Folder

```
lms-modular/
├── index.html              # Landing page & login
├── student.html            # Portal siswa
├── teacher.html            # Portal guru
├── README.md              # Dokumentasi ini
│
├── assets/
│   ├── css/
│   │   ├── variables.css  # ⚙️ EDIT WARNA DI SINI
│   │   ├── global.css     # Styling dasar
│   │   ├── components.css # Komponen UI
│   │   ├── student.css    # Style portal siswa
│   │   └── teacher.css    # Style portal guru
│   │
│   └── js/
│       ├── app.js         # Router & login
│       │
│       ├── data/
│       │   ├── modules.js  # ⚙️ EDIT MATERI & QUIZ DI SINI
│       │   └── users.js    # Data user demo
│       │
│       ├── utils/
│       │   └── storage.js  # LocalStorage functions
│       │
│       ├── student/
│       │   └── student.js  # Logic portal siswa
│       │
│       └── teacher/
│           └── teacher.js  # Logic portal guru
```

## 🎨 Cara Edit Warna

Buka file `assets/css/variables.css` dan edit bagian ini:

```css
:root {
    /* Primary Colors - Warna utama */
    --color-primary: #3b82f6;        /* Biru */
    --color-primary-hover: #2563eb;  /* Biru gelap */
    --color-primary-light: #dbeafe;  /* Biru muda */
    
    /* Secondary Colors */
    --color-secondary: #8b5cf6;      /* Ungu */
    
    /* Success/Error/Warning */
    --color-success: #10b981;        /* Hijau */
    --color-error: #ef4444;          /* Merah */
    --color-warning: #f59e0b;        /* Kuning */
    
    /* Background & Text */
    --color-background: #ffffff;     /* Putih */
    --color-text: #1f2937;          /* Hitam */
}
```

## 📚 Cara Edit Materi & Quiz

Buka file `assets/js/data/modules.js`:

### Tambah Modul Baru:
```javascript
{
    id: 3,  // ID unik
    title: "Modul 3: Judul Modul",
    description: "Deskripsi singkat",
    locked: false,
    subModules: [ /* isi sub modul */ ]
}
```

### Tambah Sub Modul:
```javascript
{
    id: 1,
    title: "3.1 Judul Sub Bab",
    content: `
        <h2>Judul</h2>
        <p>Isi materi di sini...</p>
        <ul>
            <li>Point 1</li>
            <li>Point 2</li>
        </ul>
    `,
    quiz: {
        questions: [ /* isi soal */ ],
        passingScore: 2  // Minimal benar untuk lulus
    }
}
```

### Tambah Soal Quiz:
```javascript
{
    id: 1,
    question: "Pertanyaan di sini?",
    options: [
        "Pilihan A",
        "Pilihan B",
        "Pilihan C",
        "Pilihan D"
    ],
    correctAnswer: 0  // Index jawaban benar (0 = A, 1 = B, dst)
}
```

## 👥 Akun Demo

Gunakan akun ini untuk testing di login page:

### Siswa (Student Portal)
- **Email:** `ahmad@student.com`
- **Password:** `student123`

Akun siswa lain:
- `siti@student.com` / `student123`
- `budi@student.com` / `student123`

### Guru (Teacher Portal)
- **Email:** `sarah@teacher.com`
- **Password:** `teacher123`

## 🚀 Cara Menjalankan

1. Buka browser: `http://localhost:3000`
2. Login dengan salah satu akun demo di atas
3. Selesai!

**Catatan:** Jika error, pastikan Vite dev server sudah berjalan:
```bash
npm run dev
```

## 📱 Responsive

Web otomatis menyesuaikan tampilan untuk:
- 💻 Desktop/Laptop
- 📱 Tablet
- 📱 Mobile

## 💾 Data Storage

Data progress dan quiz tersimpan di **localStorage** browser. Data akan hilang jika:
- Clear browser cache
- Menggunakan private/incognito mode
- Pindah browser/device

Untuk production, ganti dengan backend API.

## ⚙️ Kustomisasi Lanjutan

### Edit Layout:
- `assets/css/global.css` - Grid, spacing, container

### Edit Komponen:
- `assets/css/components.css` - Button, card, input, dll

### Edit Fungsi:
- `assets/js/student/student.js` - Logic siswa
- `assets/js/teacher/teacher.js` - Logic guru
- `assets/js/utils/storage.js` - Data management

## 📋 Catatan

- ✅ Ultra modular & terstruktur
- ✅ Komentar lengkap di setiap file
- ✅ Mudah di-edit tanpa coding mendalam
- ✅ Siap pakai tanpa build tool
- ⚠️ Untuk production, tambahkan backend API
- ⚠️ Untuk production, tambahkan proper authentication

## 🆘 Troubleshooting

**Quiz tidak muncul?**
- Cek `modules.js`, pastikan property `quiz` ada

**Progress tidak tersimpan?**
- Cek localStorage tidak disabled di browser
- Jangan gunakan incognito mode

**Styling tidak muncul?**
- Cek path CSS di HTML sudah benar
- Refresh browser (Ctrl+F5)

---

**Dibuat dengan ❤️ menggunakan vanilla HTML, CSS, JS**
