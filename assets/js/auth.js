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

async function initLoginForm(loginForm) {
    try {
        loginForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const emailEl = document.getElementById('email');
            const passwordEl = document.getElementById('password');
            const errorDiv = document.getElementById('login-error');

            if (!emailEl || !passwordEl || !errorDiv) {
                console.error('initLoginForm: missing elements');
                return;
            }

            errorDiv.style.display = 'none';

            const email = emailEl.value;
            const password = passwordEl.value;

            try {
                const result = await validateLogin(email, password);

                if (result.success) {
                    saveCurrentUser(result.user);
                    redirectByRole(result.user);
                } else {
                    errorDiv.textContent = result.message;
                    errorDiv.style.display = 'block';
                }
            } catch (err) {
                console.error('Login error:', err);
                errorDiv.textContent = 'Gagal login: ' + (err.message || 'Kesalahan tidak diketahui');
                errorDiv.style.display = 'block';
            }
        });
    } catch (err) {
        console.error('initLoginForm setup error:', err);
    }
}

async function initRegisterForm(registerForm) {
    try {
        registerForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const fullnameEl = document.getElementById('fullname');
            const emailEl = document.getElementById('email');
            const passwordEl = document.getElementById('password');
            const errorDiv = document.getElementById('register-error');
            const successDiv = document.getElementById('register-success');

            if (!fullnameEl || !emailEl || !passwordEl || !errorDiv || !successDiv) {
                console.error('initRegisterForm: missing elements');
                return;
            }

            errorDiv.style.display = 'none';
            successDiv.style.display = 'none';

            const fullname = fullnameEl.value;
            const email = emailEl.value;
            const password = passwordEl.value;

            try {
                const result = await registerStudent(fullname, email, password);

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
            } catch (err) {
                console.error('Register error:', err);
                errorDiv.textContent = 'Gagal mendaftar: ' + (err.message || 'Kesalahan tidak diketahui');
                errorDiv.style.display = 'block';
            }
        });
    } catch (err) {
        console.error('initRegisterForm setup error:', err);
    }
}

async function initAuth() {
    try {
        const currentUser = getCurrentUser();
        if (currentUser) {
            redirectByRole(currentUser);
            return;
        }

        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            await initLoginForm(loginForm);
        }

        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            await initRegisterForm(registerForm);
        }
    } catch (err) {
        console.error('initAuth error:', err);
    }
}

document.addEventListener('DOMContentLoaded', initAuth);
