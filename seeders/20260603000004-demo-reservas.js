'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('reservas', [
      {
        id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
        fechaReserva: '2026-06-10',
        horaInicio: '10:00:00',
        estado: 'pendiente',
        totalPagar: 12000.00,
        usuarioId: '11111111-1111-1111-1111-111111111111',
        conectorId: '77777777-7777-7777-7777-777777777777',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
        fechaReserva: '2026-06-11',
        horaInicio: '14:30:00',
        estado: 'confirmada',
        totalPagar: 18000.00,
        usuarioId: '22222222-2222-2222-2222-222222222222',
        conectorId: '88888888-8888-8888-8888-888888888888',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
        fechaReserva: '2026-06-12',
        horaInicio: '09:00:00',
        estado: 'pendiente',
        totalPagar: 15000.00,
        usuarioId: '33333333-3333-3333-3333-333333333333',
        conectorId: '99999999-9999-9999-9999-999999999999',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('reservas', null, {});
  }
};
