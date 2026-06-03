const { DataTypes } = require('sequelize');
const sequelize = require('../../Config/database');

const Reserva = sequelize.define('Reserva', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    fechaReserva: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    horaInicio: {
        type: DataTypes.TIME,
        allowNull: false
    },
    estado: {
        type: DataTypes.ENUM('pendiente', 'confirmada', 'cancelada', 'finalizada'),
        allowNull: false,
        defaultValue: 'pendiente'
    },
    totalPagar: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
            isDecimal: true,
            min: 0
        }
    }
}, {
    timestamps: true,
    tableName: 'reservas'
});

module.exports = Reserva;
