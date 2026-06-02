const productsGrid = document.querySelector("#productsGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const categoryFilters = document.querySelector("#categoryFilters");
const cartCount = document.querySelector("#cartCount");
const openCartButton = document.querySelector("#openCart");
const closeCartButton = document.querySelector("#closeCart");
const cartDrawer = document.querySelector("#cartDrawer");
const cartOverlay = document.querySelector("#cartOverlay");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const clearCartButton = document.querySelector("#clearCart");
const checkoutButton = document.querySelector("#checkoutButton");
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

let selectedCategory = "Todos";
let searchText = "";

function createTestId(text) {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getCategories(products) {
  const categories = products.map(function (product) {
    return product.category;
  });

  return ["Todos", ...new Set(categories)];
}

function renderFilters() {
  const categories = getCategories(NexoStore.getProducts());

  categoryFilters.innerHTML = categories
    .map(function (category) {
      const activeClass = category === selectedCategory ? "is-active" : "";
      return `<button class="filter-button ${activeClass}" type="button" data-category="${category}" data-testid="filter-${createTestId(category)}">${category}</button>`;
    })
    .join("");
}

function filterProducts() {
  const products = NexoStore.getProducts();

  return products.filter(function (product) {
    const matchesCategory = selectedCategory === "Todos" || product.category === selectedCategory;
    const textToSearch = `${product.name} ${product.brand} ${product.category}`.toLowerCase();
    const matchesSearch = textToSearch.includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const products = filterProducts();

  if (products.length === 0) {
    productsGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  productsGrid.innerHTML = products
    .map(function (product) {
      return `
        <article class="product-card" data-testid="product-card" data-product-id="${product.id}" data-product-category="${product.category}">
          <a class="product-card__image" href="producto.html?id=${product.id}" aria-label="Ver ${product.name}" data-testid="product-detail-image-link">
            <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='assets/img/products/product-fallback.svg'" data-testid="product-image" />
          </a>
          <div class="product-card__body">
            <div class="product-card__meta">
              <span class="product-tag" data-testid="product-category">${product.category}</span>
              <span class="product-tag" data-testid="product-badge">${product.badge}</span>
            </div>
            <h3 data-testid="product-name">${product.name}</h3>
            <p data-testid="product-description">${product.description}</p>
            <div class="product-card__footer">
              <span class="price" data-testid="product-price">${NexoStore.formatPrice(product.price)}</span>
              <div class="product-actions">
                <a class="button button--secondary" href="producto.html?id=${product.id}" data-testid="product-detail-link">Detalle</a>
                <button class="button button--primary" type="button" data-add-cart="${product.id}" data-testid="add-to-cart-button">Agregar</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateCartCount() {
  const quantity = NexoStore.getCart().reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  cartCount.textContent = quantity;
}

function renderCart() {
  const products = NexoStore.getCartProducts();
  updateCartCount();

  if (products.length === 0) {
    cartItems.innerHTML = `<p class="empty-state" data-testid="cart-empty-state">Tu carrito está vacío.</p>`;
    cartTotal.textContent = NexoStore.formatPrice(0);
    return;
  }

  const total = products.reduce(function (acc, product) {
    return acc + product.subtotal;
  }, 0);

  cartItems.innerHTML = products
    .map(function (product) {
      return `
        <article class="cart-item" data-testid="cart-item" data-product-id="${product.id}">
          <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/img/products/product-fallback.svg'" data-testid="cart-item-image" />
          <div class="cart-item__info">
            <h3 data-testid="cart-item-name">${product.name}</h3>
            <span data-testid="cart-item-price">${NexoStore.formatPrice(product.price)}</span>
            <div class="cart-item__actions">
              <button class="qty-button" type="button" data-qty-minus="${product.id}" data-testid="cart-decrease-button">−</button>
              <strong data-testid="cart-item-quantity">${product.quantity}</strong>
              <button class="qty-button" type="button" data-qty-plus="${product.id}" data-testid="cart-increase-button">+</button>
              <button class="qty-button danger-button" type="button" data-remove="${product.id}" data-testid="cart-remove-button">×</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  cartTotal.textContent = NexoStore.formatPrice(total);
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function showCheckoutMessage() {
  const products = NexoStore.getCartProducts();

  if (products.length === 0) {
    alert("Agregá al menos un producto al carrito.");
    return;
  }

  alert("Compra simulada correctamente. Gracias por elegir NexoTech Store.");
  NexoStore.clearCart();
  renderCart();
  closeCart();
}

function addEvents() {
  categoryFilters.addEventListener("click", function (event) {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    selectedCategory = button.dataset.category;
    renderFilters();
    renderProducts();
  });

  searchInput.addEventListener("input", function (event) {
    searchText = event.target.value.trim();
    renderProducts();
  });

  productsGrid.addEventListener("click", function (event) {
    const button = event.target.closest("[data-add-cart]");
    if (!button) return;

    NexoStore.addToCart(button.dataset.addCart);
    renderCart();
    openCart();
  });

  cartItems.addEventListener("click", function (event) {
    const plusButton = event.target.closest("[data-qty-plus]");
    const minusButton = event.target.closest("[data-qty-minus]");
    const removeButton = event.target.closest("[data-remove]");

    if (plusButton) {
      const item = NexoStore.getCart().find(function (cartItem) {
        return Number(cartItem.id) === Number(plusButton.dataset.qtyPlus);
      });
      NexoStore.changeQuantity(plusButton.dataset.qtyPlus, item.quantity + 1);
    }

    if (minusButton) {
      const item = NexoStore.getCart().find(function (cartItem) {
        return Number(cartItem.id) === Number(minusButton.dataset.qtyMinus);
      });
      NexoStore.changeQuantity(minusButton.dataset.qtyMinus, item.quantity - 1);
    }

    if (removeButton) {
      NexoStore.removeFromCart(removeButton.dataset.remove);
    }

    renderCart();
  });

  openCartButton.addEventListener("click", openCart);
  closeCartButton.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);
  clearCartButton.addEventListener("click", function () {
    NexoStore.clearCart();
    renderCart();
  });
  checkoutButton.addEventListener("click", showCheckoutMessage);

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", isOpen.toString());
    });
  }
}

function init() {
  renderFilters();
  renderProducts();
  renderCart();
  addEvents();
}

init();
