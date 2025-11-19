const express = require('express');
const router = express.Router();
const db = require('./basededatos');

// Obtener todas las funciones de una película
router.get('/pelicula/:id', (req, res) => {
  const { id } = req.params;
  const query = `
    SELECT f.*, p.titulo 
    FROM funciones f
    JOIN peliculas p ON f.id_pelicula = p.id_pelicula
    WHERE f.id_pelicula = ?
  `;
  
  db.query(query, [id], (error, results) => {
    if (error) {
      return res.status(500).json({ error: 'Error al obtener funciones' });
    }
    res.json(results);
  });
});

// Obtener una función específica
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM funciones WHERE id_funcion = ?';
  
  db.query(query, [id], (error, results) => {
    if (error) {
      return res.status(500).json({ error: 'Error al obtener la función' });
    }
    res.json(results[0]);
  });
});

module.exports = router;