const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',  
  user: 'root',              
  password: '12345678',  
  database: 'cinefilos'
});

connection.connect((error) => {
  if (error) {
    console.error('Error conectando a MySQL:', error);
    return;
  }
  console.log('Conectado a MySQL exitosamente');
});

module.exports = connection;