function renderContacto() {
  document.getElementById("app").innerHTML = `
    <section class="section">
      <h1>Contacto</h1>

      <input placeholder="Nombre">
      <input placeholder="Correo">
      <textarea placeholder="Mensaje"></textarea>

      <button class="btn">Enviar mensaje</button>
    </section>
  `;
}