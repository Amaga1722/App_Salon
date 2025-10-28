<script setup>

const route = useRoute()
</script>
<template>
    <div>
<nav class="flex border-b mb-5">
<RouterLink
:to="{ name: 'new-appointment' }"
class="px-4 py-2 font-bold uppercase -mb-px border-b-2 transition-colors"
:class="route.name === 'new-appointment' 
?
'border-blue-500 text-blue-600' 
: 'border-transparent text-gray-500 hover:text-gray-700'"
>
    
    Servicios
</RouterLink>
<RouterLink
:to="{ name: 'appointment-details' }"
class="px-4 py-2 font-bold uppercase -mb-px border-b-2 transition-colors"
:class="route.name === 'appointment-details' 
          ? 'border-blue-500 text-blue-600' 
          : 'border-transparent text-gray-500 hover:text-gray-700'"
>
    
    Cita y Resumen
</RouterLink>
</nav>
<div class="space-y-5 ">
        <RouterView />
    </div>
    </div>

    
</template>