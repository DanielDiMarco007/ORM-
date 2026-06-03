'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('estaciones', [
      {
        id: '44444444-4444-4444-4444-444444444444',
        nombre: 'Estación Centro Bogotá',
        latitud: 4.7110,
        longitud: -74.0721,
        precioKw: 800.00,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '55555555-5555-5555-5555-555555555555',
        nombre: 'Estación Zona Rosa',
        latitud: 4.7669,
        longitud: -74.0474,
        precioKw: 900.00,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '66666666-6666-6666-6666-666666666666',
        nombre: 'Estación Suba',
        latitud: 4.8000,
        longitud: -74.0500,
        precioKw: 750.00,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('estaciones', null, {});
  }
};
