/* Auth sederhana berbasis localStorage (statis, tanpa backend) */

function getCredentials() {
  const saved = localStorage.getItem('nr_admin_cred');
  if (saved) return JSON.parse(saved);
  const def = { username: 'admin', password: 'admin123' };
  localStorage.setItem('nr_admin_cred', JSON.stringify(def));
  return def;
}

const loginForm = document.getElementById('loginForm');
const errorMsg = document.getElementById('errorMsg');

if (sessionStorage.getItem('nr_admin_logged_in') === 'true') {
  window.location.href = 'dashboard.html';
}

loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const cred = getCredentials();

  if (username === cred.username && password === cred.password) {
    sessionStorage.setItem('nr_admin_logged_in', 'true');
    window.location.href = 'dashboard.html';
  } else {
    errorMsg.style.display = 'block';
  }
});
