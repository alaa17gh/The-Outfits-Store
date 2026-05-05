const STORAGE_KEY = 'outfits_cart';

function initAOS() {
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      mirror: false,
    });
  }
}

function bindMenuToggle() {
  const toggleButton = document.querySelector('.menu-toggle');
  const header = document.querySelector('header');
  if (!toggleButton || !header) return;

  toggleButton.addEventListener('click', () => {
    header.classList.toggle('nav-open');
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      header.classList.remove('nav-open');
    }
  });
}

function updateCartCount() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;

  const cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  badge.textContent = cart.length;
  badge.style.display = cart.length ? 'inline-flex' : 'none';
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

function addToCart(button) {
  const item = button.closest('.clothing-item');
  if (!item) return;

  const name = item.dataset.name;
  const price = Number(item.dataset.price);
  const image = item.dataset.image;

  const cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  cart.push({ name, price, image });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));

  updateCartCount();
  showToast(`Added ${name} to cart`);
}

function loadCartPage() {
  const cartContainer = document.getElementById('cart-items');
  if (!cartContainer) return;

  const totalElement = document.getElementById('total');
  let cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  cartContainer.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = '<p class="empty-cart">Your cart is empty. Keep browsing to add something special.</p>';
  } else {
    cart.forEach((item, index) => {
      const itemCard = document.createElement('div');
      itemCard.className = 'cart-item';
      itemCard.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="item-details">
          <h3>${item.name}</h3>
          <p class="price">${item.price.toLocaleString()} IQD</p>
        </div>
        <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
      `;
      cartContainer.appendChild(itemCard);
      total += item.price;
    });
  }

  if (totalElement) {
    totalElement.textContent = total.toLocaleString();
  }
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  cart.splice(index, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  updateCartCount();
  loadCartPage();
  showToast('Item removed from cart');
}

function confirmOrder() {
  const cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  if (cart.length === 0) {
    showToast('Your cart is empty. Add items before confirming.');
    return;
  }
  localStorage.removeItem(STORAGE_KEY);
  loadCartPage();
  updateCartCount();
  showToast('Order confirmed! Thank you for shopping.');
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = anchor.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const header = document.querySelector('header');
      if (header) header.classList.remove('nav-open');
    });
  });
}

function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initAOS();
  bindMenuToggle();
  updateCartCount();
  initSmoothScroll();
  initHeaderScroll();
  loadCartPage();
});
