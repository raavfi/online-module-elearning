/* ============================================
   USERS.JS - Data user untuk demo & registrasi lokal
   Ganti dengan backend API untuk production
   ============================================ */

import {
    getRegisteredUsers,
    saveRegisteredUsers,
    getCredentials,
    saveCredentials
} from '../utils/storage.js';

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

function sanitizeSessionUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };
}

// Fungsi untuk validasi login (demo users + user yang baru register)
export function validateLogin(email, password) {
    const normalizedEmail = email.trim().toLowerCase();

    // Cek di data siswa demo
    const student = students.find(
        s => s.email.toLowerCase() === normalizedEmail && s.password === password
    );
    if (student) {
        return { success: true, user: sanitizeSessionUser(student) };
    }

    // Cek di data guru demo
    const teacher = teachers.find(
        t => t.email.toLowerCase() === normalizedEmail && t.password === password
    );
    if (teacher) {
        return { success: true, user: sanitizeSessionUser(teacher) };
    }

    // Cek di localStorage (user yang mendaftar via register.html)
    const credentials = getCredentials();
    const registeredUsers = getRegisteredUsers();

    const cred = credentials.find(
        c => c.email.toLowerCase() === normalizedEmail && c.password === password
    );
    if (cred) {
        const foundUser = registeredUsers.find(u => u.id === cred.userId);
        if (foundUser) {
            return { success: true, user: sanitizeSessionUser(foundUser) };
        }
    }

    return { success: false, message: "Email atau password salah!" };
}

// Fungsi untuk registrasi siswa baru
export function registerStudent(fullname, email, password) {
    const trimmedName = fullname.trim();
    const trimmedEmail = email.trim();
    const normalizedEmail = trimmedEmail.toLowerCase();

    if (!trimmedName || !trimmedEmail || !password) {
        return { success: false, message: "Semua field harus diisi!" };
    }

    if (password.length < 6) {
        return { success: false, message: "Password minimal 6 karakter!" };
    }

    if (!trimmedEmail.includes('@')) {
        return { success: false, message: "Email tidak valid!" };
    }

    const registeredUsers = getRegisteredUsers();
    const emailTakenInDemo =
        students.some(s => s.email.toLowerCase() === normalizedEmail) ||
        teachers.some(t => t.email.toLowerCase() === normalizedEmail);
    const emailTakenInRegistered = registeredUsers.some(
        u => u.email.toLowerCase() === normalizedEmail
    );

    if (emailTakenInDemo || emailTakenInRegistered) {
        return { success: false, message: "Email sudah terdaftar!" };
    }

    // Pastikan ID unik dan tidak bertabrakan dengan ID demo students (1, 2, 3)
    const maxDemoId = students.reduce((max, s) => Math.max(max, s.id), 0);
    const maxRegisteredId = registeredUsers.reduce(
        (max, u) => Math.max(max, Number(u.id) || 0),
        0
    );
    const nextId = Math.max(maxDemoId, maxRegisteredId) + 1;

    const newUser = {
        id: nextId,
        name: trimmedName,
        email: trimmedEmail,
        role: "student",
        created: new Date().toISOString()
    };

    const credentials = getCredentials();
    credentials.push({
        email: trimmedEmail,
        password: password,
        userId: newUser.id
    });

    registeredUsers.push(newUser);
    saveRegisteredUsers(registeredUsers);
    saveCredentials(credentials);

    return { success: true, user: sanitizeSessionUser(newUser) };
}

// Fungsi untuk mendapatkan user berdasarkan ID
export function getUserById(userId) {
    const student = students.find(s => s.id === userId);
    if (student) return student;

    const registeredUser = getRegisteredUsers().find(u => u.id === userId);
    if (registeredUser) return registeredUser;

    const teacher = teachers.find(t => t.id === userId);
    return teacher || null;
}

// Fungsi untuk mendapatkan semua siswa (untuk teacher dashboard)
export function getAllStudents() {
    const registeredStudents = getRegisteredUsers().filter(u => u.role === 'student');
    return [...students, ...registeredStudents];
}
