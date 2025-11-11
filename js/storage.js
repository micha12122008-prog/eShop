import { products as defaultProducts } from './index.js';

export function loadProducts() {
  const saved = localStorage.getItem('products');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      console.warn('Corrupted localStorage, using default products');
    }
  }

  localStorage.setItem('products', JSON.stringify(defaultProducts));
  return defaultProducts;
}

export function saveProducts(products) {
  localStorage.setItem('products', JSON.stringify(products));
}

export function addProduct(product) {
  const products = loadProducts();
  products.push(product);
  saveProducts(products);
}

export function updateProduct(index, product) {
  const products = loadProducts();
  products[index] = product;
  saveProducts(products);
}
