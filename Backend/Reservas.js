const express = require('express');
const router = express.Router();
const db = require('./basededatos');

// Crear una nueva reserva
router.post('/', (req, res) => {
  const { id_funcion, butacas, nombre_cliente, email, telefono, total } = req.body;
  
  // Insertar cada butaca reservada
  const insertPromises = butacas.map(butaca => {
    return new Promise((resolve, reject) => {
      const query = `
        INSERT INTO reservas (id_funcion, fila, numero_butaca, nombre_cliente, email, telefono, total)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      db.query(query, [id_funcion, butaca.fila, butaca.numero, nombre_cliente, email, telefono, total], (error, result) => {
        if (error) reject(error);
        else resolve(result);
      });
    });
  });
  
  Promise.all(insertPromises)
    .then(() => {
      res.json({ success: true, mensaje: 'Reserva creada exitosamente' });
    })
    .catch(error => {
      res.status(500).json({ error: 'Error al crear la reserva' });
    });
});

module.exports = router;