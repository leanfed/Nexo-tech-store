// Funciones reutilizables para productos, carrito y sesión.

const PRODUCTS_KEY = "nexotech_products_v5";
const CART_KEY = "nexotech_cart_v5";
const AUTH_KEY = "nexotech_admin_logged";

function isValidProductsList(products) {
  return Array.isArray(products) && products.every(function (product) {
    return product.id && product.name && product.image && product.price;
  });
}

function loadDefaultProducts() {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(window.defaultProducts));
  return window.defaultProducts;
}

function getProducts() {
  const productsFromStorage = localStorage.getItem(PRODUCTS_KEY);

  if (!productsFromStorage) {
    return loadDefaultProducts();
  }

  try {
    const parsedProducts = JSON.parse(productsFromStorage);

    if (!isValidProductsList(parsedProducts)) {
      return loadDefaultProducts();
    }

    return parsedProducts;
  } catch (error) {
    return loadDefaultProducts();
  }
}

function saveProducts(products) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function resetProducts() {
  saveProducts(window.defaultProducts);
  localStorage.removeItem(CART_KEY);
}

function getProductById(id) {
  return getProducts().find(function (product) {
    return Number(product.id) === Number(id);
  });
}

function createProduct(productData) {
  const products = getProducts();
  const newProduct = {
    ...productData,
    id: Date.now(),
    badge: productData.badge || "Nuevo"
  };

  products.push(newProduct);
  saveProducts(products);
  return newProduct;
}

function updateProduct(id, updatedData) {
  const products = getProducts().map(function (product) {
    if (Number(product.id) === Number(id)) {
      return { ...product, ...updatedData, id: Number(id) };
    }

    return product;
  });

  saveProducts(products);
}

function deleteProduct(id) {
  const products = getProducts().filter(function (product) {
    return Number(product.id) !== Number(id);
  });

  saveProducts(products);
}

function formatPrice(price) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
  }).format(price);
}

function getCart() {
  const cartFromStorage = localStorage.getItem(CART_KEY);
  return cartFromStorage ? JSON.parse(cartFromStorage) : [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  const productInCart = cart.find(function (item) {
    return Number(item.id) === Number(productId);
  });

  if (productInCart) {
    productInCart.quantity += 1;
  } else {
    cart.push({ id: Number(productId), quantity: 1 });
  }

  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart().filter(function (item) {
    return Number(item.id) !== Number(productId);
  });

  saveCart(cart);
}

function changeQuantity(productId, quantity) {
  if (quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  const cart = getCart().map(function (item) {
    if (Number(item.id) === Number(productId)) {
      return { ...item, quantity: quantity };
    }

    return item;
  });

  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
}

function getCartProducts() {
  const cart = getCart();
  const products = getProducts();

  return cart
    .map(function (item) {
      const product = products.find(function (currentProduct) {
        return Number(currentProduct.id) === Number(item.id);
      });

      if (!product) return null;

      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity
      };
    })
    .filter(Boolean);
}

function loginAdmin(email, password) {
  const validEmail = "admin@nexotech.com";
  const validPassword = "admin123";

  if (email === validEmail && password === validPassword) {
    localStorage.setItem(AUTH_KEY, "true");
    return true;
  }

  return false;
}

function logoutAdmin() {
  localStorage.removeItem(AUTH_KEY);
}

function isAdminLogged() {
  return localStorage.getItem(AUTH_KEY) === "true";
}

window.NexoStore = {
  getProducts,
  saveProducts,
  resetProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  formatPrice,
  getCart,
  addToCart,
  removeFromCart,
  changeQuantity,
  clearCart,
  getCartProducts,
  loginAdmin,
  logoutAdmin,
  isAdminLogged
};
