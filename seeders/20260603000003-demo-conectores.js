'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('conectores', [
      {
        id: '77777777-7777-7777-7777-777777777777',
        tipo: 'CCS',
        potenciaKw: 50.00,
        precioKw: 900.00,
        estado: 'disponible',
        esta_bueno: true,
        estacionId: '44444444-4444-4444-4444-444444444444',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '88888888-8888-8888-8888-888888888888',
        tipo: 'Tipo2',
        potenciaKw: 30.00,
        precioKw: 850.00,
        estado: 'disponible',
        esta_bueno: true,
        estacionId: '44444444-4444-4444-4444-444444444444',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '99999999-9999-9999-9999-999999999999',
        tipo: 'CHAdeMO',
        potenciaKw: 60.00,
        precioKw: 950.00,
        estado: 'disponible',
        esta_bueno: true,
        estacionId: '55555555-5555-5555-5555-555555555555',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('conectores', null, {});
  }
};
