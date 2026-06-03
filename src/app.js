require('dotenv').config();
const express = require('express');
const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

async function startServer() {
    try {
        console.log('Conectandose a la BD...');
        // Use migrations in production: replace sync() with authenticate()
        await sequelize.authenticate();
        console.log('Conexión a la BD OK. Ejecuta `npm run db:migrate` si hace falta.');

        // Rutas
        const reservasRouter = require('./routes/reservas');
        app.use('/reservas', reservasRouter);

        app.listen(PORT, () => {
            console.log(`Backend corriendo en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('No se pudo inicializar el ecosistema: ', error);
        process.exit(1);
    }
}

startServer();