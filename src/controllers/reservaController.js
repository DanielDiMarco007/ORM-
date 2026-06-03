const { sequelize, Reserva, Conector, Usuario } = require('../models');
const { Op } = require('sequelize');

async function crearReserva(req, res) {
    const { usuarioId, conectorId, fechaReserva, horaInicio, totalPagar } = req.body;

    if (!usuarioId || !conectorId || !fechaReserva || !horaInicio || typeof totalPagar === 'undefined') {
        return res.status(400).json({ message: 'Faltan datos obligatorios.' });
    }

    let transaction;
    try {
        transaction = await sequelize.transaction();

        // Verificar usuario
        const usuario = await Usuario.findByPk(usuarioId, { transaction });
        if (!usuario) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Usuario no encontrado.' });
        }

        // Bloquear el conector para evitar condiciones de carrera
        const conector = await Conector.findByPk(conectorId, { transaction, lock: transaction.LOCK.UPDATE });
        if (!conector) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Conector no encontrado.' });
        }

        if (conector.estado !== 'disponible') {
            await transaction.rollback();
            return res.status(400).json({ message: 'Conector no está disponible.' });
        }

        // Si existe la columna esta_bueno, verificarla
        if (typeof conector.esta_bueno !== 'undefined' && !conector.esta_bueno) {
            await transaction.rollback();
            return res.status(400).json({ message: 'Conector no está en condiciones de uso.' });
        }

        // Verificar que no exista otra reserva para mismo conector/fecha/hora en estado pendiente o confirmada
        const conflicto = await Reserva.findOne({
            where: {
                conectorId,
                fechaReserva,
                horaInicio,
                estado: { [Op.in]: ['pendiente', 'confirmada'] }
            },
            transaction,
            lock: transaction.LOCK.UPDATE
        });

        if (conflicto) {
            await transaction.rollback();
            return res.status(409).json({ message: 'Ya existe una reserva activa en esa fecha y hora para este conector.' });
        }

        // Crear reserva
        const reserva = await Reserva.create({
            usuarioId,
            conectorId,
            fechaReserva,
            horaInicio,
            totalPagar,
            estado: 'pendiente'
        }, { transaction });

        // Marcar conector como ocupado
        await conector.update({ estado: 'ocupado' }, { transaction });

        await transaction.commit();

        return res.status(201).json({ message: 'Reserva creada.', reserva });
    } catch (error) {
        if (transaction) await transaction.rollback();
        console.error('Error crearReserva:', error);
        return res.status(500).json({ message: 'Error al crear la reserva.', error: error.message });
    }
}

module.exports = { crearReserva };
