'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('usuarios', [
      {
        id: '11111111-1111-1111-1111-111111111111',
        nombreCompleto: 'Juan Pérez',
        correo: 'juan2@ecovolt.test',
        telefono: '3001234567',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '22222222-2222-2222-2222-222222222222',
        nombreCompleto: 'María García',
        correo: 'maria2@ecovolt.test',
        telefono: '3109876543',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '33333333-3333-3333-3333-333333333333',
        nombreCompleto: 'Carlos López',
        correo: 'carlos2@ecovolt.test',
        telefono: '3215555555',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('usuarios', null, {});
  }
};
