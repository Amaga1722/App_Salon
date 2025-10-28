<script setup>
  import SelectedService from '../../components/SelectedService.vue';
  import { formatCurrency } from '../../helpers';
  import { useAppointmentsStore } from '../../stores/appointments';
  import DatePicker from '../../components/micro-components/DatePicker.vue';
  const appointments = useAppointmentsStore();
  const formatter = ref({
    date: 'DD/MM/YYY',
    month: 'MMM',
  });
</script>

<template>
  <h2 class="text-4xl font-extrabold text-white">Detalles de la cita</h2>
  <p class="text-white text-lg">Verifica la información y confirma tu cita</p>
  <h3 class="text-3xl font-extrabold text-white">Servicios</h3>

  <p v-if="appointments.noServicesSelected" class="text-white text-center">
    No hay servicios seleccionados
  </p>
  <div v-else class="grid gap-5">
    <SelectedService
      v-for="service in appointments.services"
      :key="service._id"
      :service="service"
    />
    <p class="text-right">
      Total: {{ formatCurrency(appointments.totalAmount) }}
    </p>
  </div>

  <div class="space-y-8" v-if="!appointments.noServicesSelected">
    <h3 class="text-2xl">Fecha y Hora</h3>
    <div class="lg:flex gap-5 items-start">
      <div class="w-full lg:w-96 flex justify-center rounded-lg">
        <DatePicker v-model="appointments.date" :formatter="formatter" />
      </div>

      <div class="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-5 mt-10 lg:mt-0">
        <button
          v-for="hour in appointments.hours"
          :key="hour"
          class="px-4 py-2 rounded-lg border border-gray-300 hover:bg-blue-100 transition text-gray-700 font-medium"
          @click="
            appointments.time = hour;
            console.log('[AppointmentView] Hora seleccionada:', hour);
          "
          :class="
            appointments.time === hour ? ' bg-blue-500 text-white' : 'bg-white'
          "
        >
          {{ hour }}
        </button>
      </div>
    </div>

    <div class="flex justify-end">
      <button
        v-if="appointments.isValidReservation"
        @click="appointments.saveAppointment"
        class="w-full md:w-auto bg-blue-500 p-2 rounded-lg uppercase"
      >
        Confirmar Reserva
      </button>
    </div>
  </div>
</template>
