<script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import AuthAPI from '@/api/AuthAPI.js';
  import { useToast } from 'vue-toastification';

  const route = useRoute();
  const router = useRouter();
  const toast = useToast();

  const message = ref('');

  onMounted(async () => {
    const token = route.params.token;
    try {
      const { data } = await AuthAPI.verifyAccount(token);
      message.value = data.msg;
      toast.success(data.msg, {
        timeout: false,
        closeOnClick: true,
        draggable: true,
      });
      setTimeout(() => {
        router.push({ name: 'login' });
      }, 5000);
    } catch (error) {
      message.value = error.response?.data?.msg;
      toast.error(message.value, {
        timeout: false,
        closeOnClick: true,
        draggable: true,
      });
    }
  });
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-[400px]">
    <div class="text-xl font-semibold mb-4 text-center text-white">
      {{ message }}
    </div>
    <div class="text-white text-xs text-center mt-2">
      Si tu cuenta fue confirmada, serás redirigido automáticamente al login
    </div>
  </div>
</template>
