// Hamburger Menu Toggle Logic
const menuToggle = document.getElementById('mobile-menu');
const navbar = document.querySelector('.custom-navbar');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
    
    // Icon change logic (Bars to X)
    const icon = menuToggle.querySelector('i');
    if (navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});