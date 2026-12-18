/* ============================================
   TEACHER.JS - Logic untuk portal guru
   Monitoring aktivitas quiz siswa
   ============================================ */

import { getCurrentUser, clearCurrentUser, getAllQuizResults } from '../utils/storage.js';
import { getAllStudents } from '../data/users.js';
import { modules, getSubModuleById } from '../data/modules.js';
import { supabase } from '../utils/supabase.js';

// SVG icons
const CHECK_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
const CROSS_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
const INFO_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="8"></line></svg>`;

let currentUser = null;
let allStudents = [];
let allResults = [];
let filteredResults = [];
let activityLoadFailed = false;

// Init
async function init() {
    currentUser = getCurrentUser();

    // Redirect jika belum login atau bukan guru
    if (!currentUser || currentUser.role !== 'teacher') {
        window.location.href = 'index.html';
        return;
    }

    // Set nama user di header
    const teacherNameEl = document.getElementById('teacher-name');
    if (teacherNameEl) {
        teacherNameEl.textContent = currentUser.name.toUpperCase();
    }

    try {
        allStudents = await getAllStudents();
        await loadActivityLog();
    } catch (error) {
        console.error('Failed to load teacher dashboard data:', error);
        activityLoadFailed = true;
        renderActivityError('Gagal memuat data aktivitas. Periksa koneksi Supabase lalu muat ulang halaman.');
    }

    populateFilters();

    document.getElementById('student-filter')?.addEventListener('change', window.applyFilter);
    document.getElementById('module-filter')?.addEventListener('change', window.applyFilter);
    document.querySelector('.filter-btn')?.addEventListener('click', window.applyFilter);
}

// Load activity log
async function loadActivityLog() {
    const data = await getAllQuizResults();
    allResults = data;
    filteredResults = [...allResults];

    renderActivityTable();
}

function renderActivityError(message) {
    const tbody = document.getElementById('activity-body');
    if (!tbody) return;

    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 7;
    cell.className = 'empty-state';
    cell.setAttribute('role', 'alert');
    cell.textContent = message;
    row.appendChild(cell);
    tbody.replaceChildren(row);
}

// Populate filter dropdowns
function populateFilters() {
    const studentFilter = document.getElementById('student-filter');
    const moduleFilter = document.getElementById('module-filter');

    if (studentFilter) {
        studentFilter.innerHTML = '<option value="all">Semua siswa</option>';
        (Array.isArray(allStudents) ? allStudents : []).forEach(student => {
            const option = document.createElement('option');
            option.value = student.id;
            option.textContent = student.name;
            studentFilter.appendChild(option);
        });
    }

    if (moduleFilter) {
        moduleFilter.innerHTML = '<option value="all">Semua kelas</option>';
        modules.forEach(module => {
            const option = document.createElement('option');
            option.value = module.id;
            option.textContent = module.title;
            moduleFilter.appendChild(option);
        });
    }
}

// Render activity table
function renderActivityTable() {
    const tbody = document.getElementById('activity-body');
    if (!tbody) return;

    if (filteredResults.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <div class="empty-state-icon">${INFO_SVG}</div>
                    <div class="empty-state-message">Belum ada aktivitas quiz</div>
                </td>
            </tr>
        `;
        return;
    }

    // Sort by complete_at (newest first)
    const sortedResults = [...filteredResults].sort((a, b) =>
        new Date(b.complete_at || b.timestamp || 0) - new Date(a.complete_at || a.timestamp || 0)
    );

    tbody.innerHTML = sortedResults.map(result => {
        const userId = Number(result.user_id ?? result.studentId);
        const moduleId = Number(result.module_id ?? result.moduleId);
        const subModuleId = Number(result.sub_module_id ?? result.subModuleId);

        const student = (Array.isArray(allStudents) ? allStudents : []).find(
            s => Number(s.id) === userId
        );
        const module = modules.find(m => Number(m.id) === moduleId);
        const subModule = getSubModuleById(moduleId, subModuleId);
        const date = new Date(result.complete_at || result.timestamp || 0);
        const score = Number(result.quiz_score ?? result.score ?? 0);
        const totalQuestions = result.totalQuestions ?? subModule?.quiz?.questions?.length;
        const scoreText = totalQuestions ? `${score}/${totalQuestions}` : `${score}`;

        return `
            <tr>
                <td data-label="Siswa">${student ? student.name : `User #${userId}`}</td>
                <td data-label="Modul">${module ? module.title : `Modul ${moduleId}`}</td>
                <td data-label="Sub Bab">${subModule ? subModule.title : `Sub Bab ${subModuleId}`}</td>
                <td data-label="Quiz">Quiz ${subModuleId}</td>
                <td data-label="Skor">${scoreText}</td>
                <td data-label="Status">
                    <span class="status-${result.passed ? 'passed' : 'failed'}">
                        ${result.passed ? CHECK_SVG + ' Lulus' : CROSS_SVG + ' Tidak Lulus'}
                    </span>
                </td>
                <td data-label="Waktu">${isNaN(date.getTime()) ? '-' : formatDate(date)}</td>
            </tr>
        `;
    }).join('');
}

// Apply filters
window.applyFilter = function() {
    if (activityLoadFailed) return;

    const studentVal = document.getElementById('student-filter')?.value ?? 'all';
    const moduleVal = document.getElementById('module-filter')?.value ?? 'all';

    filteredResults = allResults.filter(result => {
        const resUserId = Number(result.user_id ?? result.studentId);
        const resModuleId = Number(result.module_id ?? result.moduleId);
        const matchStudent = studentVal === 'all' || studentVal === '' || resUserId === Number(studentVal);
        const matchModule = moduleVal === 'all' || moduleVal === '' || resModuleId === Number(moduleVal);
        return matchStudent && matchModule;
    });

    renderActivityTable();
};

// Format date
function formatDate(date) {
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('id-ID', options);
}

// Logout function
window.logout = async function() {
    clearCurrentUser();
    try {
        await supabase.auth.signOut();
    } catch (e) {
        console.warn('Supabase signOut error (non-blocking):', e.message);
    }
    window.location.href = 'index.html';
};

// Start app
document.addEventListener('DOMContentLoaded', init);