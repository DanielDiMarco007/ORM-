const { DataTypes, Op } = require('sequelize');
const sequelize = require('../../Config/database');

const Usuario = sequelize.define('Usuario', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    nombreCompleto: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    correo: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    telefono: {
        type: DataTypes.STRING(20),
        allowNull: true
    }
}, {
    timestamps: true,
    paranoid: true,
    tableName: 'usuarios'
});

Usuario.addHook('afterDestroy', async (usuario, options) => {
    const { Reserva } = sequelize.models;

    await Reserva.update(
        { estado: 'cancelada' },
        {
            where: {
                usuarioId: usuario.id,
                estado: {
                    [Op.in]: ['pendiente', 'confirmada']
                }
            },
            transaction: options.transaction
        }
    );
});

// Además, liberar conectores que hayan quedado sin reservas activas
Usuario.addHook('afterDestroy', async (usuario, options) => {
    const { Reserva, Conector } = sequelize.models;

    // obtener conectores afectados por las reservas del usuario
    const reservas = await Reserva.findAll({
        where: { usuarioId: usuario.id },
        attributes: ['conectorId'],
        transaction: options.transaction
    });

    const conectorIds = [...new Set(reservas.map(r => r.conectorId).filter(Boolean))];

    for (const conectorId of conectorIds) {
        // verificar si quedan reservas pendientes/confirmadas para ese conector
        const pendientes = await Reserva.count({
            where: {
                conectorId,
                estado: { [Op.in]: ['pendiente', 'confirmada'] }
            },
            transaction: options.transaction
        });

        if (pendientes === 0) {
            await Conector.update({ estado: 'disponible' }, { where: { id: conectorId }, transaction: options.transaction });
        }
    }
});

module.exports = Usuario;