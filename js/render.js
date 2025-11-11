import { saveProducts } from "./storage.js";

export function renderProducts({
  list,
  currentPage,
  productsPerPage,
  productsContainer,
  paginationContainer,
  updatePage,
}) {
  const categoryFilter = document.getElementById("categoryFilter");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");

  const category = categoryFilter.value;
  const search = searchInput.value.toLowerCase();

  let filtered = list.filter(
    (p) =>
      (!category || p.category === category) &&
      p.title.toLowerCase().includes(search)
  );

  // Сортування
  switch (sortSelect.value) {
    case "priceAsc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "priceDesc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "discountDesc":
      filtered.sort(
        (a, b) => (b.discountPercentage || b.discount || 0) - (a.discountPercentage || a.discount || 0)
      );
      break;
    case "titleAsc":
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }

  // Посторінковий вивід
  let totalPages = parseInt(filtered.length / productsPerPage);
  if (filtered.length % productsPerPage !== 0) totalPages += 1;

  if (currentPage > totalPages || currentPage < 1) {
    currentPage = 1;
    updatePage(currentPage);
  }

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const pageProducts = filtered.slice(startIndex, endIndex);

  // Рендер
  productsContainer.innerHTML = "";
  if (pageProducts.length === 0) {
    productsContainer.innerHTML = "<p>No products found.</p>";
    paginationContainer.innerHTML = "";
    return;
  }

  pageProducts.forEach((p) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${p.picture || p.thumbnail}" alt="${p.title}">
      <div class="discount">${p.discountPercentage || p.discount || 0}%</div>
      <div class="category">${p.category}</div>
      <div class="product-info">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <p class="price">$${p.price.toFixed(2)}</p>
      </div>
      <div class="actions">
        <i class="fa-solid fa-pen-to-square edit" data-id="${p.id}" title="Edit"></i>
        <i class="fa-solid fa-trash delete" data-id="${p.id}" title="Delete"></i>
      </div>
    `;
    productsContainer.appendChild(card);
  });

  renderPagination(filtered, productsPerPage, currentPage, paginationContainer, updatePage);
}

// Пагінація 
function renderPagination(list, productsPerPage, currentPage, paginationContainer, updatePage) {
  let totalPages = parseInt(list.length / productsPerPage);
  if (list.length % productsPerPage !== 0) totalPages += 1;

  paginationContainer.innerHTML = "";

  const prev = document.createElement("button");
  prev.textContent = "«";
  prev.disabled = currentPage === 1;
  prev.onclick = () => updatePage(currentPage - 1);
  paginationContainer.appendChild(prev);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.classList.add("active");
    btn.onclick = () => updatePage(i);
    paginationContainer.appendChild(btn);
  }

  const next = document.createElement("button");
  next.textContent = "»";
  next.disabled = currentPage === totalPages;
  next.onclick = () => updatePage(currentPage + 1);
  paginationContainer.appendChild(next);
}
