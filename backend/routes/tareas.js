const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const auth = require('../middleware/auth');

const router = express.Router();
const FILE = path.join(__dirname, '../tareas.json');

//  OBTENER TODAS LAS TAREAS
router.get('/', auth, async (req, res) => {
  try {
    const data = await fs.readFile(FILE, 'utf8');
    const tareas = JSON.parse(data);
    res.json(tareas);
  } catch (err) {
    res.status(500).json({ error: 'Error al leer tareas' });
  }
});

//  CREAR TAREA
router.post('/', auth, async (req, res) => {
  try {
    const data = await fs.readFile(FILE, 'utf8');
    const tareas = JSON.parse(data);

    const nueva = {
      id: Date.now(),
      titulo: req.body.titulo,
      descripcion: req.body.descripcion
    };

    tareas.push(nueva);
    await fs.writeFile(FILE, JSON.stringify(tareas, null, 2));

    res.status(201).json(nueva);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear tarea' });
  }
});

//  EDITAR TAREA
router.put('/:id', auth, (req, res) => {
  const { titulo, descripcion } = req.body;
  const tareas = JSON.parse(fs.readFileSync(TASKS_PATH, 'utf8'));

  const index = tareas.findIndex(t => t.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Tarea no encontrada' });
  }

  tareas[index].titulo = titulo;
  tareas[index].descripcion = descripcion;

  fs.writeFileSync(TASKS_PATH, JSON.stringify(tareas, null, 2));
  res.json({ message: 'Tarea actualizada' });
});

/*  COMPLETAR / DESCOMPLETAR 
router.patch('/:id/completar', auth, (req, res) => {
  const tareas = JSON.parse(fs.readFileSync(TASKS_PATH, 'utf8'));

  const index = tareas.findIndex(t => t.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Tarea no encontrada' });
  }

  tareas[index].completada = !tareas[index].completada;

  fs.writeFileSync(TASKS_PATH, JSON.stringify(tareas, null, 2));
  res.json(tareas[index]);
});
*/
//  ELIMINAR TAREA
router.delete('/:id', auth, async (req, res) => {
  try {
    const data = await fs.readFile(FILE, 'utf8');
    let tareas = JSON.parse(data);

    tareas = tareas.filter(t => t.id != req.params.id);

    await fs.writeFile(FILE, JSON.stringify(tareas, null, 2));
    res.json({ message: 'Tarea eliminada' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
});

module.exports = router;
