let productsData = [];
let currentPage = 1;
const limit = 9;

async function renderProductos() {
  const res = await fetch("https://dummyjson.com/products?limit=300");
  const data = await res.json();
  productsData = data.products;

  renderPage(currentPage);
}

function renderPage(page) {
  const app = document.getElementById("app");

  const start = (page - 1) * limit;
  const end = start + limit;

  const pageItems = productsData.slice(start, end);
  const totalPages = Math.ceil(productsData.length / limit);

  app.innerHTML = `
    <section class="section">
      <h1>Productos</h1>

      <div class="products-grid">
        ${pageItems.map(p => {
          let rarity = "common";
          if (p.price > 700) rarity = "legendary";
          else if (p.price > 300) rarity = "epic";

          return `
            <div class="product-card ${rarity}" onclick="openProduct(${p.id})">
              <span class="rarity-badge ${rarity}">${rarity.toUpperCase()}</span>
              <div class="img-wrap">
                <img src="${p.thumbnail}" />
              </div>
              <div class="info">
                <h3>${p.title}</h3>
                <div class="bottom">
                  <span class="price">$${p.price}</span>
                  <span class="tag">${p.category}</span>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="pagination">
        <button onclick="changePage(-1)">⬅ Atrás</button>

        ${Array.from({ length: totalPages }).map((_, i) => `
          <button class="${page === i + 1 ? "active" : ""}"
                  onclick="goToPage(${i + 1})">
            ${i + 1}
          </button>
        `).join("")}

        <button onclick="changePage(1)">Siguiente ➡</button>
      </div>
    </section>
  `;
}

function goToPage(page) {
  currentPage = page;
  renderPage(currentPage);
}

function changePage(dir) {
  const totalPages = Math.ceil(productsData.length / limit);

  currentPage += dir;

  if (currentPage < 1) currentPage = 1;
  if (currentPage > totalPages) currentPage = totalPages;

  renderPage(currentPage);
}

function openProduct(id) {
  const product = productsData.find(p => p.id === id);

  alert(`${product.title}\n\n$${product.price}\n\n${product.description}`);
}
