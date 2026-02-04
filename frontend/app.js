const API = 'http://localhost:3000/api';
const token = localStorage.getItem('token');

//  PROTECCIÓN DE SESIÓN
if (!token) {
  window.location.href = 'login.html';
}

//  ELEMENTOS DEL DOM
const titulo = document.getElementById('titulo');
const descripcion = document.getElementById('descripcion');
const lista = document.getElementById('lista');

//  OBTENER TAREAS
async function cargarTareas() {
  const res = await fetch(`${API}/tareas`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    alert('Sesión expirada');
    logout();
    return;
  }

  const tareas = await res.json();
  lista.innerHTML = '';

  tareas.forEach(t => {
    lista.innerHTML += `
      <div class="tarea ${t.completada ? 'done' : ''}">

        <div class="contenido">
          <b>${t.titulo}</b><br>
          <small>${t.descripcion || ''}</small>
        </div>

        <div class="acciones">
          <button onclick="editarTarea(${t.id}, '${t.titulo}', '${t.descripcion || ''}')">✏️</button>
          <button onclick="eliminarTarea(${t.id})">🗑️</button>
        </div>

      </div>
    `;
  });
}

//  CREAR TAREA
async function crearTarea() {
  if (!titulo.value.trim()) {
    alert('El título es obligatorio');
    return;
  }

  await fetch(`${API}/tareas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      titulo: titulo.value,
      descripcion: descripcion.value
    })
  });

  titulo.value = '';
  descripcion.value = '';
  cargarTareas();
}

//  EDITAR TAREA
async function editarTarea(id, t, d) {
  const nuevoTitulo = prompt('Editar título', t);
  if (nuevoTitulo === null) return;

  const nuevaDescripcion = prompt('Editar descripción', d);

  await fetch(`${API}/tareas/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      titulo: nuevoTitulo,
      descripcion: nuevaDescripcion
    })
  });

  cargarTareas();
}

//  ELIMINAR TAREA
async function eliminarTarea(id) {
  await fetch(`${API}/tareas/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  cargarTareas();
}

//  LOGOUT
function logout() {
  localStorage.removeItem('token');
  window.location.href = 'login.html';
}

//  CARGA INICIAL
cargarTareas();
