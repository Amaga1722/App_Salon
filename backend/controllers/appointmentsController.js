// Actualizar una cita por ID
const updateAppointment = async (req, res) => {
  const { id } = req.params;

  // Validar por object id
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ msg: 'ID no válido' });
  }

  const appointment = await Appointment.findById(id).populate('services');
  if (!appointment) {
    return res.status(404).json({ msg: 'La Cita no existe' });
  }

  if (appointment.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ msg: 'No tienes los permisos' });
  }

  const { date, time, totalAmount, services } = req.body;
  appointment.date = date;
  appointment.time = time;
  appointment.totalAmount = totalAmount;
  appointment.services = services;

  try {
    const result = await appointment.save();
    // Si tienes función para enviar email, descomenta la siguiente línea
    // await sendEmailUpdateAppointment({ date: formatDate(result.date), time: result.time });
    res.json({ msg: 'Cita Actualizada Correctamente' });
  } catch (error) {
    res.status(500).json({ msg: 'Error al actualizar la cita' });
  }
};

import Appointment from '../models/Appointment.js';
import { validateObjectById, handleNotFoundError } from '../utils/index.js'

// Crear una nueva cita asociada al usuario autenticado
const createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment({
      ...req.body,
      user: req.user._id,
    });
    const saved = await appointment.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ msg: 'Error al crear la cita' });
  }
};

// Obtener todas las citas del usuario autenticado
const getUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      user: req.user._id,
    }).populate('services');
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener las citas' });
  }
};
 
//Obtener cita por ID
const getAppointmentById = async (req, res) => {
    const { id } = req.params

    // Validar por object id
    if(validateObjectById(id, res)) return

    // Validar que exista
    const appointment = await Appointment.findById(id).populate('services')
    if(!appointment) {
        return handleNotFoundError('La cita no existe', res)
    }

    if(appointment.user.toString() !== req.user._id.toString()) {
        const error = new Error('No tienes los permisos')
        return res.status(403).json({msg: error.message})
    }

    // Retornar la cita
    res.json(appointment)
}

// Eliminar una cita por su ID (solo si pertenece al usuario autenticado)
const deleteUserAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!appointment) {
      return res.status(404).json({ msg: 'Cita no encontrada o no autorizada' });
    }

    res.json({ msg: 'Cita eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar la cita:', error);
    res.status(500).json({ msg: 'Error al eliminar la cita' });
  }
};


export { createAppointment, getUserAppointments, deleteUserAppointment, getAppointmentById, updateAppointment };
