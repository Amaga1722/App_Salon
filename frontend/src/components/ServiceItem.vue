<script setup>
import {useAppointmentsStore} from '../stores/appointments'

const appointments = useAppointmentsStore()
const props = defineProps({
    service: {
        type:Object,
        required: true
    }
})


</script>
<template>

  <div
    @click="appointments.onServiceSelected(props.service)"
    class="cursor-pointer rounded-2xl p-6 border-2 transition-all duration-200"
    :class="appointments.isServiceSelected(service._id)
      ? 'bg-gray-800 border-gray-600 text-white'
      : 'bg-white border-gray-300 text-gray-600 hover:border-blue-400'"
  >
    <h3 class="font-semibold mb-2 " >{{ service.name }}</h3>
    
    <p class="text-2xl font-bold">
      {{ service.price.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' }) }}
    </p>
  </div>
</template>