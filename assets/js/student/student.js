/* ============================================
   STUDENT.JS - Logic untuk portal siswa
   ============================================ */

import { modules, getSubModuleById } from '../data/modules.js';
import { getCurrentUser } from '../utils/storage.js';
import { 
    getStudentProgress, 
    saveQuizResult, 
    isSubModuleCompleted,
    getModuleCompletionPercentage 
} from '../utils/storage.js';

let currentUser = null;
let currentModule = null;
let currentSubModule = null;
let quizAnswers = {};

// Init
function init() {
    currentUser = getCurrentUser();
    
    // Redirect jika belum login atau bukan siswa
    if (!currentUser || currentUser.role !== 'student') {
        window.location.href = 'index.html';
        return;
    }
    
    // Set nama user di header
    document.getElementById('student-name').textContent = currentUser.name.toUpperCase();
    
    // Render module list dan content
    loadFirstModule();
    renderModuleList();
}

// Track expanded modules
let expandedModules = new Set();

// Render daftar modul di sidebar
function renderModuleList() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    
    // Render BAB buttons dengan expandable submenu
    sidebar.innerHTML = modules.map((module, index) => {
        const isActive = currentModule && currentModule.id === module.id;
        const hasSubs = module.subModules.length > 0;
        
        // Single page module (no submodules)
        if (!hasSubs) {
            return `
                <button class="bab-pill ${isActive ? 'active' : ''} ${module.locked ? 'locked' : ''}" 
                        onclick="${module.locked ? '' : `loadModule(${module.id})`}"
                        ${module.locked ? 'disabled' : ''}>
                    <span class="bab-title">${module.locked ? '🔒 ' : ''}${module.title}</span>
                    <span class="bab-subtitle">${module.description}</span>
                </button>
            `;
        }
        
        // Module with submodules - toggle expand on click
        const isExpanded = expandedModules.has(module.id);
        const subMenuHTML = module.subModules.map((sub, subIndex) => {
            const isSubActive = currentSubModule && currentSubModule.id === sub.id;
            const isCompleted = isSubModuleCompleted(currentUser.id, module.id, sub.id);
            
            return `
                <button class="subbab-item ${isSubActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}"
                        onclick="event.stopPropagation(); loadSubModule(${module.id}, ${sub.id})">
                    <span class="subbab-indicator">${isCompleted ? '✓' : ''}</span>
                    <span class="subbab-title">${sub.title}</span>
                </button>
            `;
        }).join('');
        
        return `
            <div class="bab-group ${isExpanded ? 'expanded' : ''}">
                <button class="bab-pill ${isActive ? 'active' : ''} ${module.locked ? 'locked' : ''}" 
                        onclick="${module.locked ? '' : `toggleModuleExpand(${module.id})`}"
                        ${module.locked ? 'disabled' : ''}>
                    <span class="bab-title">${module.locked ? '🔒 ' : ''}${module.title}</span>
                    <span class="bab-subtitle">${module.description}</span>
                    <span class="bab-expand-icon">${isExpanded ? '▼' : '▶'}</span>
                </button>
                <div class="subbab-list ${isExpanded ? 'visible' : ''}">
                    ${subMenuHTML}
                </div>
            </div>
        `;
    }).join('');
}

// Toggle module expand/collapse
window.toggleModuleExpand = function(moduleId) {
    if (expandedModules.has(moduleId)) {
        expandedModules.delete(moduleId);
    } else {
        expandedModules.add(moduleId);
    }
    renderModuleList();
};

// Load modul pertama
function loadFirstModule() {
    if (modules.length > 0) {
        loadModule(modules[0].id);
    }
}

// Load modul berdasarkan ID
window.loadModule = function(moduleId) {
    currentModule = modules.find(m => m.id === moduleId);
    
    if (!currentModule) return;
    
    // Single page module (no submodules)
    if (currentModule.subModules.length === 0 && currentModule.content) {
        const contentArea = document.getElementById('learning-content');
        contentArea.innerHTML = `
            <div class="content-header">
                <h1 class="content-title">${currentModule.title}</h1>
                <div class="content-meta">
                    <span>📚 ${currentModule.description}</span>
                </div>
            </div>
            
            <div class="material-content">
                ${currentModule.content}
            </div>
        `;
        currentSubModule = null;
    } else if (currentModule.subModules.length > 0) {
        // Load sub modul pertama
        loadSubModule(currentModule.id, currentModule.subModules[0].id);
    }
    
    // Render ulang sidebar untuk update active & expanded state
    renderModuleList();
};

// Load sub modul
window.loadSubModule = function(moduleId, subModuleId) {
    // Cek jika mencoba lompat ke submodule tertentu yang punya quiz belum selesai sebelumnya
    if (currentSubModule && currentSubModule.quiz) {
        const isCompleted = isSubModuleCompleted(currentUser.id, currentModule.id, currentSubModule.id);
        if (!isCompleted && (moduleId > currentModule.id || subModuleId > currentSubModule.id)) {
            alert('Anda harus menyelesaikan quiz di materi saat ini terlebih dahulu!');
            return;
        }
    }

    // Update currentModule jika berbeda
    if (!currentModule || currentModule.id !== moduleId) {
        currentModule = modules.find(m => m.id === moduleId);
    }
    
    currentSubModule = getSubModuleById(moduleId, subModuleId);
    
    if (!currentSubModule) return;
    
    const contentArea = document.getElementById('learning-content');
    const isCompleted = isSubModuleCompleted(currentUser.id, moduleId, subModuleId);
    
    contentArea.innerHTML = `
        <div class="content-header">
            <h1 class="content-title">${currentSubModule.title}</h1>
            <div class="content-meta">
                <span>📚 ${currentModule.title}</span>
                ${isCompleted ? '<span class="badge badge-success">✓ Selesai</span>' : ''}
            </div>
        </div>
        
        <div class="material-content">
            ${currentSubModule.content}
        </div>
        
        ${renderQuizSection()}
    `;
    
    // Reset quiz answers
    quizAnswers = {};
    
    // Render ulang sidebar untuk update active submodul state
    renderModuleList();
};

// Render quiz section
function renderQuizSection() {
    if (!currentSubModule.quiz) return '';
    
    const quiz = currentSubModule.quiz;
    
    return `
        <div class="quiz-section">
            <div class="quiz-header">
                <h2 class="quiz-title">📝 Quiz</h2>
                <p class="quiz-description">
                    Jawab ${quiz.passingScore} dari ${quiz.questions.length} soal dengan benar untuk melanjutkan
                </p>
            </div>
            
            ${quiz.questions.map((q, index) => `
                <div class="quiz-question">
                    <div class="question-number">Soal ${index + 1}</div>
                    <div class="question-text">${q.question}</div>
                    <div class="quiz-options">
                        ${q.options.map((option, optIndex) => `
                            <label class="quiz-option" data-question="${q.id}" data-option="${optIndex}">
                                <input type="radio" name="question-${q.id}" value="${optIndex}"
                                       onchange="selectAnswer(${q.id}, ${optIndex})">
                                <span>${option}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
            
            <div class="quiz-actions">
                <button class="btn btn-primary" onclick="submitQuiz()">
                    Submit Quiz
                </button>
            </div>
            
            <div id="quiz-result"></div>
        </div>
    `;
}

// Select quiz answer
window.selectAnswer = function(questionId, optionIndex) {
    quizAnswers[questionId] = optionIndex;
    
    // Update visual
    document.querySelectorAll(`[data-question="${questionId}"]`).forEach(opt => {
        opt.classList.remove('selected');
    });
    document.querySelector(`[data-question="${questionId}"][data-option="${optionIndex}"]`)
        .classList.add('selected');
};

// Submit quiz
window.submitQuiz = function() {
    const quiz = currentSubModule.quiz;
    const questions = quiz.questions;
    
    // Cek apakah semua soal sudah dijawab
    if (Object.keys(quizAnswers).length < questions.length) {
        alert('Mohon jawab semua soal terlebih dahulu!');
        return;
    }
    
    // Hitung skor
    let correctCount = 0;
    questions.forEach(q => {
        const userAnswer = quizAnswers[q.id];
        const isCorrect = userAnswer === q.correctAnswer;
        
        if (isCorrect) correctCount++;
        
        // Update visual
        const optionElement = document.querySelector(
            `[data-question="${q.id}"][data-option="${userAnswer}"]`
        );
        
        if (isCorrect) {
            optionElement.classList.add('correct');
        } else {
            optionElement.classList.add('incorrect');
            // Tunjukkan jawaban benar
            document.querySelector(
                `[data-question="${q.id}"][data-option="${q.correctAnswer}"]`
            ).classList.add('correct');
        }
    });
    
    const passed = correctCount >= quiz.passingScore;
    
    // Simpan hasil
    saveQuizResult(
        currentUser.id,
        currentModule.id,
        currentSubModule.id,
        correctCount,
        questions.length,
        passed
    );
    
    // Tampilkan hasil
    showQuizResult(correctCount, questions.length, passed);
    
    // Update module list
    renderModuleList();
    
    // Disable submit button
    event.target.disabled = true;
};

// Show quiz result
function showQuizResult(score, total, passed) {
    const resultDiv = document.getElementById('quiz-result');
    
    resultDiv.innerHTML = `
        <div class="quiz-result ${passed ? 'passed' : 'failed'}">
            <div class="result-icon">${passed ? '✅' : '❌'}</div>
            <div class="result-message">
                ${passed ? 'Selamat! Anda Lulus!' : 'Belum Lulus, Coba Lagi!'}
            </div>
            <div class="result-score">
                Skor: ${score} dari ${total}
            </div>
            ${!passed ? `
                <button class="btn btn-primary" onclick="retryQuiz()">
                    Coba Lagi
                </button>
            ` : ''}
        </div>
    `;
}

// Retry quiz
window.retryQuiz = function() {
    loadSubModule(currentModule.id, currentSubModule.id);
};

// Next sub module
window.nextSubModule = function() {
    const currentIndex = currentModule.subModules.findIndex(
        sm => sm.id === currentSubModule.id
    );
    
    if (currentIndex < currentModule.subModules.length - 1) {
        // Load next sub module
        loadSubModule(currentModule.id, currentModule.subModules[currentIndex + 1].id);
    } else {
        // Cek apakah ada modul berikutnya
        const moduleIndex = modules.findIndex(m => m.id === currentModule.id);
        if (moduleIndex < modules.length - 1) {
            alert('Modul selesai! Lanjut ke modul berikutnya.');
            loadModule(modules[moduleIndex + 1].id);
        } else {
            alert('Selamat! Anda telah menyelesaikan semua modul!');
        }
    }
};

// Render navigation buttons
function renderNavigation() {
    const currentIndex = currentModule.subModules.findIndex(
        sm => sm.id === currentSubModule.id
    );
    
    const hasPrev = currentIndex > 0;
    const hasNext = currentIndex < currentModule.subModules.length - 1;
    
    return `
        <div class="content-navigation">
            ${hasPrev ? `
                <button class="btn btn-secondary" 
                        onclick="loadSubModule(${currentModule.id}, ${currentModule.subModules[currentIndex - 1].id})">
                    ← Materi Sebelumnya
                </button>
            ` : '<div></div>'}
            
            ${hasNext ? `
                <button class="btn btn-secondary" 
                        onclick="loadSubModule(${currentModule.id}, ${currentModule.subModules[currentIndex + 1].id})">
                    Materi Selanjutnya →
                </button>
            ` : '<div></div>'}
        </div>
    `;
}

// Logout function
window.logout = function() {
    if (confirm('Yakin ingin keluar?')) {
        localStorage.removeItem('lms_current_user');
        window.location.href = 'index.html';
    }
};

// Toggle sidebar function
window.toggleSidebar = function() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('collapsed');
};

// Handle Prev/Next navigation (lintas module)
window.handleNav = function(direction) {
    if (!currentModule) return;
    
    // Single page module (no submodules)
    if (currentModule.subModules.length === 0) {
        const currentModuleIndex = modules.findIndex(m => m.id === currentModule.id);
        
        if (direction === 'next') {
            if (currentModuleIndex < modules.length - 1) {
                loadModule(modules[currentModuleIndex + 1].id);
            }
        } else if (direction === 'prev') {
            if (currentModuleIndex > 0) {
                loadModule(modules[currentModuleIndex - 1].id);
            }
        }
        return;
    }
    
    // Module with submodules
    if (!currentSubModule) return;
    
    const currentSubIndex = currentModule.subModules.findIndex(
        sm => sm.id === currentSubModule.id
    );
    
    if (direction === 'next') {
        // Check quiz completion for current submodule (skip if noQuiz)
        if (currentSubModule.quiz && !currentModule.noQuiz) {
            const isCompleted = isSubModuleCompleted(currentUser.id, currentModule.id, currentSubModule.id);
            if (!isCompleted) {
                alert('Anda harus menyelesaikan quiz terlebih dahulu untuk melanjutkan!');
                return;
            }
        }
        
        if (currentSubIndex < currentModule.subModules.length - 1) {
            // Next submodule in same module
            loadSubModule(currentModule.id, currentModule.subModules[currentSubIndex + 1].id);
        } else {
            // Next module
            const currentModuleIndex = modules.findIndex(m => m.id === currentModule.id);
            if (currentModuleIndex < modules.length - 1) {
                loadModule(modules[currentModuleIndex + 1].id);
            }
        }
    } else if (direction === 'prev') {
        if (currentSubIndex > 0) {
            // Prev submodule in same module
            loadSubModule(currentModule.id, currentModule.subModules[currentSubIndex - 1].id);
        } else {
            // Prev module
            const currentModuleIndex = modules.findIndex(m => m.id === currentModule.id);
            if (currentModuleIndex > 0) {
                const prevModule = modules[currentModuleIndex - 1];
                if (prevModule.subModules.length > 0) {
                    // Load last submodule of prev module
                    const lastSubId = prevModule.subModules[prevModule.subModules.length - 1].id;
                    loadModule(prevModule.id);
                    setTimeout(() => loadSubModule(prevModule.id, lastSubId), 50);
                } else {
                    // Single page module
                    loadModule(prevModule.id);
                }
            }
        }
    }
};

// Toggle sidebar untuk mobile
window.toggleSidebar = function() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (!sidebar) return;
    
    sidebar.classList.toggle('open');
    
    if (overlay) {
        overlay.classList.toggle('visible');
    }
};

// Close sidebar
window.closeSidebar = function() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('visible');
};

// Close sidebar on navigation
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeSidebar();
    }
});

// Select module from mobile cards
window.selectMobileModule = function(moduleId) {
    loadModule(moduleId);
    // Scroll to learning content
    const content = document.getElementById('learning-content');
    if (content) {
        content.scrollIntoView({ behavior: 'smooth' });
    }
};

// Start app
init();
