require('dotenv').config();

const connectDB = require('./config/db');
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Conexión a MongoDB
connectDB();

// Rutas de autenticación
app.use('/api/users', authRoutes);

// Rutas CRUD protegidas
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Servidor funcionando correctamente' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
