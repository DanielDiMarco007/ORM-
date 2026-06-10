const sequelize = require('../../Config/database');

const Usuario = require('./Usuario');
const Estacion = require('./Estacion');
const Conector = require('./Conector');
const Reserva = require('./Reserva');
const Consumo = require('./Consumo');

Estacion.hasMany(Conector, {
    foreignKey: { name: 'estacionId', allowNull: false },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});
Conector.belongsTo(Estacion, {
    foreignKey: { name: 'estacionId', allowNull: false },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});

Usuario.belongsToMany(Conector, {
    through: Reserva,
    foreignKey: 'usuarioId',
    otherKey: 'conectorId'
});
Conector.belongsToMany(Usuario, {
    through: Reserva,
    foreignKey: 'conectorId',
    otherKey: 'usuarioId'
});

Usuario.hasMany(Reserva, {
    foreignKey: { name: 'usuarioId', allowNull: false },
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
});
Reserva.belongsTo(Usuario, {
    foreignKey: { name: 'usuarioId', allowNull: false },
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
});

Conector.hasMany(Reserva, {
    foreignKey: { name: 'conectorId', allowNull: false },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});
Reserva.belongsTo(Conector, {
    foreignKey: { name: 'conectorId', allowNull: false },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});

Usuario.hasMany(Consumo, {
    foreignKey: { name: 'usuarioId', allowNull: false },
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
});
Consumo.belongsTo(Usuario, {
    foreignKey: { name: 'usuarioId', allowNull: false },
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
});

Estacion.hasMany(Consumo, {
    foreignKey: { name: 'estacionId', allowNull: false },
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
});
Consumo.belongsTo(Estacion, {
    foreignKey: { name: 'estacionId', allowNull: false },
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE'
});

module.exports = {
    sequelize,
    Usuario,
    Estacion,
    Conector,
    Reserva,
    Consumo
};
