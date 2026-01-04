document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Login attempt submitted!');
});

// Simple captcha refresh simulation
document.querySelector('.refresh-icon').addEventListener('click', () => {
    const newCaptcha = Math.floor(1000 + Math.random() * 9000);
    document.querySelector('.captcha-box').innerText = newCaptcha;
});