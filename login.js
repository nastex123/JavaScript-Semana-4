function renderLogin() {
  document.getElementById("app").innerHTML = `
    <section class="section">
      <h1>Login GeoxorCorp ERP</h1>

      <input id="username" placeholder="Usuario">
      <input id="password" type="password" placeholder="Contraseña">

      <button class="btn" onclick="handleLogin()">Entrar</button>

      <p>Usuarios demo:</p>
      <p>admin / 1234</p>
      <p>user / 1234</p>
    </section>
  `;
}

function handleLogin() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;

  if (login(u, p)) {
    location.hash = "#/home";
  } else {
    alert("Credenciales incorrectas");
  }
}