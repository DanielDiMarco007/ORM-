const { DataTypes } = require('sequelize');
const sequelize = require('../../Config/database');

const Estacion = sequelize.define('Estacion', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING(120),
        allowNull: false
    },
    latitud: {
        type: DataTypes.DECIMAL(9, 6),
        allowNull: false,
        validate: {
            isDecimal: true,
            min: -4,
            max: 13,
            isColombiaLatitude(value) {
                if (Number(value) < -4 || Number(value) > 13) {
                    throw new Error('La latitud debe estar entre -4 y 13 grados para Colombia.');
                }
            }
        }
    },
    longitud: {
        type: DataTypes.DECIMAL(9, 6),
        allowNull: false,
        validate: {
            isDecimal: true,
            min: -82,
            max: -66,
            isColombiaLongitude(value) {
                if (Number(value) < -82 || Number(value) > -66) {
                    throw new Error('La longitud debe estar entre -82 y -66 grados para Colombia.');
                }
            }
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
    }
}, {
    timestamps: true,
    tableName: 'estaciones'
});

Estacion.beforeUpdate((estacion) => {
    if (estacion.changed('precioKw')) {
        const anterior = parseFloat(estacion.previous('precioKw') || 0);
        const actual = parseFloat(estacion.get('precioKw'));

        if (anterior > 0 && (actual / anterior > 3 || anterior / actual > 3)) {
            throw new Error('El precio por KW de la estación no puede cambiar de manera absurda.');
        }
    }
});

module.exports = Estacion;