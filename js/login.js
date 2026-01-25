// login.js - LocalStorage Authentication Handler

(function () {
  const form = document.getElementById('loginForm');
  const messageEl = document.getElementById('message');

  // Cek apakah sudah login
  const session = localStorage.getItem('adminSession');
  if (session) {
    window.location.href = 'admin_dashboard.html';
    return;
  }

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Hardcoded credentials
    if (email === 'admin' && password === 'admin123') { // Updated to match user request "admin" / "admin" but usually keeps "admin123" safe, wait user said "admin pw admin". 
      // User said: "login adminusername admin pw admin" -> So user wants password to be "admin".
    }

    // Let's re-read the user prompt: "login adminusername admin pw admin"
    // So username: admin, password: admin.

    if (email === 'admin' && password === 'admin') {
      localStorage.setItem('adminSession', JSON.stringify({
        username: 'admin',
        loginTime: new Date().toISOString()
      }));

      messageEl.className = 'mt-4 p-3 rounded-lg text-sm bg-green-100 text-green-800';
      messageEl.textContent = 'Login berhasil! Alihkan ke dashboard...';
      messageEl.classList.remove('hidden');

      setTimeout(() => window.location.href = 'admin_dashboard.html', 1000);
    } else {
      messageEl.className = 'mt-4 p-3 rounded-lg text-sm bg-red-100 text-red-800';
      messageEl.textContent = 'Username atau password salah.';
      messageEl.classList.remove('hidden');
    }
  });
})();
