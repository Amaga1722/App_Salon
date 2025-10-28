<template>
  <div class="auth-layout">
    <header>
      <h1>Bienvenido a SalonMEVN</h1>
      <nav>
        <router-link to="/auth/login">Iniciar sesión</router-link>
        <router-link to="/auth/register">Registrarse</router-link>
      </nav>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'AuthLayout',
};
</script>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #f7f7f7;
}
header {
  width: 100%;
  padding: 2rem 0;
  background: #007bff;
  color: #fff;
  text-align: center;
}
nav {
  margin-top: 1rem;
}
nav a {
  margin: 0 1rem;
  color: #fff;
  text-decoration: underline;
}
main {
  flex: 1;
  width: 100%;
  max-width: 500px;
  margin: 2rem auto;
}
</style>
