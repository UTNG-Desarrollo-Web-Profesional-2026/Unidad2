const express = require('express');
const cors = require('cors');
require('dotenv').config();

const noteRoutes = require('./routes/noteRoutes');
const errorHandler = require('./middlewares/errorHandler');
const { testConnection } = require('./config/db');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/notes', noteRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Servidor funcionando',
    timestamp: new Date().toISOString()
  });
});

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ 
    message: 'API de MiDiario',
    endpoints: {
      health: '/api/health',
      notes: '/api/notes'
    }
  });
});

// IMPORTANTE: NO usar app.use('*') - causa error en Express 5
// En su lugar, usamos un middleware que captura todas las rutas no definidas
app.use((req, res, next) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Middleware de errores (debe ir AL FINAL)
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;

testConnection().then((connected) => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Servidor en http://localhost:${PORT}`);
    console.log(`📝 API Notes: http://localhost:${PORT}/api/notes`);
    console.log(`🔍 Health: http://localhost:${PORT}/api/health`);
    console.log(`🏠 Raíz: http://localhost:${PORT}/`);
    if (!connected) {
      console.log('⚠️  Sin conexión a BD - Modo de prueba');
    }
  });
});