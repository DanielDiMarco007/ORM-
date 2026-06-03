const { DataTypes } = require('sequelize');
const sequelize = require('../../Config/database');

const Conector = sequelize.define('Conector', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    tipo: {
        type: DataTypes.ENUM('Tipo1', 'Tipo2', 'CCS', 'CHAdeMO'),
        allowNull: false
    },
    potenciaKw: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
        validate: {
            isDecimal: true,
            min: 0.5
        }
    },
    precioKw: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
            isDecimal: true,
            min: 100,
            max: 200000
        }
    },
    esta_bueno: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    },
    estado: {
        type: DataTypes.ENUM('disponible', 'ocupado', 'mantenimiento'),
        allowNull: false,
        defaultValue: 'disponible'
    }
}, {
    timestamps: true,
    tableName: 'conectores'
});

Conector.beforeUpdate((conector) => {
    if (conector.changed('precioKw')) {
        const anterior = parseFloat(conector.previous('precioKw') || 0);
        const actual = parseFloat(conector.get('precioKw'));

        if (anterior > 0 && (actual / anterior > 3 || anterior / actual > 3)) {
            throw new Error('El precio por KW no puede cambiar de manera absurda en el conector.');
        }
    }
});

module.exports = Conector;
