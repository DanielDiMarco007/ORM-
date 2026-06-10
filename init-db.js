require('dotenv').config();
const mysql = require('mysql2/promise');
const config = require('./Config/config.json');

const env = process.env.NODE_ENV || 'development';
const fallbackConfig = config[env] || config.development;

async function initDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || fallbackConfig.host,
        port: process.env.DB_PORT || fallbackConfig.port,
        user: process.env.DB_USER || fallbackConfig.username,
        password: process.env.DB_PASSWORD || fallbackConfig.password || ''
    });

    try {
        console.log('Creando base de datos...');
        const databaseName = process.env.DB_NAME || fallbackConfig.database;
        await connection.execute(`CREATE DATABASE IF NOT EXISTS ${databaseName}`);
        console.log(`✓ Base de datos '${databaseName}' creada correctamente`);
    } catch (error) {
        console.error('Error al crear la base de datos:', error);
        process.exit(1);
    } finally {
        await connection.end();
    }
}

initDatabase();
