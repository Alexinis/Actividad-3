function login() {
  const usuario = document.getElementById('user').value.trim();
  const password = document.getElementById('pass').value.trim();

  if (!usuario || !password) {
    alert('Completa todos los campos');
    return;
  }

  fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ usuario, password })
  })
    .then(res => {
      if (!res.ok) {
        throw new Error('Credenciales inválidas');
      }
      return res.json();
    })
    .then(data => {
      localStorage.setItem('token', data.token);
      window.location.href = 'index.html';
    })
    .catch(() => {
      alert('Usuario o contraseña incorrectos');
    });
}
