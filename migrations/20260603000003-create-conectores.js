'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('conectores', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      tipo: {
        type: Sequelize.ENUM('Tipo1', 'Tipo2', 'CCS', 'CHAdeMO'),
        allowNull: false
      },
      potenciaKw: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false
      },
      precioKw: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      estado: {
        type: Sequelize.ENUM('disponible', 'ocupado', 'mantenimiento'),
        allowNull: false,
        defaultValue: 'disponible'
      },
      esta_bueno: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      estacionId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'estaciones',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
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
    await queryInterface.dropTable('conectores');
  }
};
