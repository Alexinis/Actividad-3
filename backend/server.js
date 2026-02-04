const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const tareasRoutes = require('./routes/tareas');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tareas', tareasRoutes);

app.listen(PORT, () => {
  console.log(`🔥 Backend corriendo en http://localhost:${PORT}`);
});
