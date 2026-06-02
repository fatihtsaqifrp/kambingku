// ============================================================
// KambingKu - Main JavaScript
// Scroll animations, navbar effects, mobile menu
// ============================================================

// Session ID for cart
if (!localStorage.getItem('kambingku_session')) {
    localStorage.setItem('kambingku_session', 'session_' + Date.now());
}
const SESSION_ID = localStorage.getItem('kambingku_session');

// ---- Navbar scroll effect ----
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ---- Scroll-triggered animations ----
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-on-scroll, .animate-scale, .animate-left, .animate-right, .stagger-children').forEach(el => {
        observer.observe(el);
    });
}

// ---- Smooth scroll for anchor links ----
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ---- Counter animation ----
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        };

        const obs = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                update();
                obs.disconnect();
            }
        });
        obs.observe(counter);
    });
}

// ---- Toast notification ----
function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- Cart count badge ----
async function updateCartCount() {
    try {
        const res = await fetch('/api/cart', {
            headers: { 'x-session-id': SESSION_ID }
        });
        const data = await res.json();
        const count = data.data ? data.data.reduce((sum, item) => sum + item.quantity, 0) : 0;
        document.querySelectorAll('.cart-count').forEach(el => {
            el.textContent = count;
            el.style.display = count > 0 ? 'flex' : 'none';
        });
    } catch (e) {
        console.error('Error updating cart:', e);
    }
}

// ---- Format price to Rupiah ----
function formatPrice(price) {
    return 'Rp ' + price.toLocaleString('id-ID');
}

// ---- Initialize ----
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initScrollAnimations();
    initSmoothScroll();
    animateCounters();
    updateCartCount();
});
