import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import AppointmentAPI from '../api/AppointmentAPI';
import { useToast } from 'vue-toastification';

 
import { useRouter } from 'vue-router';
import { useUserStore } from './user';


export const useAppointmentsStore = defineStore('appointments', () => {
  const services = ref([]);
  const date = ref('');
  const hours = ref([]);
  const time = ref('');

  const starHour = 10;

  const endHour = 19;
  for (let hour = starHour; hour <= endHour; hour++) {
    hours.value.push(hour + ':00');
  }

  const selectedAppointment = ref(null);

function setSelectedAppointment(appointment) {
  selectedAppointment.value = appointment;
}

  const onServiceSelected = (service) => {
    if (services.value.some((s) => s._id === service._id)) {
      services.value = services.value.filter(
        (selectedService) => selectedService._id !== service._id,
      );

      console.log('Ya está en la cita');
    } else {
      if (services.value.length === 2) {
        alert('Máximo 2 servicios por cita');
      }
      services.value.push(service);
    }
  };

  const isServiceSelected = (id) => {
    return services.value.some((s) => s._id === id);
  };

  const noServicesSelected = computed(() => services.value.length === 0);

  const totalAmount = computed(() => {
    return services.value.reduce((acc, services) => acc + services.price, 0);
  });

  const isValidReservation = computed(() => {
    return services.value.length > 0 && !!date.value && !!time.value;
  });

  const toast = useToast();
  const router = useRouter();

  async function saveAppointment() {
    
    const appointment = {
      services: services.value.map((service) => service._id),
      date: date.value,
      time: time.value,
      totalAmount: totalAmount.value,
    };
    try {
      const { data } = await AppointmentAPI.createAppointment(appointment);
      const userStore = useUserStore();
      await userStore.getUserAppointments();
      toast.success(data.msg || 'Cita creada correctamente');
      clearAppointmentData();
      router.push({ name: 'my-appointments' });
    } catch (error) {
      toast.error(error?.response?.data?.msg || 'Error al crear cita');
    }
  }

  function clearAppointmentData() {
    services.value = [];
    date.value = '';
    selectedAppointment,
    setSelectedAppointment,
    time.value = '';
  }

  return {
    onServiceSelected,
    isServiceSelected,
    noServicesSelected,
    services,
    date,
    hours,
    time,
    totalAmount,
    isValidReservation,
    saveAppointment,
    setSelectedAppointment
  };
});
