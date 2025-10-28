import express from 'express';
import {
  createAppointment,
  getUserAppointments,
  deleteUserAppointment,
  getAppointmentById,
  updateAppointment
} from '../controllers/appointmentsController.js';
// import { getAppointmentsByDate } from '../controllers/appointmentsByDateController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, getUserAppointments);
router.post('/', authMiddleware, createAppointment);
// Ruta protegida para obtener citas por fecha
// router.get('/by-date', authMiddleware, getAppointmentsByDate);

router.get('/:id', authMiddleware, getAppointmentById);
router.put('/:id', authMiddleware, updateAppointment);
router.delete('/:id', authMiddleware, deleteUserAppointment);

export default router;
