<script setup>
  import { useToast } from 'vue-toastification';
  import AuthAPI from '@/api/AuthAPI.js';
  import { useForm, useField } from 'vee-validate';
  import {
    required,
    min,
    email as emailRule,
    confirmed,
  } from '@vee-validate/rules';
  import { defineRule } from 'vee-validate';

  const toast = useToast();

  defineRule('required', required);
  defineRule('min', min);
  defineRule('email', emailRule);
  defineRule('confirmed', confirmed);

  const { handleSubmit, errors, resetForm } = useForm();
  const { value: name, errorMessage: nameError } = useField(
    'name',
    'required|min:2',
  );
  const { value: email, errorMessage: emailError } = useField(
    'email',
    'required|email',
  );
  const { value: password, errorMessage: passwordError } = useField(
    'password',
    'required|min:6',
  );
  const { value: password_confirm, errorMessage: passwordConfirmError } =
    useField('password_confirm', 'required|confirmed:@password');

  const onSubmit = handleSubmit(async (values) => {
    try {
      const { data } = await AuthAPI.register(values);
      toast.success(data.msg, {
        timeout: false,
        closeOnClick: true,
        draggable: true,
      });
      resetForm();
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Error al registrar usuario', {
        timeout: false,
        closeOnClick: true,
        draggable: true,
      });
    }
  });
</script>
<template>
  <form
    class="relative z-10 w-[400px] h-[580px] bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl rounded-xl p-10 flex flex-col"
    @submit="onSubmit"
  >
    <h3 class="text-2xl font-semibold text-white text-center mb-6">
      Registrate
    </h3>

    <label for="name" class="text-white text-sm font-medium mt-2">Nombre</label>
    <input
      type="text"
      id="name"
      placeholder="Tu nombre"
      class="w-full mt-2 p-3 bg-white/10 text-white rounded-md placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      v-model="name"
    />
    <span v-if="nameError" class="text-red-500 text-xs mt-1">{{
      nameError
    }}</span>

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

    <label for="password_confirm" class="text-white text-sm font-medium mt-4"
      >Confirmar Contraseña</label
    >
    <input
      type="password"
      id="password_confirm"
      placeholder="Confirma tu contraseña"
      class="w-full mt-2 p-3 bg-white/10 text-white rounded-md placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      v-model="password_confirm"
    />
    <span v-if="passwordConfirmError" class="text-red-500 text-xs mt-1">{{
      passwordConfirmError
    }}</span>

    <button
      type="submit"
      class="mt-8 w-full bg-white text-[#080710] font-bold py-3 rounded-md hover:bg-gray-200 transition"
    >
      Crear cuenta
    </button>
  </form>
</template>
