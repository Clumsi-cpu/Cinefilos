// Importamos los paquetes
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./basededatos'); // ← Importamos la conexión

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// RUTA DE PRUEBA con la base de datos
app.get('/api/test', (req, res) => {
  db.query('SELECT * FROM peliculas LIMIT 1', (error, results) => {
    if (error) {
      return res.status(500).json({ error: 'Error en la base de datos' });
    }
    res.json({ 
      mensaje: '¡Servidor y base de datos funcionan!',
      pelicula: results[0]
    });
  });
});

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});