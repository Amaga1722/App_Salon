import { defineStore } from 'pinia';
import { useRouter } from 'vue-router';
import AuthAPI from '../api/AuthAPI';
import AppointmentAPI from '../api/AppointmentAPI';

export const useUserStore = defineStore('user', () => {
  const router = useRouter();

  const user = ref({});
  const userAppointments = ref([]);
  const loading = ref(true);

 async function fetchUser() {
  try {
    const { data } = await AuthAPI.auth()
    console.log('[STORE] Usuario cargado:', data)
    user.value = data.user
    await getUserAppointments()
  } catch (error) {
    console.log('[STORE] Error al cargar usuario:', error)
  } finally {
    loading.value = false
  }
}



  async function getUserAppointments() {
    const { data } = await AppointmentAPI.getUserAppointments(user.value._id);
    userAppointments.value = data;
  }

  function logout() {
    localStorage.removeItem('AUTH_TOKEN');
    user.value = {};
    router.push({ name: 'login' });
  }

   const getUserName = computed(() => user.value?.name ?? '')

  const noAppointments = computed(() => userAppointments.value.length === 0);

  return {
    user,
    userAppointments,
    getUserAppointments,
    loading,
    logout,
    getUserName,
    noAppointments,
    fetchUser
  };
});
