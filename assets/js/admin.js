const loginView = document.querySelector("#loginView");
const dashboardView = document.querySelector("#dashboardView");
const loginForm = document.querySelector("#loginForm");
const loginEmail = document.querySelector("#loginEmail");
const loginPassword = document.querySelector("#loginPassword");
const loginMessage = document.querySelector("#loginMessage");
const logoutButton = document.querySelector("#logoutButton");
const productForm = document.querySelector("#productForm");
const productId = document.querySelector("#productId");
const productName = document.querySelector("#productName");
const productBrand = document.querySelector("#productBrand");
const productCategory = document.querySelector("#productCategory");
const productPrice = document.querySelector("#productPrice");
const productImage = document.querySelector("#productImage");
const productDescription = document.querySelector("#productDescription");
const adminProductsTable = document.querySelector("#adminProductsTable");
const cancelEdit = document.querySelector("#cancelEdit");
const resetProductsButton = document.querySelector("#resetProducts");
const formTitle = document.querySelector("#formTitle");

function showDashboard() {
  loginView.hidden = true;
  dashboardView.hidden = false;
  logoutButton.hidden = false;
  renderAdminProducts();
}

function showLogin() {
  loginView.hidden = false;
  dashboardView.hidden = true;
  logoutButton.hidden = true;
}

function renderAdminProducts() {
  const products = NexoStore.getProducts();

  adminProductsTable.innerHTML = products
    .map(function (product) {
      return `
        <tr data-testid="admin-product-row" data-product-id="${product.id}">
          <td>
            <div class="table-product">
              <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/img/products/product-fallback.svg'" data-testid="admin-product-row-image" />
              <div>
                <strong data-testid="admin-product-row-name">${product.name}</strong><br />
                <span data-testid="admin-product-row-brand">${product.brand}</span>
              </div>
            </div>
          </td>
          <td data-testid="admin-product-row-category">${product.category}</td>
          <td data-testid="admin-product-row-price">${NexoStore.formatPrice(product.price)}</td>
          <td>
            <div class="table-actions">
              <button class="button button--secondary button--small" type="button" data-edit="${product.id}" data-testid="admin-edit-product-button">Editar</button>
              <button class="button button--ghost button--small danger-button" type="button" data-delete="${product.id}" data-testid="admin-delete-product-button">Eliminar</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function clearForm() {
  productForm.reset();
  productId.value = "";
  formTitle.textContent = "Agregar producto";
}

function fillForm(product) {
  productId.value = product.id;
  productName.value = product.name;
  productBrand.value = product.brand;
  productCategory.value = product.category;
  productPrice.value = product.price;
  productImage.value = product.image;
  productDescription.value = product.description;
  formTitle.textContent = "Editar producto";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getFormData() {
  return {
    name: productName.value.trim(),
    brand: productBrand.value.trim(),
    category: productCategory.value,
    price: Number(productPrice.value),
    image: productImage.value,
    description: productDescription.value.trim(),
    badge: "Nuevo"
  };
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();
  const isLogged = NexoStore.loginAdmin(email, password);

  if (!isLogged) {
    loginMessage.textContent = "Email o contraseña incorrectos.";
    return;
  }

  loginMessage.textContent = "";
  showDashboard();
});

logoutButton.addEventListener("click", function () {
  NexoStore.logoutAdmin();
  clearForm();
  showLogin();
});

productForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = getFormData();

  if (!data.name || !data.brand || !data.description || data.price <= 0) {
    alert("Completá todos los campos correctamente.");
    return;
  }

  if (productId.value) {
    NexoStore.updateProduct(productId.value, data);
  } else {
    NexoStore.createProduct(data);
  }

  clearForm();
  renderAdminProducts();
});

adminProductsTable.addEventListener("click", function (event) {
  const editButton = event.target.closest("[data-edit]");
  const deleteButton = event.target.closest("[data-delete]");

  if (editButton) {
    const product = NexoStore.getProductById(editButton.dataset.edit);
    fillForm(product);
  }

  if (deleteButton) {
    const confirmDelete = confirm("¿Querés eliminar este producto?");

    if (confirmDelete) {
      NexoStore.deleteProduct(deleteButton.dataset.delete);
      renderAdminProducts();
    }
  }
});

cancelEdit.addEventListener("click", clearForm);

resetProductsButton.addEventListener("click", function () {
  const confirmReset = confirm("Esto restaurará el catálogo original. ¿Continuar?");

  if (confirmReset) {
    NexoStore.resetProducts();
    clearForm();
    renderAdminProducts();
  }
});

if (NexoStore.isAdminLogged()) {
  showDashboard();
} else {
  showLogin();
}
