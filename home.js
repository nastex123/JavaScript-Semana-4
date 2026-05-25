function renderHome() {
  const app = document.getElementById("app");

  // datos dinámicos fake
  const revenue = Math.floor(5000 + Math.random() * 5000);
  const users = Math.floor(200 + Math.random() * 800);
  const sales = Math.floor(50 + Math.random() * 150);
  const growth = (Math.random() * 20).toFixed(1);

  app.innerHTML = `
    <section class="section hero">
      <h1>GeoxorCorp Dashboard</h1>
      <p>Métricas en tiempo real de tu ecosistema digital</p>
    </section>

    <!-- METRICS -->
    <section class="section grid">

      <div class="card metric">
        <h2>$${revenue}</h2>
        <p>Ingresos estimados</p>
        <div class="bar"><div style="width:${revenue/100}%;"></div></div>
      </div>

      <div class="card metric">
        <h2>${users}</h2>
        <p>Usuarios activos</p>
        <div class="bar"><div style="width:${users/10}%;"></div></div>
      </div>

      <div class="card metric">
        <h2>${sales}</h2>
        <p>Ventas hoy</p>
        <div class="bar"><div style="width:${sales}%;"></div></div>
      </div>

      <div class="card metric">
        <h2>+${growth}%</h2>
        <p>Crecimiento mensual</p>
        <div class="bar"><div style="width:${growth * 5}%;"></div></div>
      </div>

    </section>

    <!-- GRAPH -->
    <section class="section">
      <div class="card">
        <h2>📊 Actividad semanal</h2>

        <div class="chart">
          ${generateFakeChart()}
        </div>
      </div>
    </section>

    <!-- STATUS PANEL -->
    <section class="section grid">

      <div class="card">
        <h3>🟢 Servidor</h3>
        <p>Operativo</p>
      </div>

      <div class="card">
        <h3>🟡 API</h3>
        <p>Estable</p>
      </div>

      <div class="card">
        <h3>🟢 Base de datos</h3>
        <p>Conectada</p>
      </div>

    </section>
  `;
}

function generateFakeChart() {
  let bars = "";

  for (let i = 0; i < 12; i++) {
    const h = Math.floor(Math.random() * 100);
    bars += `<div class="bar-col" style="height:${h}px"></div>`;
  }

  return `<div class="chart-container">${bars}</div>`;
}