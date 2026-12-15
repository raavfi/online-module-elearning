    /* ============================================
    COMPONENTS.JS - Component utilities
    Helper functions untuk UI components
    ============================================ */

    // ===== MODAL COMPONENT =====
    class Modal {
        constructor() {
            this.modalId = 'modal-' + Date.now();
            this.modal = null;
            this.onClose = null;
        }
        
        show(title, content, options = {}) {
            // Remove existing modal
            this.hide();
            
            const modalHtml = `
                <div class="modal-overlay" id="${this.modalId}">
                    <div class="modal">
                        <div class="modal-header">
                            <div class="modal-title">${title}</div>
                            <button class="modal-close" onclick="window.modal.hide()">×</button>
                        </div>
                        <div class="modal-body">
                            ${content}
                        </div>
                    </div>
                </div>
            `;
            
            // Add to body
            document.body.insertAdjacentHTML('beforeend', modalHtml);
            this.modal = document.getElementById(this.modalId);
            
            // Handle overlay click
            this.modal.addEventListener('click', (e) => {
                if (e.target.classList.contains('modal-overlay')) {
                    this.hide();
                }
            });
            
            // Set global reference
            window.modal = this;
        }
        
        hide() {
            if (this.modal) {
                this.modal.remove();
                this.modal = null;
                window.modal = null;
                
                if (this.onClose) {
                    this.onClose();
                }
            }
        }
    }

    // ===== TOAST NOTIFICATION =====
    function showToast(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <div class="toast-content">${message}</div>
        `;
        
        // Add styles if not exists
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                .toast {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: var(--spacing-md) var(--spacing-lg);
                    border-radius: var(--border-radius);
                    background-color: var(--color-surface);
                    border: 1px solid var(--color-border);
                    box-shadow: var(--shadow-md);
                    z-index: 9999;
                    animation: slideIn 0.3s ease;
                    max-width: 400px;
                }
                
                .toast-info {
                    border-left: 4px solid var(--color-primary);
                }
                
                .toast-success {
                    border-left: 4px solid var(--color-success);
                    background-color: #d1fae5;
                }
                
                .toast-error {
                    border-left: 4px solid var(--color-error);
                    background-color: #fee2e2;
                }
                
                .toast-warning {
                    border-left: 4px solid var(--color-warning);
                    background-color: #fef3c7;
                }
                
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(toast);
        
        // Remove after duration
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, duration);
        
        return toast;
    }

    // ===== LOADING SPINNER =====
    function showLoading(container) {
        const loadingHtml = `
            <div class="loading">
                <div class="spinner"></div>
            </div>
        `;
        
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }
        
        if (container) {
            container.innerHTML = loadingHtml;
        } else {
            return loadingHtml;
        }
    }

    // ===== CONFIRM DIALOG =====
    async function confirmDialog(message, title = 'Konfirmasi') {
        return new Promise((resolve) => {
            const modal = new Modal();
            modal.show(title, `
                <p style="margin-bottom: var(--spacing-lg);">${message}</p>
                <div style="display: flex; gap: var(--spacing-sm); justify-content: flex-end;">
                    <button class="btn btn-secondary" onclick="window.confirmResult(false)">Batal</button>
                    <button class="btn btn-primary" onclick="window.confirmResult(true)">Ya</button>
                </div>
            `);
            
            window.confirmResult = (result) => {
                modal.hide();
                delete window.confirmResult;
                resolve(result);
            };
            
            modal.onClose = () => {
                delete window.confirmResult;
                resolve(false);
            };
        });
    }

    // ===== EXPORTS =====
    window.Modal = Modal;
    window.showToast = showToast;
    window.showLoading = showLoading;
    window.confirmDialog = confirmDialog;

    // Auto-hide modals on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && window.modal) {
            window.modal.hide();
        }
    });
