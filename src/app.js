require('dotenv').config();
const express = require('express');
const { sequelize } = require('./models');

const app = express();
const START_PORT = Number(process.env.PORT) || 3001;

app.use(express.json());

function startListening(port) {
    return new Promise((resolve, reject) => {
        const server = app.listen(port, () => resolve(server));

        server.on('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                reject(error);
                return;
            }

            reject(error);
        });
    });
}

async function startServer() {
    try {
        console.log('Conectandose a la BD...');
        // Use migrations in production: replace sync() with authenticate()
        await sequelize.authenticate();
        console.log('Conexión a la BD OK. Ejecuta `npm run db:migrate` si hace falta.');

        // Rutas
        const reservasRouter = require('./routes/reservas');
        app.use('/reservas', reservasRouter);

        let port = START_PORT;
        while (port < START_PORT + 20) {
            try {
                await startListening(port);
                console.log(`Backend corriendo en http://localhost:${port}`);
                return;
            } catch (error) {
                if (error.code !== 'EADDRINUSE') {
                    throw error;
                }

                port += 1;
            }
        }

        throw new Error(`No se pudo encontrar un puerto libre desde ${START_PORT}`);
    } catch (error) {
        console.error('No se pudo inicializar el ecosistema: ', error);
        process.exit(1);
    }
}

startServer();