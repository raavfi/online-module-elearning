/* ============================================
   USERS.JS - Data user untuk demo & registrasi lokal
   Ganti dengan backend API untuk production
   ============================================ */

import { supabase, sha256 } from '../utils/supabase.js';

function sanitizeSessionUser(user) {
    return { id: user.id, name: user.name, email: user.email, role: user.role };
}

// Fungsi untuk validasi login — 100% Supabase
export async function validateLogin(email, password) {
    const normalizedEmail = email.trim().toLowerCase();
    const hashedPassword = await sha256(password);

    // Cek di Supabase
    const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', normalizedEmail)
        .eq('password', hashedPassword)
        .single();

    if (user) {
        return { success: true, user: sanitizeSessionUser(user) };
    }

    return { success: false, message: "Email atau password salah!" };
}

// Fungsi untuk registrasi siswa baru
export async function registerStudent(fullname, email, password) {
    const trimmedName = fullname.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const hashedPassword = await sha256(password);

    if (!trimmedName || !trimmedEmail || !password) {
        return { success: false, message: "Semua field harus diisi!" };
    }

    if (password.length < 6) {
        return { success: false, message: "Password minimal 6 karakter!" };
    }

    if (!trimmedEmail.includes('@')) {
        return { success: false, message: "Email tidak valid!" };
    }

    // Cek apakah email sudah terdaftar di Supabase
    const { data: existingUsers, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', trimmedEmail);

    if (existingUsers && existingUsers.length > 0) {
        return { success: false, message: "Email sudah terdaftar!" };
    }

    const { error: insertError } = await supabase
        .from('users')
        .insert([{ name: trimmedName, email: trimmedEmail, password: hashedPassword, role: 'student' }]);

    if (insertError) {
        return { success: false, message: "Gagal mendaftar: " + insertError.message };
    }

    // Fetch user yang baru diinsert untuk mendapatkan ID
    const { data: newUser } = await supabase
        .from('users')
        .select('*')
        .eq('email', trimmedEmail)
        .single();

    if (!newUser) {
        return { success: false, message: "Gagal mendaftar" };
    }

    return { success: true, user: sanitizeSessionUser(newUser) };
}

// Fungsi untuk mendapatkan user berdasarkan ID — 100% Supabase
export async function getUserById(userId) {
    const { data: user } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

    return user || null;
}

// Fungsi untuk mendapatkan semua siswa (untuk teacher dashboard) — 100% Supabase
export async function getAllStudents() {
    const { data: registeredStudents } = await supabase
        .from('users')
        .select('*')
        .eq('role', 'student');

    return registeredStudents || [];
}
