/* ============================================
   STUDENT.JS - Logic untuk portal siswa
   ============================================ */

import { modules, getSubModuleById } from '../data/modules.js';
import {
    getCurrentUser,
    clearCurrentUser,
    getStudentProgress,
    saveQuizResult,
    isSubModuleCompletedSync
} from '../utils/storage.js';
import { supabase } from '../utils/supabase.js';

let currentUser = null;
let currentModule = null;
let currentSubModule = null;
let quizAnswers = {};
let expandedModuleId = null; // Single-open accordion: maksimal satu bab terbuka

const CHEVRON_SVG = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
`;

const CHECK_SVG = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
`;

const BOOK_SVG = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
`;

const INFO_SVG = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12" y2="8"></line>
    </svg>
`;

const SUCCESS_SVG = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
`;

const LOCK_SVG = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
`;

const CHEMISTRY_SVG = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
    </svg>
`;

const QUIZ_SVG = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
`;

// Micro-motion helpers
function shouldAnimate() {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function animateContentEntrance() {
    if (!shouldAnimate() || typeof anime === 'undefined') return;
    
    const contentArea = document.getElementById('learning-content');
    if (!contentArea) return;
    
    const targets = contentArea.querySelectorAll('.content-header, .material-content, .quiz-section');
    if (targets.length === 0) return;
    
    anime({
        targets,
        translateY: [20, 0],
        opacity: [0, 1],
        easing: 'easeOutCubic',
        duration: 350,
        delay: anime.stagger(50, { start: 100 }),
        complete: function() {
            targets.forEach(el => el.style.transform = 'none');
        }
    });
}

function animateQuizOptions() {
    if (!shouldAnimate() || typeof anime === 'undefined') return;
    
    const options = document.querySelectorAll('.quiz-option');
    if (options.length === 0) return;
    
    anime({
        targets: options,
        translateY: [12, 0],
        opacity: [0, 1],
        easing: 'easeOutCubic',
        duration: 300,
        delay: anime.stagger(30),
        complete: function() {
            options.forEach(el => el.style.transform = 'none');
        }
    });
}

function animateSubModuleItems() {
    if (!shouldAnimate()) return;
    
    // CSS-only animation: items already in DOM with class, use CSS transition
    // Items animate on load via .subbab-item { opacity: 0; transform: translateY(8px); animation: fadeInUp 220ms ease-out forwards; }
    // This avoids Anime.js timing issues
}

// Init
async function init() {
    currentUser = getCurrentUser();
    console.log('[student.js init] currentUser:', currentUser);
    
    // Redirect jika belum login atau bukan siswa
    if (!currentUser || currentUser.role !== 'student') {
        console.log('[student.js init] redirect to index.html');
        window.location.replace('index.html');
        return;
    }
    
    // Set nama user di header
    const nameEl = document.getElementById('student-name');
    if (nameEl) {
        nameEl.textContent = currentUser.name.toUpperCase();
    } else {
        console.error('[student.js init] #student-name element not found');
    }
    
    // Render module list dan content
    if (modules.length === 0) {
        console.warn('[student.js init] modules array kosong');
        return;
    }
    
    // Fetch & sync progress dari Supabase sebelum render
    try {
        await getStudentProgress(currentUser.id, modules);
        console.log('[student.js init] progress synced from Supabase');
    } catch (err) {
        console.error('[student.js init] failed to fetch progress:', err);
    }
    
    loadFirstModule();
    renderModuleList();
    animateSubModuleItems();
}

// Render daftar modul di sidebar (desktop) dan panel mobile
function renderModuleList() {
    renderSidebarList();
    renderMobileModuleList();
}

function renderSidebarList() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    sidebar.innerHTML = modules.map(module => {
        const hasSubs = module.subModules.length > 0;

        // Tautan langsung (tanpa sub-bab, misal About This Page & Pendahuluan)
        if (!hasSubs) {
            const isActiveDirect = currentModule && currentModule.id === module.id && !currentSubModule;
            return `
                <button type="button" class="bab-pill ${isActiveDirect ? 'active' : ''} ${module.locked ? 'locked' : ''}"
                        onclick="${module.locked ? '' : `loadModule(${module.id})`}"
                        ${module.locked ? 'disabled' : ''}>
                    <span class="bab-title">${module.locked ? LOCK_SVG : ''}${module.title}</span>
                    <span class="bab-subtitle">${module.description}</span>
                </button>
            `;
        }

        // Accordion Bab (single-open, status buka terpisah dari materi aktif)
        const isExpanded = expandedModuleId === module.id;
        const hasActiveSub = Boolean(currentModule && currentModule.id === module.id && currentSubModule);

        const subMenuHTML = module.subModules.map(sub => {
            const isSubActive = Boolean(hasActiveSub && currentSubModule.id === sub.id);
            const isCompleted = isSubModuleCompletedSync(currentUser.id, module.id, sub.id);

            return `
                <button type="button" class="subbab-item ${isSubActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}"
                        onclick="event.stopPropagation(); loadSubModule(${module.id}, ${sub.id})">
                    <span class="subbab-indicator">${isCompleted ? CHECK_SVG : ''}</span>
                    <span class="subbab-title">${sub.title}</span>
                </button>
            `;
        }).join('');

        return `
            <div class="bab-group ${isExpanded ? 'expanded' : ''}">
                <button type="button" class="bab-pill ${hasActiveSub ? 'has-active-sub' : ''} ${isExpanded ? 'expanded' : ''} ${module.locked ? 'locked' : ''}"
                        aria-expanded="${isExpanded}"
                        onclick="${module.locked ? '' : `toggleModuleExpand(${module.id})`}"
                        ${module.locked ? 'disabled' : ''}>
                    <span class="bab-title">${module.locked ? LOCK_SVG : ''}${module.title}</span>
                    <span class="bab-subtitle">${module.description}</span>
                    <span class="bab-expand-icon">${CHEVRON_SVG}</span>
                </button>
                <div class="subbab-list ${isExpanded ? 'visible' : ''}">
                    ${subMenuHTML}
                </div>
            </div>
        `;
    }).join('');
}

function renderMobileSubItems(module) {
    const hasActiveParent = Boolean(currentModule && currentModule.id === module.id && currentSubModule);

    return module.subModules.map(sub => {
        const isSubActive = Boolean(hasActiveParent && currentSubModule.id === sub.id);
        const isCompleted = isSubModuleCompletedSync(currentUser.id, module.id, sub.id);

        return `
            <button type="button" class="mobile-subbab-item ${isSubActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}"
                    onclick="selectMobileSubModule(${module.id}, ${sub.id})">
                <span class="subbab-indicator">${isCompleted ? CHECK_SVG : ''}</span>
                <span class="mobile-subbab-title">${sub.title}</span>
            </button>
        `;
    }).join('');
}

function renderMobileModuleList() {
    const mobileSection = document.getElementById('mobile-modules');
    if (!mobileSection) return;

    const directModules = modules.filter(m => m.subModules.length === 0);
    const chapterModules = modules.filter(m => m.subModules.length > 0);
    const expandedModule = chapterModules.find(m => m.id === expandedModuleId) || null;

    const directCardsHTML = directModules.map(module => {
        const isActiveDirect = Boolean(currentModule && currentModule.id === module.id && !currentSubModule);
        return `
            <button type="button" class="mobile-module-card full-width ${isActiveDirect ? 'active' : ''} ${module.locked ? 'locked' : ''}"
                    onclick="${module.locked ? '' : `selectMobileModule(${module.id})`}"
                    ${module.locked ? 'disabled' : ''}>
                <div class="mobile-module-card-title">${module.locked ? '🔒 ' : ''}${module.title}</div>
                <div class="mobile-module-card-desc">${module.description}</div>
            </button>
        `;
    }).join('');

    const chapterCardsHTML = chapterModules.map(module => {
        const isExpanded = expandedModuleId === module.id;
        const hasActiveSub = Boolean(currentModule && currentModule.id === module.id && currentSubModule);
        const inlineSubsHTML = isExpanded ? `
            <div class="mobile-subbab-inline">
                ${renderMobileSubItems(module)}
            </div>
        ` : '';

        return `
            <div class="mobile-bab-wrapper ${isExpanded ? 'expanded' : ''}">
                <button type="button" class="mobile-bab-card ${isExpanded ? 'expanded' : ''} ${hasActiveSub ? 'has-active-sub' : ''} ${module.locked ? 'locked' : ''}"
                        aria-expanded="${isExpanded}"
                        onclick="${module.locked ? '' : `toggleModuleExpand(${module.id})`}"
                        ${module.locked ? 'disabled' : ''}>
                    <div class="mobile-bab-card-text">
                        <div class="mobile-bab-card-title">${module.locked ? '🔒 ' : ''}${module.title}</div>
                        <div class="mobile-bab-card-subtitle">${module.description}</div>
                    </div>
                    <span class="mobile-bab-expand-icon">${CHEVRON_SVG}</span>
                </button>
                ${inlineSubsHTML}
            </div>
        `;
    }).join('');

    // Panel selalu ada di DOM untuk transisi halus
    const expandedPanelHTML = `
        <div class="mobile-subbab-panel ${expandedModule ? 'visible' : ''}">
            <div class="mobile-subbab-panel-title">${expandedModule ? `Subbab &bull; ${expandedModule.title}` : ''}</div>
            <div class="mobile-subbab-list">
                ${expandedModule ? renderMobileSubItems(expandedModule) : ''}
            </div>
        </div>
    `;

    mobileSection.innerHTML = `
        <div class="mobile-module-title">
            ${BOOK_SVG}
            <span>Materi pembelajaran</span>
        </div>
        <div class="mobile-module-grid">
            ${directCardsHTML}
            <div class="mobile-bab-grid">
                ${chapterCardsHTML}
            </div>
            ${expandedPanelHTML}
        </div>
    `;
}

// Toggle accordion bab (single-open, tidak mengganti materi aktif)
window.toggleModuleExpand = function(moduleId) {
    const wasExpanded = expandedModuleId === moduleId;
    expandedModuleId = wasExpanded ? null : moduleId;
    renderModuleList();
    // Animate sub items only when opening
    if (!wasExpanded) {
        animateSubModuleItems();
    }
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
                    <span>${BOOK_SVG} ${currentModule.description}</span>
                </div>
            </div>
            
            <div class="material-content">
                ${currentModule.content}
            </div>
        `;
        currentSubModule = null;
        window.scrollTo(0, 0);
    } else if (currentModule.subModules.length > 0) {
        // Load sub modul pertama
        loadSubModule(currentModule.id, currentModule.subModules[0].id);
    }
    
    // Render ulang sidebar untuk update active & expanded state
    renderModuleList();
    
    // Trigger entrance animation
    animateContentEntrance();
};

// Load sub modul
window.loadSubModule = function(moduleId, subModuleId) {
    // Cek jika mencoba lompat ke submodule tertentu yang punya quiz belum selesai sebelumnya
    if (currentSubModule && currentSubModule.quiz) {
        const isCompleted = isSubModuleCompletedSync(currentUser.id, currentModule.id, currentSubModule.id);
        if (!isCompleted && (moduleId > currentModule.id || (moduleId === currentModule.id && subModuleId > currentSubModule.id))) {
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

    expandedModuleId = moduleId;
    
    const contentArea = document.getElementById('learning-content');
    const isCompleted = isSubModuleCompletedSync(currentUser.id, moduleId, subModuleId);
    
    contentArea.innerHTML = `
        <div class="content-header">
            <h1 class="content-title">${currentSubModule.title}</h1>
            <div class="content-meta">
                <span>${BOOK_SVG} ${currentModule.title}</span>
                ${isCompleted ? `<span class="badge badge-success">${CHECK_SVG} Selesai</span>` : ''}
            </div>
        </div>
        
        <div class="material-content">
            ${currentSubModule.content}
        </div>
        
        ${renderQuizSection()}
    `;
    
    // Reset quiz answers
    quizAnswers = {};
    window.scrollTo(0, 0);
    
    // Render ulang sidebar untuk update active submodul state
    renderModuleList();
    animateSubModuleItems();
    
    // Trigger entrance animation
    animateContentEntrance();
    if (currentSubModule.quiz) {
        setTimeout(animateQuizOptions, 150);
    }
};

// Render quiz section
function renderQuizSection() {
    if (!currentSubModule.quiz) return '';
    
    const quiz = currentSubModule.quiz;
    
    return `
        <div class="quiz-section">
            <div class="quiz-header">
                <h2 class="quiz-title">${QUIZ_SVG} Quiz</h2>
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
window.submitQuiz = async function() {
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
    
    // Simpan hasil (dengan safe logic: preserve best score & lulus status)
    const saveError = await saveQuizResult(
        currentUser.id,
        currentModule.id,
        currentSubModule.id,
        correctCount,
        questions.length,
        passed
    );
    
    // Tampilkan hasil dengan konteks
    showQuizResult(correctCount, questions.length, passed);

    if (saveError) {
        const resultDiv = document.getElementById('quiz-result');
        const errorMessage = document.createElement('p');
        errorMessage.className = 'quiz-save-error';
        errorMessage.setAttribute('role', 'alert');
        errorMessage.textContent = 'Hasil quiz tidak tersimpan. Periksa koneksi lalu coba submit lagi.';
        resultDiv?.appendChild(errorMessage);
    }
    
    // Update module list
    renderModuleList();
    
    // Disable submit button
    const submitBtn = document.querySelector('.quiz-actions button');
    if (submitBtn && !saveError) {
        submitBtn.disabled = true;
    }
};

// Show quiz result
async function showQuizResult(score, total, passed) {
    const resultDiv = document.getElementById('quiz-result');
    if (!resultDiv) return;
    
    const isCompletedBefore = isSubModuleCompletedSync(currentUser.id, currentModule.id, currentSubModule.id);
    
    // Jika sudah pernah lulus sebelumnya
    if (isCompletedBefore && !passed) {
        resultDiv.innerHTML = `
            <div class="quiz-result failed">
                <div class="result-icon">${INFO_SVG}</div>
                <div class="result-message">
                    Skor kali ini lebih rendah dari syarat kelulusan
                </div>
                <div class="result-score">
                    Skor: ${score} dari ${total}
                </div>
                <div class="result-note" style="margin-top: 1rem; padding: 0.75rem; background: rgba(76, 175, 80, 0.1); border-left: 3px solid #4CAF50; border-radius: 4px; color: #2c3527; font-size: 0.85rem;">
                    ${CHECK_SVG} Status kelulusan sebelumnya tetap tersimpan aman. Anda dapat mencoba lagi atau melanjutkan ke materi berikutnya.
                </div>
                <button class="btn btn-primary" onclick="retryQuiz()">
                    Coba Lagi
                </button>
            </div>
        `;
    } else if (passed) {
        // Lulus kali ini
        resultDiv.innerHTML = `
            <div class="quiz-result passed">
                <div class="result-icon">${SUCCESS_SVG}</div>
                <div class="result-message">
                    Selamat! Anda Lulus!
                </div>
                <div class="result-score">
                    Skor: ${score} dari ${total}
                </div>
            </div>
        `;
    } else {
        // Belum pernah lulus, attempt ini juga gagal
        resultDiv.innerHTML = `
            <div class="quiz-result failed">
                <div class="result-icon">${CROSS_SVG}</div>
                <div class="result-message">
                    Belum Lulus, Coba Lagi!
                </div>
                <div class="result-score">
                    Skor: ${score} dari ${total}
                </div>
                <button class="btn btn-primary" onclick="retryQuiz()">
                    Coba Lagi
                </button>
            </div>
        `;
    }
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
window.logout = async function() {
    clearCurrentUser();
    try {
        await supabase.auth.signOut();
    } catch (e) {
        console.warn('Supabase signOut error (non-blocking):', e.message);
    }
    window.location.href = 'index.html';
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
            const isCompleted = isSubModuleCompletedSync(currentUser.id, currentModule.id, currentSubModule.id);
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
                    loadSubModule(prevModule.id, lastSubId);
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

// Close sidebar on window resize - with cleanup
const handleResizeCloseSidebar = () => {
    if (window.innerWidth > 768) {
        closeSidebar();
    }
};

window.addEventListener('resize', handleResizeCloseSidebar);

// Cleanup on page unload
window.addEventListener('pagehide', () => {
    window.removeEventListener('resize', handleResizeCloseSidebar);
});

// Select direct module from mobile cards
window.selectMobileModule = function(moduleId) {
    loadModule(moduleId);
    const content = document.getElementById('learning-content');
    if (content) {
        content.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

// Select sub-module from mobile navigation
window.selectMobileSubModule = function(moduleId, subModuleId) {
    loadSubModule(moduleId, subModuleId);
    if (currentSubModule && currentModule && currentModule.id === moduleId && currentSubModule.id === subModuleId) {
        const content = document.getElementById('learning-content');
        if (content) {
            content.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
};

// Start app
document.addEventListener('DOMContentLoaded', init);
