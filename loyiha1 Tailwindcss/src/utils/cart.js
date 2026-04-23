export function initCart() {
  const count = parseInt(localStorage.getItem('cartCount') || '0');
  updateCartBadge(count);
  return count;
}

export function addToCart() {
  let count = parseInt(localStorage.getItem('cartCount') || '0');
  count++;
  localStorage.setItem('cartCount', count.toString());
  updateCartBadge(count);
  return count;
}

export function updateCartBadge(count) {
  const cartBadge = document.querySelector('.cart-badge');
  if (cartBadge) {
    cartBadge.innerText = count;
    cartBadge.style.display = count === 0 ? 'none' : 'flex';
  }
}
