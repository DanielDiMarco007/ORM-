const mysql = require('mysql2/promise');
const config = require('./Config/config.json');

const fallbackConfig = config.development;

async function cleanDatabase() {
    try {
        const connection = await mysql.createConnection({
            host: fallbackConfig.host,
            user: fallbackConfig.username,
            password: fallbackConfig.password || ''
        });

        console.log('Conectado a MySQL');
        await connection.query(`DROP DATABASE IF EXISTS ${fallbackConfig.database}`);
        console.log('Base de datos eliminada');

        await connection.query(`CREATE DATABASE ${fallbackConfig.database}`);
        console.log('Base de datos creada');

        await connection.end();
        console.log('Limpieza completada');
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

cleanDatabase();
