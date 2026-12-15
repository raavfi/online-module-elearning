<div align="center">

# Online Module E-Learning

### Modul pembelajaran interaktif untuk siswa, dengan pemantauan aktivitas quiz untuk guru.

Portal e-learning statis yang menggabungkan materi, quiz, dan pencatatan progres melalui Supabase.

<p>
  <img src="https://img.shields.io/badge/HTML5-static%20site-e34f26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-responsive-1572b6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-ES%20modules-f7df1e?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Database-Supabase-3ecf8e?logo=supabase&logoColor=white" alt="Supabase">
  <img src="https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel&logoColor=white" alt="Vercel">
</p>

</div>

## Gambaran Proyek

Online Module E-Learning menyediakan dua pengalaman sesuai peran:

| Portal siswa | Dashboard guru |
|---|---|
| Menjelajahi materi dan subbab pembelajaran. | Melihat catatan aktivitas quiz siswa. |
| Menjawab quiz dan melihat hasilnya. | Memfilter aktivitas berdasarkan siswa atau modul. |
| Melihat status penyelesaian materi. | Memantau nilai dan status kelulusan. |

Tampilan dibuat responsif untuk desktop dan perangkat mobile. Frontend menggunakan HTML, CSS, dan JavaScript tanpa framework atau proses build.

## Preview

Tambahkan tangkapan layar ke folder `docs/` dengan nama berikut. Bagian ini siap menampilkan gambar setelah file tersedia:

| Tampilan | File screenshot |
|---|---|
| Portal siswa | `docs/preview-student.png` |
| Dashboard guru | `docs/preview-teacher.png` |

<!-- Setelah screenshot ditambahkan, tampilkan dengan:
![Preview portal siswa](docs/preview-student.png)
![Preview dashboard guru](docs/preview-teacher.png)
-->

## Arsitektur Sistem

```text
Siswa/Guru
    │
    ├── index.html → login.html / register.html
    ├── student.html → materi + quiz → Supabase (progress)
    └── teacher.html → filter aktivitas ← Supabase (users + progress)
                              │
                              └── assets/js/utils/supabase.js
                                  Supabase client via public anon key
```

Materi dan soal quiz didefinisikan di `assets/js/data/modules.js`. Akun dan progres dibaca atau ditulis melalui modul Supabase di `assets/js/data/users.js` dan `assets/js/utils/storage.js`. Sesi login disimpan di `sessionStorage`.

## Struktur Repository

```text
.
├── .gitignore
├── README.md
├── index.html
├── login.html
├── register.html
├── student.html
├── teacher.html
├── assets/
│   ├── css/
│   │   ├── auth.css
│   │   ├── components.css
│   │   ├── responsive.css
│   │   ├── student.css
│   │   ├── teacher.css
│   │   └── variables.css
│   ├── js/
│   │   ├── auth.js
│   │   ├── components.js
│   │   ├── data/
│   │   │   ├── modules.js
│   │   │   └── users.js
│   │   ├── student/
│   │   │   └── student.js
│   │   ├── teacher/
│   │   │   └── teacher.js
│   │   └── utils/
│   │       ├── storage.js
│   │       └── supabase.js
│   └── media/
│       └── Struktur Trigliserida.jpg
├── docs/
│   └── .gitkeep
└── supabase/
    └── 001_init.sql
```

## Setup Supabase

1. Buat proyek di [Supabase](https://supabase.com/).
2. Jalankan `supabase/001_init.sql` melalui **SQL Editor** untuk membuat tabel `users` dan `progress`, kebijakan RLS, serta akun demo.
3. Isi URL proyek dan public anon/publishable key di `assets/js/utils/supabase.js`.

Frontend memakai public anon key; jangan pernah menaruh service-role key atau kredensial server di JavaScript yang dikirim ke browser. Kebijakan pada skrip SQL saat ini mengizinkan operasi anon untuk aplikasi frontend statis. Tinjau kebijakan tersebut sebelum menggunakan data atau akun sungguhan.

## Menjalankan Secara Lokal

Jalankan situs melalui server HTTP lokal; modul JavaScript ES tidak berjalan dengan benar jika halaman dibuka langsung menggunakan `file://`. Pilih salah satu:

- **VS Code Live Server:** buka folder proyek di VS Code, lalu pilih **Go Live**.
- **Laragon:** letakkan folder proyek di direktori `www`, jalankan Laragon, lalu buka proyek melalui alamat lokal yang disediakan.
- **`npx serve .`:** dari root proyek, jalankan:

  ```bash
  npx serve .
  ```

  Buka alamat lokal yang ditampilkan di terminal.

## Deploy ke Vercel

1. Impor repository ini di [Vercel](https://vercel.com/).
2. Gunakan root repository sebagai **Root Directory** dan deploy sebagai situs statis.
3. Tidak diperlukan build command maupun output directory.
4. Pastikan URL Supabase dan public anon key sudah diatur di `assets/js/utils/supabase.js`, lalu deploy.
