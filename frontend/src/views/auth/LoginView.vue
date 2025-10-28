<script setup>
  import { useForm, useField } from 'vee-validate';
  import { useRouter } from 'vue-router';
  import { required, min, email as emailRule } from '@vee-validate/rules';
  import { defineRule } from 'vee-validate';
  import AuthAPI from '@/api/AuthAPI.js';
  import { useToast } from 'vue-toastification';

  defineRule('required', required);
  defineRule('min', min);
  defineRule('email', emailRule);

  const toast = useToast();
  const router = useRouter();
  const { handleSubmit, resetForm } = useForm();
  const { value: email, errorMessage: emailError } = useField(
    'email',
    'required|email',
  );
  const { value: password, errorMessage: passwordError } = useField(
    'password',
    'required|min:6',
  );

  const onSubmit = handleSubmit(async (values) => {
    try {
      const { data } = await AuthAPI.login(values);
      toast.success(data.msg, {
        timeout: false,
        closeOnClick: true,
        draggable: true,
      });

      localStorage.setItem('AUTH_TOKEN', data.token);
      router.push({ name: 'my-appointments' });
      resetForm();
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Error al iniciar sesión', {
        timeout: false,
        closeOnClick: true,
        draggable: true,
      });
    }
  });
</script>

<template>
  <form
    class="relative z-10 w-[400px] h-[520px] bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl rounded-xl p-10 flex flex-col"
    @submit="onSubmit"
  >
    <h3 class="text-2xl font-semibold text-white text-center mb-6">
      Iniciar Sesión
    </h3>

    <label for="email" class="text-white text-sm font-medium mt-2">Email</label>
    <input
      type="email"
      id="email"
      placeholder="Tu email"
      class="w-full mt-2 p-3 bg-white/10 text-white rounded-md placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      v-model="email"
    />
    <span v-if="emailError" class="text-red-500 text-xs mt-1">{{
      emailError
    }}</span>
    <label for="password" class="text-white text-sm font-medium mt-4"
      >Contraseña</label
    >
    <input
      type="password"
      id="password"
      placeholder="Tu contraseña"
      class="w-full mt-2 p-3 bg-white/10 text-white rounded-md placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      v-model="password"
    />
    <span v-if="passwordError" class="text-red-500 text-xs mt-1">{{
      passwordError
    }}</span>
    <button
      type="submit"
      class="mt-8 w-full bg-white text-[#080710] font-bold py-3 rounded-md hover:bg-gray-200 transition"
    >
      Entrar
    </button>
  </form>
</template>
