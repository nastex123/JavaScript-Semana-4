const app = document.getElementById("app");

function router() {
  const path = location.hash || "#/home";
  const user = getUser();

  // LOGIN ROUTE
  if (path === "#/login") {
    renderLogin();
    return;
  }

  // PROTECCIÓN ERP
  if (!user && path !== "#/login") {
    location.hash = "#/login";
    return;
  }

  switch (path) {
    case "#/home":
      renderHome();
      break;

    case "#/productos":
      renderProductos();
      break;

    case "#/contacto":
      renderContacto();
      break;

    case "#/admin":
      if (getUser().role !== "admin") {
        app.innerHTML = `<h1>Acceso denegado</h1>`;
        return;
      }
      renderERP();
      break;

    default:
      app.innerHTML = `
        <section class="section">
          <h1>404</h1>
          <p>Página no encontrada</p>
        </section>
      `;
  }
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);