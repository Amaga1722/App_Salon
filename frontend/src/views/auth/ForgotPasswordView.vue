<template>
  <div class="forgot-password-container">
    
    <form
      class="relative z-10 w-[400px] h-[320px] bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl rounded-xl p-10 flex flex-col"
    >
    <h3 class="text-2xl font-semibold text-white text-center mb-6">
        Recuperar contraseña

      </h3>
           <label for="email" class="text-white text-sm font-medium mt-2">Email</label>
      <input
        type="email"
        id="email"
        placeholder="Tu email"
        class="w-full mt-2 p-3 bg-white/10 text-white rounded-md placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      /> 
      <button
        type="submit"
        class="mt-8 w-full bg-white text-[#080710] font-bold py-3 rounded-md hover:bg-gray-200 transition"
      >
        Enviar
      </button>
    </form>    
  </div>
</template>

<script>
export default {
  name: 'ForgotPasswordView',
};
</script>

