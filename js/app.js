import { loadProducts, saveProducts } from "./storage.js";
import { renderProducts } from "./render.js";

const productsContainer = document.getElementById("products");
const paginationContainer = document.getElementById("pagination");

const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

let products = loadProducts();
let currentPage = 1;
const productsPerPage = 8;

// Рендер
function updatePage(newPage) {
  currentPage = newPage;
  renderProducts({
    list: products,
    products,
    currentPage,
    productsPerPage,
    productsContainer,
    paginationContainer,
    updatePage,
  });
}

// Видалення і редагування
productsContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    const id = +e.target.dataset.id;
    const product = products.find((p) => p.id === id);
    const confirmed = confirm(`Do you really want to remove "${product.title}"?`);
    if (confirmed) {
      products = products.filter((p) => p.id !== id);
      saveProducts(products);
      updatePage(1);
    }
  }

  if (e.target.classList.contains("edit")) {
    const id = +e.target.dataset.id;
    const index = products.findIndex((p) => p.id === id);
    window.editProduct(index);
  }
});

// Фільтри
categoryFilter.addEventListener("change", () => updatePage(1));
searchInput.addEventListener("input", () => updatePage(1));
sortSelect.addEventListener("change", () => updatePage(1));

// Перезавантаження
window.refreshProducts = function () {
  products = loadProducts();
  updatePage(currentPage);
};


updatePage(currentPage);
