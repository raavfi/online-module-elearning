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
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (!normalizedEmail || typeof password !== 'string' || !password) {
        return { success: false, message: 'Email atau password salah!' };
    }

    const hashedPassword = await sha256(password);

    const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', normalizedEmail)
        .eq('password', hashedPassword)
        .single();

    if (error && error.code !== 'PGRST116') {
        throw error;
    }

    if (user) {
        return { success: true, user: sanitizeSessionUser(user) };
    }

    return { success: false, message: "Email atau password salah!" };
}

// Fungsi untuk registrasi siswa baru
export async function registerStudent(fullname, email, password) {
    const trimmedName = typeof fullname === 'string' ? fullname.trim() : '';
    const trimmedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!trimmedName || !trimmedEmail || typeof password !== 'string' || !password) {
        return { success: false, message: "Semua field harus diisi!" };
    }

    if (password.length < 6) {
        return { success: false, message: "Password minimal 6 karakter!" };
    }

    if (!trimmedEmail.includes('@')) {
        return { success: false, message: "Email tidak valid!" };
    }

    const hashedPassword = await sha256(password);
    const { data: existingUsers, error } = await supabase
        .from('users')
        .select('id')
        .eq('email', trimmedEmail);

    if (error) {
        throw error;
    }

    if (existingUsers && existingUsers.length > 0) {
        return { success: false, message: "Email sudah terdaftar!" };
    }

    const { error: insertError } = await supabase
        .from('users')
        .insert([{ name: trimmedName, email: trimmedEmail, password: hashedPassword, role: 'student' }]);

    if (insertError) {
        return { success: false, message: "Gagal mendaftar: " + insertError.message };
    }

    const { data: newUser, error: fetchError } = await supabase
        .from('users')
        .select('id, name, email, role')
        .eq('email', trimmedEmail)
        .single();

    if (fetchError) {
        throw fetchError;
    }

    if (!newUser) {
        throw new Error('Akun berhasil dibuat, tetapi data akun tidak dapat dimuat.');
    }

    return { success: true, user: sanitizeSessionUser(newUser) };
}

// Fungsi untuk mendapatkan user berdasarkan ID — 100% Supabase
export async function getUserById(userId) {
    const { data: user, error } = await supabase
        .from('users')
        .select('id, name, email, role')
        .eq('id', userId)
        .single();

    if (error && error.code !== 'PGRST116') {
        throw error;
    }

    return user || null;
}

// Fungsi untuk mendapatkan semua siswa (untuk teacher dashboard) — 100% Supabase
export async function getAllStudents() {
    const { data: registeredStudents, error } = await supabase
        .from('users')
        .select('id, name, email, role')
        .eq('role', 'student');

    if (error) {
        throw error;
    }

    return registeredStudents || [];
}
