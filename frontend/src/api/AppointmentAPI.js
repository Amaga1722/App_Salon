 
import api from '../lib/axios';

export default {
  // Crear una nueva cita
  createAppointment(data) {
    return api.post('/appointments', data);
  },
  // Obtener citas del usuario autenticado
  getUserAppointments() {
    return api.get('/appointments');
  },
  // Eliminar una cita por ID
  deleteAppointment(id) {
    return api.delete(`/appointments/${id}`);
  },
  // Obtener una cita por ID
  getById(id) {
    return api.get(`/appointments/${id}`);
  },
   // Actualizar una cita por ID
  updateAppointment(id, data) {
    return api.put(`/appointments/${id}`, data);
  },
};
