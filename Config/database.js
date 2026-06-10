require('dotenv').config();
const { Sequelize } = require('sequelize');
const config = require('./config.json');

const env = process.env.NODE_ENV || 'development';
const fallbackConfig = config[env] || config.development;

const sequelize = new Sequelize(
    process.env.DB_NAME || fallbackConfig.database,
    process.env.DB_USER || fallbackConfig.username,
    process.env.DB_PASSWORD || fallbackConfig.password,
    {
        host: process.env.DB_HOST || fallbackConfig.host,
        port: process.env.DB_PORT || fallbackConfig.port,
        dialect: 'mysql',
        logging: process.env.NODE_ENV === 'development' ? console.log : false
    }
);

module.exports = sequelize;