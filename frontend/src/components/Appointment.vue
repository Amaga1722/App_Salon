<script setup>
  import { displayDate } from '../helpers/date';
  import { formatCurrency } from '../helpers';

  defineProps({
    appointment: {
      type: Object,
      required: true,
    },
  });
</script>

<template>
  <div v-if="appointment" class="bg-white p-5 space-y-3 rounded-lg">
    <p class="text-gray-500 font-black">
      Fecha: <span class="font-light">{{ displayDate(appointment.date) }}</span>
      <span class="mx-4"></span>
      Hora: <span class="font-light">{{ appointment.time }} Horas</span>
    </p>

    <p class="text-lg font-black text-gray-900">
      Servicios Solicitados en la cita
    </p>
    <div
      v-for="service in appointment.services"
      :key="service._id || service.name"
    >
      <p class="text-gray-900">{{ service.name }}</p>
      <p class="text-2xl font-black text-blue-500">
        {{ formatCurrency(service.price) }}
      </p>
    </div>

    <p class="text-2xl font-black text-right text-gray-900">
      Total a pagar:
      <span class="text-blue-600">
        {{ formatCurrency(appointment.totalAmount) }}
      </span>
    </p>
    <div class="flex gap-2 items-center">
      <RouterLink
                :to="{name: 'edit-appointment', params: { id : appointment._id} }"
                class="bg-slate-600 hover:bg-slate-700 rounded-lg p-3 text-white text-sm uppercase font-black flex-1 md:flex-none"
            >
                Editar Cita
            </RouterLink>
      <button 
        class="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg uppercase text-sm font-black flex-1 md:flex-none "
        @click="$emit('cancel', appointment._id)">
        Cancelar cita
      </button>
    </div>
  </div>
</template>
