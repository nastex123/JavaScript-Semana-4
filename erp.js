function renderERP() {
  const user = getUser();

  document.getElementById("app").innerHTML = `
    <section class="section">
      <h1>ERP Dashboard</h1>
      <p>Bienvenido, ${user.username} (${user.role})</p>

      <button class="btn" onclick="logout()">Salir</button>
    </section>

    <section class="section grid">

      <div class="card">
        <h2>📦 Productos</h2>
        <p>Gestión del catálogo</p>
      </div>

      <div class="card">
        <h2>👥 Usuarios</h2>
        <p>Usuarios activos del sistema</p>
      </div>

      <div class="card">
        <h2>💰 Ventas</h2>
        <p>Control de ingresos</p>
      </div>

      <div class="card">
        <h2>📊 Analytics</h2>
        <p>Datos en tiempo real</p>
      </div>

    </section>
  `;
}