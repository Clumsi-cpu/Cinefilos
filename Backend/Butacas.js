const express = require('express');
const router = express.Router();
const db = require('./basededatos');

// Obtener butacas ocupadas de una función
router.get('/ocupadas/:id_funcion', (req, res) => {
  const { id_funcion } = req.params;
  const query = 'SELECT fila, numero_butaca FROM reservas WHERE id_funcion = ?';
  
  db.query(query, [id_funcion], (error, results) => {
    if (error) {
      return res.status(500).json({ error: 'Error al obtener butacas' });
    }
    res.json(results);
  });
});

module.exports = router;