const loginIcon = document.getElementById('login-icon');
const loginPopup = document.getElementById('login-popup');
const closeLoginButton = document.getElementById('close-login');

loginIcon.addEventListener('click', () => {
  loginPopup.classList.toggle('active');
});

if (closeLoginButton) {
  closeLoginButton.addEventListener('click', () => {
    loginPopup.classList.remove('active');
  });
}


document.addEventListener('click', (e) => {
  if (!loginPopup.contains(e.target) && e.target !== loginIcon) {
    loginPopup.classList.remove('active');
  }
});