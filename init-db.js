require('dotenv').config();
const mysql = require('mysql2/promise');

async function initDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD || ''
    });

    try {
        console.log('Creando base de datos...');
        await connection.execute(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log(`✓ Base de datos '${process.env.DB_NAME}' creada correctamente`);
    } catch (error) {
        console.error('Error al crear la base de datos:', error);
        process.exit(1);
    } finally {
        await connection.end();
    }
}

initDatabase();
