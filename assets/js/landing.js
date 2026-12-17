/* ============================================
   LANDING.JS - Landing Page Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    console.log('[landing.js] initialized');
    
    // Setup button handlers
    setupButtons();
});

function setupButtons() {
    // Tombol Masuk di header
    const headerLoginBtn = document.querySelector('[data-action="login"]');
    if (headerLoginBtn) {
        headerLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'login.html';
        });
    }
    
    // Tombol Daftar di header
    const headerRegisterBtn = document.querySelector('[data-action="register"]');
    if (headerRegisterBtn) {
        headerRegisterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'register.html';
        });
    }
    
    // Tombol Daftar akun siswa di hero
    const heroRegisterBtn = document.querySelector('[data-action="hero-register"]');
    if (heroRegisterBtn) {
        heroRegisterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'register.html';
        });
    }
    
    // Tombol Masuk di hero
    const heroLoginBtn = document.querySelector('[data-action="hero-login"]');
    if (heroLoginBtn) {
        heroLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'login.html';
        });
    }
    
    // Tombol CTA Daftar
    const ctaRegisterBtn = document.querySelector('[data-action="cta-register"]');
    if (ctaRegisterBtn) {
        ctaRegisterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'register.html';
        });
    }
    
    // Tombol CTA Masuk
    const ctaLoginBtn = document.querySelector('[data-action="cta-login"]');
    if (ctaLoginBtn) {
        ctaLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'login.html';
        });
    }
}
