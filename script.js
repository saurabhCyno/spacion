// TABS IN CORE FEATURES

document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('tab--active'));
        tab.classList.add('tab--active');

        const selected = tab.getAttribute('data-tab');

        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.remove('tab-panel--active');
        });

        document.querySelector(`.tab-panel[data-panel="${selected}"]`).classList.add('tab-panel--active');
    });
});


// MOBILE MENU

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

// Create overlay element and append to body
const overlay = document.createElement('div');
overlay.classList.add('mobile-menu-overlay');
document.body.appendChild(overlay);

function openMenu() {
    mobileMenu.classList.add('mobile-menu--open');
    overlay.classList.add('mobile-menu-overlay--visible');
    menuToggle.classList.add('menu-toggle--open');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    mobileMenu.classList.remove('mobile-menu--open');
    overlay.classList.remove('mobile-menu-overlay--visible');
    menuToggle.classList.remove('menu-toggle--open');
    document.body.style.overflow = '';
}

// Toggle on hamburger click
menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('mobile-menu--open');
    isOpen ? closeMenu() : openMenu();
});

// Close on overlay click
overlay.addEventListener('click', closeMenu);

// Close on nav link click
document.querySelectorAll('.mobile-menu .nav__link').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
});