// Fuzed Dashboard - Interactive Elements

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initCountdownTimers();
    initMatchActions();
    initNotifications();
    initSearch();
    initAnimations();

    console.log('Fuzed Dashboard initialized');
});

// Countdown Timers for Match Expiration
function initCountdownTimers() {
    const timers = document.querySelectorAll('.match-timer span');

    timers.forEach(timer => {
        // Parse initial time
        const text = timer.textContent;
        const match = text.match(/(\d+)h\s*(\d+)m/);

        if (match) {
            let hours = parseInt(match[1]);
            let minutes = parseInt(match[2]);
            let totalSeconds = hours * 3600 + minutes * 60;

            setInterval(() => {
                if (totalSeconds > 0) {
                    totalSeconds--;
                    const h = Math.floor(totalSeconds / 3600);
                    const m = Math.floor((totalSeconds % 3600) / 60);
                    timer.textContent = `${h}h ${m.toString().padStart(2, '0')}m left`;

                    // Add warning class when less than 6 hours
                    if (totalSeconds < 6 * 3600) {
                        timer.parentElement.classList.add('warning');
                    }

                    // Add critical class when less than 1 hour
                    if (totalSeconds < 3600) {
                        timer.parentElement.classList.add('critical');
                        timer.parentElement.style.color = '#ef4444';
                    }
                } else {
                    timer.textContent = 'Expired';
                    timer.parentElement.style.color = '#ef4444';
                }
            }, 60000); // Update every minute
        }
    });
}

// Match Action Handlers
function initMatchActions() {
    // Schedule buttons
    document.querySelectorAll('.btn-schedule').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const matchItem = btn.closest('.match-item');
            const name = matchItem.querySelector('.match-details h4').textContent;

            // Show scheduling modal (simplified)
            showToast(`Opening calendar to schedule with ${name}...`, 'info');

            // Simulate scheduling
            setTimeout(() => {
                showToast(`Meeting request sent to ${name}!`, 'success');
            }, 1500);
        });
    });

    // Message buttons
    document.querySelectorAll('.btn-message').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const matchItem = btn.closest('.match-item');
            const name = matchItem.querySelector('.match-details h4').textContent;

            showToast(`Opening chat with ${name}...`, 'info');
        });
    });

    // Skip buttons
    document.querySelectorAll('.btn-skip').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const matchItem = btn.closest('.match-item');

            // Confirm skip
            if (confirm('Are you sure you want to skip this match? This will affect your trust score.')) {
                matchItem.style.opacity = '0.5';
                matchItem.style.transform = 'translateX(-20px)';

                setTimeout(() => {
                    matchItem.remove();
                    showToast('Match skipped. Your trust score may be affected.', 'warning');
                }, 300);
            }
        });
    });
}

// Toast Notifications
function showToast(message, type = 'info') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            ${getToastIcon(type)}
        </div>
        <span class="toast-message">${message}</span>
        <button class="toast-close">&times;</button>
    `;

    // Add styles
    const styles = `
        .toast {
            position: fixed;
            bottom: 24px;
            right: 24px;
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px 20px;
            background: #1a1a25;
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            z-index: 1000;
            animation: slideIn 0.3s ease;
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
        .toast-icon {
            width: 24px;
            height: 24px;
        }
        .toast-icon svg {
            width: 100%;
            height: 100%;
        }
        .toast-success .toast-icon { color: #10b981; }
        .toast-warning .toast-icon { color: #f59e0b; }
        .toast-error .toast-icon { color: #ef4444; }
        .toast-info .toast-icon { color: #3b82f6; }
        .toast-message {
            font-size: 14px;
            color: rgba(255,255,255,0.9);
        }
        .toast-close {
            background: none;
            border: none;
            color: rgba(255,255,255,0.5);
            font-size: 20px;
            cursor: pointer;
            padding: 0 0 0 12px;
        }
        .toast-close:hover {
            color: white;
        }
    `;

    if (!document.querySelector('#toast-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'toast-styles';
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }

    document.body.appendChild(toast);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.remove();
    });

    // Auto remove
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }
    }, 4000);
}

function getToastIcon(type) {
    const icons = {
        success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
        warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };
    return icons[type] || icons.info;
}

// Notification Bell
function initNotifications() {
    const notifBtn = document.querySelector('.notification-btn');

    if (notifBtn) {
        notifBtn.addEventListener('click', () => {
            showToast('You have 3 new notifications', 'info');
            notifBtn.querySelector('.notification-dot').style.display = 'none';
        });
    }
}

// Search Functionality
function initSearch() {
    const searchInput = document.querySelector('.search-box input');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();

            document.querySelectorAll('.match-item').forEach(item => {
                const name = item.querySelector('.match-details h4').textContent.toLowerCase();
                const role = item.querySelector('.match-details p').textContent.toLowerCase();

                if (name.includes(query) || role.includes(query)) {
                    item.style.display = 'grid';
                } else {
                    item.style.display = query ? 'none' : 'grid';
                }
            });
        });
    }
}

// Animations
function initAnimations() {
    // Animate stat values
    document.querySelectorAll('.stat-value').forEach(stat => {
        const value = parseInt(stat.textContent);
        animateValue(stat, 0, value, 1000);
    });

    // Animate trust score
    const scoreNumber = document.querySelector('.score-number');
    if (scoreNumber) {
        const value = parseInt(scoreNumber.textContent);
        animateValue(scoreNumber, 0, value, 1500);
    }

    // Animate progress bars
    document.querySelectorAll('.trust-fill').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.transition = 'width 1s ease';
            bar.style.width = width;
        }, 500);
    });

    // Add hover effects to cards
    document.querySelectorAll('.stat-card, .meeting-item, .activity-item').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-2px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Nav item active state
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.search-box input')?.focus();
    }

    // Escape to clear search
    if (e.key === 'Escape') {
        const searchInput = document.querySelector('.search-box input');
        if (searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
        }
    }
});

// Match card expand/collapse details
document.querySelectorAll('.match-item').forEach(item => {
    item.addEventListener('dblclick', () => {
        item.classList.toggle('expanded');

        if (item.classList.contains('expanded')) {
            showToast('Viewing expanded details', 'info');
        }
    });
});

// Simulate real-time updates
setInterval(() => {
    // Randomly update a trust score component
    const trustFills = document.querySelectorAll('.trust-fill');
    if (trustFills.length > 0) {
        const randomIndex = Math.floor(Math.random() * trustFills.length);
        const currentWidth = parseInt(trustFills[randomIndex].style.width);
        const newWidth = Math.min(100, Math.max(70, currentWidth + (Math.random() > 0.5 ? 1 : -1)));
        trustFills[randomIndex].style.width = newWidth + '%';
    }
}, 30000); // Every 30 seconds
