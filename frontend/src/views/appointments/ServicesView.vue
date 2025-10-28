<script setup>
import {useServicesStore} from '../../stores/services.js'
import ServiceItem from '../../components/ServiceItem.vue';
const store = useServicesStore()


</script>
<template>
    <h2 class="text-4xl font-extrabold text-white">Servicios</h2>
    <p class="text-white text-lg mt-3">
      A continuación elige al menos un servicio para tu cita
    </p>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
<ServiceItem
v-for="service in store.services"
:key="service._id"
        :service="service"
/>
    </div>

</template>