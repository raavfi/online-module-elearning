/* ============================================
   USERS.JS - Data user untuk demo
   Ganti dengan backend API untuk production
   ============================================ */

// Data siswa untuk demo
export const students = [
    {
        id: 1,
        name: "Ahmad Rizki",
        email: "ahmad@student.com",
        password: "student123", // Untuk demo saja, jangan simpan password plain text di production
        role: "student"
    },
    {
        id: 2,
        name: "Siti Aminah",
        email: "siti@student.com",
        password: "student123",
        role: "student"
    },
    {
        id: 3,
        name: "Budi Santoso",
        email: "budi@student.com",
        password: "student123",
        role: "student"
    }
];

// Data guru untuk demo
export const teachers = [
    {
        id: 1,
        name: "Ibu Sarah",
        email: "sarah@teacher.com",
        password: "teacher123", // Untuk demo saja
        role: "teacher"
    }
];

// Fungsi untuk validasi login
export function validateLogin(email, password) {
    // Cek di data siswa
    const student = students.find(s => s.email === email && s.password === password);
    if (student) {
        return { success: true, user: student };
    }
    
    // Cek di data guru
    const teacher = teachers.find(t => t.email === email && t.password === password);
    if (teacher) {
        return { success: true, user: teacher };
    }
    
    return { success: false, message: "Email atau password salah" };
}

// Fungsi untuk mendapatkan user berdasarkan ID
export function getUserById(userId) {
    const student = students.find(s => s.id === userId);
    if (student) return student;
    
    const teacher = teachers.find(t => t.id === userId);
    return teacher || null;
}

// Fungsi untuk mendapatkan semua siswa (untuk teacher dashboard)
export function getAllStudents() {
    return students;
}
