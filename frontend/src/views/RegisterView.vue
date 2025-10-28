<template>
  <div class="register-container">
    <h2>Registro de Usuario</h2>
    <!-- Aquí irá el formulario de registro -->
    <form>
      <label for="name">Nombre</label>
      <input type="text" id="name" name="name" />
      <label for="email">Email</label>
      <input type="email" id="email" name="email" />
      <label for="password">Contraseña</label>
      <input type="password" id="password" name="password" />
      <button type="submit">Registrarse</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'RegisterView',
};
</script>

<style scoped>
.register-container {
  max-width: 400px;
  margin: 0 auto;
  padding: 2rem;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
form {
  display: flex;
  flex-direction: column;
}
label {
  margin-top: 1rem;
}
input {
  padding: 0.5rem;
  margin-top: 0.5rem;
}
button {
  margin-top: 2rem;
  padding: 0.75rem;
  background: #007bff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background: #0056b3;
}
</style>
