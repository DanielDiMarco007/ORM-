'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('consumos', [
      {
        id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
        fecha: '2026-06-01',
        kwConsumidos: 25.50,
        totalPagar: 20400.00,
        usuarioId: '11111111-1111-1111-1111-111111111111',
        estacionId: '44444444-4444-4444-4444-444444444444',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
        fecha: '2026-06-02',
        kwConsumidos: 30.25,
        totalPagar: 27225.00,
        usuarioId: '22222222-2222-2222-2222-222222222222',
        estacionId: '44444444-4444-4444-4444-444444444444',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'ffffffff-ffff-ffff-ffff-ffffffffffff',
        fecha: '2026-06-03',
        kwConsumidos: 45.75,
        totalPagar: 43462.50,
        usuarioId: '33333333-3333-3333-3333-333333333333',
        estacionId: '55555555-5555-5555-5555-555555555555',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('consumos', null, {});
  }
};
