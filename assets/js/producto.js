const productDetail = document.querySelector("#productDetail");

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function renderProductDetail() {
  const productId = getProductIdFromUrl();
  const product = NexoStore.getProductById(productId);

  if (!product) {
    productDetail.innerHTML = `
      <div class="product-detail__content" data-testid="product-not-found">
        <span class="eyebrow">Producto no encontrado</span>
        <h1>No pudimos encontrar este producto.</h1>
        <p>Volvé al catálogo para elegir otro artículo.</p>
        <div class="detail-actions">
          <a class="button button--primary" href="index.html#productos" data-testid="back-to-catalog-link">Volver al catálogo</a>
        </div>
      </div>
    `;
    return;
  }

  productDetail.innerHTML = `
    <div class="product-detail__image" data-testid="detail-image-wrapper">
      <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/img/products/product-fallback.svg'" data-testid="detail-image" />
    </div>
    <div class="product-detail__content" data-testid="detail-content">
      <span class="eyebrow" data-testid="detail-meta">${product.category} · ${product.brand}</span>
      <h1 data-testid="detail-name">${product.name}</h1>
      <p data-testid="detail-description">${product.description}</p>
      <span class="price" data-testid="detail-price">${NexoStore.formatPrice(product.price)}</span>
      <div class="hero__stats">
        <span>${product.badge}</span>
        <span>Garantía oficial</span>
        <span>Stock disponible</span>
      </div>
      <div class="detail-actions">
        <button class="button button--primary" id="addProduct" type="button" data-testid="detail-add-to-cart-button">Agregar al carrito</button>
        <a class="button button--secondary" href="index.html#productos" data-testid="back-to-catalog-link">Volver al catálogo</a>
      </div>
    </div>
  `;

  document.querySelector("#addProduct").addEventListener("click", function () {
    NexoStore.addToCart(product.id);
    alert("Producto agregado al carrito. Podés verlo desde la página principal.");
  });
}

renderProductDetail();
