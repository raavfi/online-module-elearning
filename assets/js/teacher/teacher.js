/* ============================================
   TEACHER.JS - Logic untuk portal guru
   Monitoring aktivitas quiz siswa
   ============================================ */

import { getCurrentUser } from '../utils/storage.js';
import { getAllQuizResults } from '../utils/storage.js';
import { getAllStudents } from '../data/users.js';
import { modules, getSubModuleById } from '../data/modules.js';

let currentUser = null;
let allResults = [];
let filteredResults = [];

// Init
function init() {
    currentUser = getCurrentUser();
    
    // Redirect jika belum login atau bukan guru
    if (!currentUser || currentUser.role !== 'teacher') {
        window.location.href = 'index.html';
        return;
    }
    
    // Set nama user di header
    document.getElementById('teacher-name').textContent = currentUser.name.toUpperCase();
    
    // Load data
    loadActivityLog();
    populateFilters();
}

// Load activity log
function loadActivityLog() {
    allResults = getAllQuizResults();
    filteredResults = [...allResults];
    
    renderActivityTable();
}

// Populate filter dropdowns
function populateFilters() {
    const students = getAllStudents();
    const studentFilter = document.getElementById('student-filter');
    
    students.forEach(student => {
        const option = document.createElement('option');
        option.value = student.id;
        option.textContent = student.name;
        studentFilter.appendChild(option);
    });
    
    // Populate module filter
    const moduleFilter = document.getElementById('module-filter');
    modules.forEach(module => {
        const option = document.createElement('option');
        option.value = module.id;
        option.textContent = module.title;
        moduleFilter.appendChild(option);
    });
}

// Render activity table
function renderActivityTable() {
    const tbody = document.getElementById('activity-body');
    
    if (filteredResults.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <div class="empty-state-icon">📊</div>
                    <div class="empty-state-message">Belum ada aktivitas quiz</div>
                </td>
            </tr>
        `;
        return;
    }
    
    // Sort by timestamp (newest first)
    const sortedResults = [...filteredResults].sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
    );
    
    tbody.innerHTML = sortedResults.map(result => {
        const student = getAllStudents().find(s => s.id === result.studentId);
        const module = modules.find(m => m.id === result.moduleId);
        const subModule = getSubModuleById(result.moduleId, result.subModuleId);
        const date = new Date(result.timestamp);
        
        return `
            <tr>
                <td data-label="Siswa">${student ? student.name : 'Unknown'}</td>
                <td data-label="Modul">${module ? module.title : 'Unknown'}</td>
                <td data-label="Sub Bab">${subModule ? subModule.title : 'Unknown'}</td>
                <td data-label="Quiz">Quiz ${result.subModuleId}</td>
                <td data-label="Skor">${result.score}/${result.totalQuestions}</td>
                <td data-label="Status">
                    <span class="status-${result.passed ? 'passed' : 'failed'}">
                        ${result.passed ? '✓ Lulus' : '✗ Tidak Lulus'}
                    </span>
                </td>
                <td data-label="Waktu">${formatDate(date)}</td>
            </tr>
        `;
    }).join('');
}

// Apply filters
window.applyFilter = function() {
    const studentId = parseInt(document.getElementById('student-filter').value);
    const moduleId = parseInt(document.getElementById('module-filter').value);
    
    filteredResults = allResults.filter(result => {
        const matchStudent = isNaN(studentId) || result.studentId === studentId;
        const matchModule = isNaN(moduleId) || result.moduleId === moduleId;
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
window.logout = function() {
    if (confirm('Yakin ingin keluar?')) {
        localStorage.removeItem('lms_current_user');
        window.location.href = 'index.html';
    }
};

// Start app
init();
