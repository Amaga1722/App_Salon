import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import Appointmentslayout from '../views/appointments/Appointmentslayout.vue';
import AuthAPI from '../api/AuthAPI';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/auth',
    component: () => import('../views/auth/AuthLayout.vue'),
    children: [
      {
        path: 'login',
        name: 'login',
        component: () => import('../views/auth/LoginView.vue'),
      },
      {
        path: 'register',
        name: 'register',
        component: () => import('../views/auth/RegisterView.vue'),
      },
      {
        path: 'forgot-password',
        name: 'forgot-password',
        component: () => import('../views/auth/ForgotPasswordView.vue'),
      },
    ],
  },
  {
    path: '/auth/confirmar-cuenta/:token',
    name: 'confirm-account',
    component: () => import('../views/auth/ConfirmAccountView.vue'),
  },
  {
    path: '/reservas',
    name: 'appointments',
    meta: { requiresAuth: true },
    component: Appointmentslayout,
    children: [
      {
        path: 'mis-reservas',
        name: 'my-appointments',
        component: () => import('../views/appointments/MyAppointmentsView.vue'),
      },
      {
        path: 'nueva',
        component: () => import('../views/appointments/NewAppointmentsLayout.vue'),
        children: [
          {
            path: '',
            name: 'new-appointment',
            component: () => import('../views/appointments/ServicesView.vue'),
          },
          {
            path: 'detalles',
            name: 'appointment-details',
            component: () => import('../views/appointments/AppointmentView.vue'),
          },
        ],
      },
      // Rutas para editar cita
      {
        path: 'editar/:id',
        component: () => import('../views/appointments/EditAppointmentLayout.vue'),
        children: [
          {
            path: '',
            name: 'edit-appointment',
            component: () => import('../views/appointments/ServicesView.vue'),
          },
          {
            path: 'detalles',
            name: 'edit-appointment-details',
            component: () => import('../views/appointments/AppointmentView.vue'),
          },
        ],
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Guard de navegación para rutas protegidas
router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some((url) => url.meta.requiresAuth);

  if (requiresAuth) {
    const token = localStorage.getItem('AUTH_TOKEN');
    if (!token) return next({ name: 'login' });

    try {
      const { data } = await AuthAPI.auth(); // ahora el token viaja automáticamente

      next();
    } catch (error) {
      next({ name: 'login' });
    }
  } else {
    next();
  }
});

export default router;
