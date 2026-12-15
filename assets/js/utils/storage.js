/* ============================================
   STORAGE.JS - SessionStorage + Supabase Sync
   Mengelola data progress siswa (session-based)
   ============================================ */

import { supabase } from './supabase.js';

const STORAGE_KEYS = {
    CURRENT_USER: 'lms_current_user',
    CURRENT_USER_ID: 'lms_current_user_id',
    STUDENT_PROGRESS: 'lms_student_progress',
    QUIZ_RESULTS: 'lms_quiz_results'
};

export function saveCurrentUser(user) {
    sessionStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    sessionStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, user.id);
}

export function getCurrentUser() {
    const userStr = sessionStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return userStr ? JSON.parse(userStr) : null;
}

export function clearCurrentUser() {
    sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER_ID);
}

export function getCurrentUserId() {
    return sessionStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
}

// ===== PROGRESS (supabase sync) =====

export async function getStudentProgress(studentId, _modules) {
    const { data: progressData, error } = await supabase
        .from('progress')
        .select('*')
        .eq('user_id', studentId);

    if (error) {
        throw error;
    }

    const progressMap = {};
    (progressData || []).forEach(progress => {
        const moduleId = Number(progress.module_id);
        const subModuleId = Number(progress.sub_module_id);
        if (!Number.isFinite(moduleId) || !Number.isFinite(subModuleId)) return;
        if (!progressMap[moduleId]) {
            progressMap[moduleId] = [];
        }
        progressMap[moduleId].push(subModuleId);
    });

    const progressStr = sessionStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS);
    const sessionMap = progressStr ? JSON.parse(progressStr) : {};
    sessionMap[studentId] = progressMap;
    sessionStorage.setItem(STORAGE_KEYS.STUDENT_PROGRESS, JSON.stringify(sessionMap));

    return progressMap;
}

export async function saveStudentProgress(studentId, moduleId, subModuleId, quizScore, passed) {
    const { data: existing, error: checkErr } = await supabase
        .from('progress')
        .select('id')
        .eq('user_id', studentId)
        .eq('module_id', String(moduleId))
        .eq('sub_module_id', String(subModuleId))
        .single();

    if (checkErr && checkErr.code !== 'PGRST116') {
        throw checkErr;
    }

    const record = {
        user_id: studentId,
        module_id: String(moduleId),
        sub_module_id: String(subModuleId),
        quiz_score: quizScore || 0,
        passed: passed || false,
        complete_at: new Date().toISOString()
    };

    if (existing) {
        const { error: updateErr } = await supabase
            .from('progress')
            .update(record)
            .eq('id', existing.id);
        if (updateErr) throw updateErr;
    } else {
        const { error: insertErr } = await supabase
            .from('progress')
            .insert(record);
        if (insertErr) throw insertErr;
    }

    syncProgressToSession(studentId, moduleId, subModuleId);
}

function syncProgressToSession(studentId, moduleId, subModuleId) {
    const progressStr = sessionStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS);
    const progressMap = progressStr ? JSON.parse(progressStr) : {};
    
    if (!progressMap[studentId]) {
        progressMap[studentId] = {};
    }
    if (!progressMap[studentId][moduleId]) {
        progressMap[studentId][moduleId] = [];
    }
    if (!progressMap[studentId][moduleId].includes(subModuleId)) {
        progressMap[studentId][moduleId].push(subModuleId);
    }
    
    sessionStorage.setItem(STORAGE_KEYS.STUDENT_PROGRESS, JSON.stringify(progressMap));
}

export async function getProgressForStudent(studentId, moduleId, subModuleId) {
    const { data, error } = await supabase
        .from('progress')
        .select('*')
        .eq('user_id', studentId)
        .eq('module_id', String(moduleId))
        .eq('sub_module_id', String(subModuleId))
        .single();

    if (error && error.code !== 'PGRST116') {
        throw error;
    }
    return data || null;
}

// ===== QUIZ RESULTS =====

export async function saveQuizResult(studentId, moduleId, subModuleId, score, _totalQuestions, passed) {
    const record = {
        user_id: studentId,
        module_id: String(moduleId),
        sub_module_id: String(subModuleId),
        quiz_score: score || 0,
        passed: passed || false,
        complete_at: new Date().toISOString()
    };

    const { error } = await supabase
        .from('progress')
        .upsert(record, {
            onConflict: 'user_id,module_id,sub_module_id'
        });

    if (error) {
        throw error;
    }

    syncProgressToSession(studentId, moduleId, subModuleId);
}

export async function getQuizResultsByStudent(studentId) {
    const { data, error } = await supabase
        .from('progress')
        .select('*')
        .eq('user_id', studentId)
        .order('complete_at', { ascending: false });

    if (error) {
        throw error;
    }
    return data || [];
}

export async function getQuizResultByModule(studentId, moduleId, subModuleId) {
    const { data, error } = await supabase
        .from('progress')
        .select('*')
        .eq('user_id', studentId)
        .eq('module_id', String(moduleId))
        .eq('sub_module_id', String(subModuleId));

    if (error) {
        throw error;
    }
    return data || [];
}

export async function getAllQuizResults() {
    const { data, error } = await supabase
        .from('progress')
        .select('*')
        .order('complete_at', { ascending: false });
    if (error) {
        throw error;
    }
    return data || [];
}

// ===== CHECK COMPLETION =====

// sync versions — used in student.js render loops (no await needed)
export function isSubModuleCompletedSync(studentId, moduleId, subModuleId) {
    const progressStr = sessionStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS);
    const progressMap = progressStr ? JSON.parse(progressStr) : {};
    return progressMap[studentId]?.[moduleId]?.includes(subModuleId) || false;
}

export function getModuleCompletionPercentageSync(studentId, moduleId, totalSubModules) {
    const progressStr = sessionStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS);
    const progressMap = progressStr ? JSON.parse(progressStr) : {};
    const completed = progressMap[studentId]?.[moduleId]?.length || 0;
    return Math.round((completed / totalSubModules) * 100);
}

// Async wrappers are retained for existing callers.
export async function isSubModuleCompleted(studentId, moduleId, subModuleId) {
    return isSubModuleCompletedSync(studentId, moduleId, subModuleId);
}

export async function getModuleCompletionPercentage(studentId, moduleId, totalSubModules) {
    return getModuleCompletionPercentageSync(studentId, moduleId, totalSubModules);
}

// ===== CLEAR DATA =====

export function clearAllData() {
    sessionStorage.removeItem(STORAGE_KEYS.STUDENT_PROGRESS);
    sessionStorage.removeItem(STORAGE_KEYS.QUIZ_RESULTS);
}
