// Theme Toggle Logic
function initTheme() {
    const theme = localStorage.getItem('theme') || 'dark';
    if (theme === 'light') {
        document.body.classList.add('light-theme');
        updateThemeIcon('light');
    }
}

function toggleTheme() {
    const body = document.body;
    body.classList.toggle('light-theme');
    const theme = body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
    updateThemeIcon(theme);
}

function updateThemeIcon(theme) {
    const icon = document.getElementById('theme-icon');
    if (icon) {
        icon.setAttribute('data-lucide', theme === 'light' ? 'moon' : 'sun');
        lucide.createIcons();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAuth();

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }

    // Mobile Menu Logic
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const isExpanded = navLinks.classList.contains('active');
            menuBtn.setAttribute('aria-expanded', isExpanded);
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.setAttribute('data-lucide', isExpanded ? 'x' : 'menu');
                lucide.createIcons();
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }
});

// Authentication State Logic
function initAuth() {
    const authBtn = document.getElementById('authBtn');
    if (!authBtn) return;

    const isAuthenticated = localStorage.getItem('dyp_auth') === 'true';
    if (isAuthenticated) {
        authBtn.innerHTML = '<div style="display: flex; align-items: center; gap: 0.5rem;"><div style="width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-purple), var(--accent-blue)); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.8rem;">M</div> Logout</div>';
        authBtn.classList.remove('btn-cta');
        authBtn.classList.add('btn-outline');
        authBtn.style.padding = '0.4rem 1rem 0.4rem 0.4rem';
    } else {
        authBtn.innerHTML = 'Sign In';
        authBtn.classList.add('btn-cta');
        authBtn.classList.remove('btn-outline');
        authBtn.style.padding = '0.5rem 1.5rem';
    }
}

function handleNavAuth() {
    const isAuthenticated = localStorage.getItem('dyp_auth') === 'true';
    if (isAuthenticated) {
        // Logout action
        localStorage.removeItem('dyp_auth');
        initAuth();
    } else {
        // Login redirect
        window.location.href = 'login.html';
    }
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
});

// Highlight active navbar link
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .section-header, .job-card, .topic-section').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});
