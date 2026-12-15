/* ============================================
   AUTH.JS - Logic halaman Login & Register
   Terhubung dengan users.js dan storage.js
   ============================================ */


import { validateLogin, registerStudent } from './data/users.js';
import { saveCurrentUser, getCurrentUser } from './utils/storage.js';  

function redirectByRole(user) {
    if (!user) return;

    if (user.role === 'student') {
        window.location.href = 'student.html';
    } else if (user.role === 'teacher') {
        window.location.href = 'teacher.html';
    }
}

function initLoginForm(loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('login-error');

        errorDiv.style.display = 'none';

        const result = validateLogin(email, password);

        if (result.success) {
            saveCurrentUser(result.user);
            redirectByRole(result.user);
        } else {
            errorDiv.textContent = result.message;
            errorDiv.style.display = 'block';
        }
    });
}

function initRegisterForm(registerForm) {
    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('register-error');
        const successDiv = document.getElementById('register-success');

        errorDiv.style.display = 'none';
        successDiv.style.display = 'none';

        const result = registerStudent(fullname, email, password);

        if (!result.success) {
            errorDiv.textContent = result.message;
            errorDiv.style.display = 'block';
            return;
        }

        successDiv.textContent = `Akun ${result.user.name} berhasil dibuat! Redirecting...`;
        successDiv.style.display = 'block';

        setTimeout(() => {
            saveCurrentUser(result.user);
            redirectByRole(result.user);
        }, 2000);
    });
}

function initAuth() {
    const currentUser = getCurrentUser();
    if (currentUser) {
        redirectByRole(currentUser);
        return;
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        initLoginForm(loginForm);
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        initRegisterForm(registerForm);
    }
}

document.addEventListener('DOMContentLoaded', initAuth);
