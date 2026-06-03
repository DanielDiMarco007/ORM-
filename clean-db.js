const mysql = require('mysql2/promise');

async function cleanDatabase() {
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: ''
        });

        console.log('Conectado a MySQL');
        await connection.query('DROP DATABASE IF EXISTS ecovolt');
        console.log('Base de datos eliminada');

        await connection.query('CREATE DATABASE ecovolt');
        console.log('Base de datos creada');

        await connection.end();
        console.log('Limpieza completada');
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

cleanDatabase();
