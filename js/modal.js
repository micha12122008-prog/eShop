import { loadProducts, saveProducts, addProduct, updateProduct } from "./storage.js";
import { validateProduct } from "./validation.js";

const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const overlay = document.getElementById("overlay");
const form = document.getElementById("productForm");

let products = loadProducts();
let editIndex = null;

// Відкриття
openModal.addEventListener("click", () => {
  form.reset();
  editIndex = null;
  overlay.style.display = "flex";
});

// Закриття
closeModal.addEventListener("click", () => (overlay.style.display = "none"));
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) overlay.style.display = "none";
});

// Збереження
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  if (!validateProduct(data)) return;

  data.id = editIndex !== null ? products[editIndex].id : Date.now();

  if (editIndex !== null) {
    updateProduct(editIndex, data);
  } else {
    addProduct(data);
  }

  products = loadProducts();
  overlay.style.display = "none";

  // Виклик оновлення
  if (window.refreshProducts) window.refreshProducts();
});

// Редагування
window.editProduct = function (index) {
  products = loadProducts();
  const product = products[index];
  for (let key in product) {
    if (form.elements[key]) {
      form.elements[key].value = product[key];
    }
  }
  editIndex = index;
  overlay.style.display = "flex";
};
