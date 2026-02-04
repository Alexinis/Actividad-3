const express = require('express');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const router = express.Router();
const USERS_PATH = path.join(__dirname, '../usuarios.json');
const SECRET = 'clave-super-secreta'; 

// LOGIN
router.post('/login', (req, res) => {
  const { usuario, password } = req.body;

  const usuarios = JSON.parse(fs.readFileSync(USERS_PATH, 'utf8'));

  const user = usuarios.find(u => u.usuario === usuario);
  if (!user) {
    return res.status(401).json({ message: 'Credenciales incorrectas' });
  }

  const passwordValida = bcrypt.compareSync(password, user.password);
  if (!passwordValida) {
    return res.status(401).json({ message: 'Credenciales incorrectas' });
  }

  const token = jwt.sign(
    { id: user.id, usuario: user.usuario },
    SECRET,
    { expiresIn: '2h' }
  );

  res.json({
    message: 'Login exitoso',
    token
  });
});

// REGISTER
router.post('/register', (req, res) => {
  const { usuario, password } = req.body;

  const usuarios = JSON.parse(fs.readFileSync(USERS_PATH, 'utf8'));

  if (usuarios.find(u => u.usuario === usuario)) {
    return res.status(400).json({ message: 'Usuario ya existe' });
  }

  const hashed = bcrypt.hashSync(password, 10);

  const nuevo = {
    id: Date.now(),
    usuario,
    password: hashed
  };

  usuarios.push(nuevo);
  fs.writeFileSync(USERS_PATH, JSON.stringify(usuarios, null, 2));

  res.status(201).json({ message: 'Usuario creado' });
});


module.exports = router;
