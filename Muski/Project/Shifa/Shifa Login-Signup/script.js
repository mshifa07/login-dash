const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

const loginForm = document.querySelector('.form-box.login');
const registerForm = document.querySelector('.form-box.register');

// Show Register Form and hide Login Form
registerBtn.addEventListener('click', () => {
    container.classList.add('active');
    loginForm.style.display = 'none';
    registerForm.style.display = 'flex';
});

// Show Login Form and hide Register Form
loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
    loginForm.style.display = 'flex';
    registerForm.style.display = 'none';
});
