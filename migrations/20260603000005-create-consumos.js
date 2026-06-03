'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('consumos', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      fecha: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      kwConsumidos: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      totalPagar: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false
      },
      usuarioId: {
        type: Sequelize.UUID,
        allowNull: true
      },
      estacionId: {
        type: Sequelize.UUID,
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('consumos');
  }
};
