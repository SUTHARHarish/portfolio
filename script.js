// --- CUSTOM CURSOR ---
const cursor = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Smooth cursor follow
    requestAnimationFrame(() => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
});

document.addEventListener('mousedown', () => cursor.classList.add('cursor-active'));
document.addEventListener('mouseup', () => cursor.classList.remove('cursor-active'));

// --- MOBILE MENU TOGGLE ---
const menuIcon = document.querySelector('.menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    const icon = menuIcon.querySelector('i');
    if (navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        const icon = menuIcon.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// --- SCROLL REVEAL ANIMATIONS ---
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('show');
    });
}, revealOptions);

revealElements.forEach(el => revealOnScroll.observe(el));

// --- HEADER SCROLL EFFECT ---
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// --- TABS (Experience & Education Section) ---
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const target = document.querySelector(btn.dataset.target);
        if (target) {
            target.classList.add('active');
        }
    });
});

// --- PARALLAX BLOBS ---
const blobs = document.querySelectorAll('.blob');
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX - window.innerWidth / 2) * 0.05;
    const y = (e.clientY - window.innerHeight / 2) * 0.05;

    blobs.forEach((blob, index) => {
        const speed = (index + 1) * 0.5;
        blob.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

// --- THEME SWITCHER ---
const themeBtns = document.querySelectorAll('.theme-btn');
const root = document.documentElement;

themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const color = btn.dataset.color;

        // Remove active class from all theme buttons
        themeBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked
        btn.classList.add('active');

        // Set primary color
        root.style.setProperty('--primary-color', color);

        // Let's create a translucent version for the --primary-color-dim
        const hex = color.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);

        root.style.setProperty('--primary-color-dim', `rgba(${r}, ${g}, ${b}, 0.15)`);
    });
});