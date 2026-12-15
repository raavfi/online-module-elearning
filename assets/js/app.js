/* ============================================
   APP.JS - Entry point & Router
   Menangani login dan routing
   ============================================ */

import { validateLogin } from './data/users.js';
import { saveCurrentUser, getCurrentUser, clearCurrentUser } from './utils/storage.js';

// Cek apakah user sudah login
function checkAuth() {
    const user = getCurrentUser();
    
    if (user) {
        // Redirect ke halaman sesuai role
        if (user.role === 'student') {
            window.location.href = 'student.html';
        } else if (user.role === 'teacher') {
            window.location.href = 'teacher.html';
        }
    } else {
        // Tampilkan login form
        renderLoginForm();
    }
}

// Render login form
function renderLoginForm() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div style="display: flex; justify-content: center; align-items: center; min-height: 100vh; background-color: var(--color-surface);">
            <div class="card" style="max-width: 400px; width: 90%;">
                <h1 class="card-title" style="text-align: center; margin-bottom: var(--spacing-xl); color: var(--color-primary);">
                    LMS Login
                </h1>
                
                <div id="login-error" style="display: none;" class="alert alert-error"></div>
                
                <form id="login-form">
                    <div class="input-group">
                        <label class="input-label">Email</label>
                        <input type="email" id="email" class="text-input" placeholder="email@example.com" required>
                    </div>
                    
                    <div class="input-group">
                        <label class="input-label">Password</label>
                        <input type="password" id="password" class="text-input" placeholder="Password" required>
                    </div>
                    
                    <button type="submit" class="btn btn-primary" style="width: 100%;">
                        Login
                    </button>
                </form>
                
                <div style="margin-top: var(--spacing-xl); padding-top: var(--spacing-lg); border-top: 1px solid var(--color-border);">
                    <p style="font-size: var(--font-size-sm); color: var(--color-text-light); margin-bottom: var(--spacing-sm);">
                        <strong>Demo Accounts:</strong>
                    </p>
                    <p style="font-size: var(--font-size-sm); color: var(--color-text-light); margin-bottom: var(--spacing-xs);">
                        Siswa: ahmad@student.com / student123
                    </p>
                    <p style="font-size: var(--font-size-sm); color: var(--color-text-light);">
                        Guru: sarah@teacher.com / teacher123
                    </p>
                </div>
            </div>
        </div>
    `;
    
    // Handle form submit
    document.getElementById('login-form').addEventListener('submit', handleLogin);
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('login-error');
    
    const result = validateLogin(email, password);
    
    if (result.success) {
        // Simpan user ke localStorage
        saveCurrentUser(result.user);
        
        // Redirect sesuai role
        if (result.user.role === 'student') {
            window.location.href = 'student.html';
        } else if (result.user.role === 'teacher') {
            window.location.href = 'teacher.html';
        }
    } else {
        // Tampilkan error
        errorDiv.textContent = result.message;
        errorDiv.style.display = 'block';
    }
}

// Logout function (global)
window.logout = function() {
    if (confirm('Yakin ingin keluar?')) {
        clearCurrentUser();
        window.location.href = 'index.html';
    }
};

// Init
checkAuth();
