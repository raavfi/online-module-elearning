/* ============================================
   STORAGE.JS - LocalStorage utility functions
   Mengelola data progress siswa
   ============================================ */

const STORAGE_KEYS = {
    CURRENT_USER: 'lms_current_user',
    USERS: 'lms_users',
    CREDENTIALS: 'lms_credentials',
    STUDENT_PROGRESS: 'lms_student_progress',
    QUIZ_RESULTS: 'lms_quiz_results'
};

// ===== USER MANAGEMENT =====

export function saveCurrentUser(user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
}

export function getCurrentUser() {
    const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return userStr ? JSON.parse(userStr) : null;
}

export function clearCurrentUser() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

export function getRegisteredUsers() {
    const usersStr = localStorage.getItem(STORAGE_KEYS.USERS);
    return usersStr ? JSON.parse(usersStr) : [];
}

export function saveRegisteredUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

export function getCredentials() {
    const credsStr = localStorage.getItem(STORAGE_KEYS.CREDENTIALS);
    return credsStr ? JSON.parse(credsStr) : [];
}

export function saveCredentials(credentials) {
    localStorage.setItem(STORAGE_KEYS.CREDENTIALS, JSON.stringify(credentials));
}

// ===== STUDENT PROGRESS =====

export function getStudentProgress(studentId) {
    const allProgress = getAllProgress();
    return allProgress[studentId] || {};
}

export function getAllProgress() {
    const progressStr = localStorage.getItem(STORAGE_KEYS.STUDENT_PROGRESS);
    return progressStr ? JSON.parse(progressStr) : {};
}

export function saveStudentProgress(studentId, moduleId, subModuleId) {
    const allProgress = getAllProgress();
    
    if (!allProgress[studentId]) {
        allProgress[studentId] = {};
    }
    
    if (!allProgress[studentId][moduleId]) {
        allProgress[studentId][moduleId] = [];
    }
    
    // Tambahkan subModuleId jika belum ada
    if (!allProgress[studentId][moduleId].includes(subModuleId)) {
        allProgress[studentId][moduleId].push(subModuleId);
    }
    
    localStorage.setItem(STORAGE_KEYS.STUDENT_PROGRESS, JSON.stringify(allProgress));
}

// ===== QUIZ RESULTS =====

export function saveQuizResult(studentId, moduleId, subModuleId, score, totalQuestions, passed) {
    const allResults = getAllQuizResults();
    
    const result = {
        studentId,
        moduleId,
        subModuleId,
        score,
        totalQuestions,
        passed,
        timestamp: new Date().toISOString()
    };
    
    allResults.push(result);
    
    localStorage.setItem(STORAGE_KEYS.QUIZ_RESULTS, JSON.stringify(allResults));
    
    // Jika lulus, simpan progress
    if (passed) {
        saveStudentProgress(studentId, moduleId, subModuleId);
    }
}

export function getAllQuizResults() {
    const resultsStr = localStorage.getItem(STORAGE_KEYS.QUIZ_RESULTS);
    return resultsStr ? JSON.parse(resultsStr) : [];
}

export function getQuizResultsByStudent(studentId) {
    const allResults = getAllQuizResults();
    return allResults.filter(r => r.studentId === studentId);
}

export function getQuizResultByModule(studentId, moduleId, subModuleId) {
    const allResults = getAllQuizResults();
    return allResults.filter(r => 
        r.studentId === studentId && 
        r.moduleId === moduleId && 
        r.subModuleId === subModuleId
    );
}

// ===== CHECK COMPLETION =====

export function isSubModuleCompleted(studentId, moduleId, subModuleId) {
    const progress = getStudentProgress(studentId);
    return progress[moduleId] && progress[moduleId].includes(subModuleId);
}

export function getModuleCompletionPercentage(studentId, moduleId, totalSubModules) {
    const progress = getStudentProgress(studentId);
    const completed = progress[moduleId] ? progress[moduleId].length : 0;
    return Math.round((completed / totalSubModules) * 100);
}

// ===== CLEAR DATA (untuk reset/testing) =====

export function clearAllData() {
    localStorage.removeItem(STORAGE_KEYS.STUDENT_PROGRESS);
    localStorage.removeItem(STORAGE_KEYS.QUIZ_RESULTS);
}

// Auto clear untuk testing (hapus di production)
// clearAllData();
