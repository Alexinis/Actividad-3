async function register() {
  const usuario = document.getElementById('user').value.trim();
  const password = document.getElementById('pass').value.trim();

  if (!usuario || !password) {
    alert('Completa todos los campos');
    return;
  }

  const res = await fetch('http://localhost:3000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, password })
  });

  if (!res.ok) {
    alert('Usuario ya existe');
    return;
  }

  alert('Usuario registrado, ahora inicia sesión');
  window.location.href = 'login.html';
}
