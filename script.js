// Sana Traders store settings. WhatsApp number must contain country code, without + or spaces.
const WHATSAPP_NUMBER = '923296963148';
const BUSINESS_EMAIL = 'malishahid524@gmail.com';

// Starter catalogue: replace these sample names/descriptions with your actual stock.
// Prices are intentionally not invented; confirm prices with customers on WhatsApp.
const PRODUCTS = [
  { id: 'earbuds-01', name: 'Wireless Earbuds', category: 'earbuds', price: 1500', images: image/file_000000007a9481f59150632eee17242c.png', description: 'Compact everyday wireless audio.', tag: 'WIRELESS', symbol: '◖)))' },
  { id: 'earbuds-02', name: 'Bluetooth Earbuds', category: 'earbuds', price: 1500', images: image/file_0000000074f882129530597562973c97.png', description: 'A convenient choice for music and calls.', tag: 'EVERYDAY', symbol: '♫' },
  { id: 'earbuds-03', name: 'Wireless Earbuds', category: 'earbuds', price: 1500', images: image/file_00000000a57881f5b36f669b02ab3edd.png', description: 'Over-ear listening for your daily routine.', tag: 'IMMERSIVE', symbol: '◉' },
  { id: 'earbuds-04', name: 'Classic Earbuds', category: 'earbuds', price: 1500', images: image/Premium Wireless Earbuds Advertisement.png', description: 'A simple audio essential for everyday use.', tag: 'COMFORT', symbol: '⌒' },
  { id: 'earbuds-05', name: 'Wireless Earbuds', category: 'earbuds', price: 1500', images: image/SANA Traders Wireless Earbuds Advertisement.png', description: 'Straightforward audio for compatible devices.', tag: 'CLASSIC', symbol: '♬' },
  { id: 'neckbands-01', name: 'Wireless Neckband', category: 'neckbands', price: 1600', images: image/file_00000000d05081f5853d47d542392c49.png', description: 'A compact option for calls and listening.', tag: 'DAILY USE', symbol: '〰' }
];

const cart = new Map();
const productGrid = document.getElementById('product-grid');
const cartDrawer = document.getElementById('cart-drawer');
const cartBackdrop = document.getElementById('cart-backdrop');

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function openWhatsApp(message) {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
}
function renderProducts(filter = 'all') {
  const visible = PRODUCTS.filter(product => filter === 'all' || product.category === filter);
  productGrid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-visual ${product.category}">
    <img
        src="${product.image}"
        alt="${product.name}"
        class="product-image"
    >
    <span class="visual-label">${product.tag}</span>
    <span class="visual-brand">SANA TRADERS</span>
</div>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>${product.description}</p><span class="price-request">Price on request</span></div>
        <button class="add-button" data-add="${product.id}">Add to bag <span>＋</span></button>
      </div>
    </article>`).join('');
  productGrid.querySelectorAll('[data-add]').forEach(button => button.addEventListener('click', () => addToCart(button.dataset.add)));
}
function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  openCart();
}
function changeQuantity(id, delta) {
  const next = (cart.get(id) || 0) + delta;
  if (next <= 0) cart.delete(id); else cart.set(id, next);
  renderCart();
}
function renderCart() {
  const count = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  document.getElementById('cart-count').textContent = count;
  const items = document.getElementById('cart-items');
  if (!cart.size) {
    items.innerHTML = '<p class="empty-cart">Your bag is empty. Add something you like from the collection.</p>';
  } else {
    items.innerHTML = [...cart.entries()].map(([id, quantity]) => {
      const product = PRODUCTS.find(item => item.id === id);
      return `<div class="cart-item"><div class="cart-item-icon">${product.symbol}</div><div class="cart-item-details"><h3>${product.name}</h3><p>Price confirmed on WhatsApp</p><div class="quantity-control"><button data-qty="${id}" data-delta="-1" aria-label="Decrease ${product.name} quantity">−</button><span>${quantity}</span><button data-qty="${id}" data-delta="1" aria-label="Increase ${product.name} quantity">＋</button></div></div><button class="remove-item" data-remove="${id}" aria-label="Remove ${product.name}">×</button></div>`;
    }).join('');
    items.querySelectorAll('[data-qty]').forEach(button => button.addEventListener('click', () => changeQuantity(button.dataset.qty, Number(button.dataset.delta))));
    items.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => { cart.delete(button.dataset.remove); renderCart(); }));
  }
  document.getElementById('checkout-button').disabled = !cart.size;
}
function openCart() {
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  cartBackdrop.hidden = false;
  document.body.classList.add('cart-open');
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartBackdrop.hidden = true;
  document.body.classList.remove('cart-open');
}

document.querySelectorAll('.filter-pill').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-pill').forEach(pill => pill.classList.toggle('active', pill === button));
  renderProducts(button.dataset.filter);
}));
document.getElementById('open-cart').addEventListener('click', openCart);
document.getElementById('close-cart').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);
document.getElementById('clear-cart').addEventListener('click', () => { cart.clear(); renderCart(); });
document.getElementById('checkout-button').addEventListener('click', () => {
  if (!cart.size) return;
  const lines = [...cart.entries()].map(([id, quantity]) => {
    const product = PRODUCTS.find(item => item.id === id);
    return `• ${product.name} — Quantity: ${quantity}`;
  });
  const message = `Assalam-o-Alaikum Sana Traders! I would like to place an order enquiry:\n\n${lines.join('\n')}\n\nPlease confirm prices, availability and delivery charges.\n\nThank you.`;
  openWhatsApp(message);
});
document.getElementById('contact-whatsapp').href = whatsappUrl('Assalam-o-Alaikum, I would like to know more about Sana Traders products.');
document.getElementById('year').textContent = new Date().getFullYear();
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
renderProducts();
renderCart();
