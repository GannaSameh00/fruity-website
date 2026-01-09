// Auto-play Swiper 
const swiper = new Swiper('.home', {
    loop: true,
    autoplay: {
    delay: 3000,      
    disableOnInteraction: false, 
  },
  navigation: { 
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});
// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>'; 
    }
    

  
    themeToggle?.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        const fruity = document.getElementById("ff");
        fruity.style.color = isDark ? 'white' : 'black';

        
        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        
        themeToggle.innerHTML = isDark
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';
    });
});


document.addEventListener('DOMContentLoaded', () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const shippingBtn = document.getElementById('shipping-btn');
    const cartModal = document.getElementById('cart-modal');
    const cartClose = document.querySelector('.cart-close');
    const cartItemsContainer = document.querySelector('.cart-items');
    const totalPriceEl = document.getElementById('total-price');
    const placeOrderBtn = document.getElementById('place-order');
    const cancelOrderBtn = document.getElementById('cancel-order');

    
    function calculateTotal() {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    }

    
    function updateCartUI() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart">shopping cart is empty</p>';
            totalPriceEl.textContent = '$0.00';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
          <img src="${item.image}" alt="${item.name}">
          <div class="item-info">
            <h4>${item.name}</h4>
            <div class="price">$${item.price.toFixed(2)}</div>
          </div>
          <div class="quantity-controls">
            <button class="quantity-btn minus" data-id="${item.id}">-</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn plus" data-id="${item.id}">+</button>
          </div>
      
        </div>
      `).join('');
            totalPriceEl.textContent = '$' + calculateTotal().toFixed(2);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    
    function openCart() {
        updateCartUI();
        cartModal.style.display = 'block';
    }

    
    shippingBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
    });

    cartClose?.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('fa-cart-shopping')) {
            const box = e.target.closest('.box');
            const img = box.querySelector('img');
            const name = img.alt || 'product';
            const priceText = box.querySelector('.price')?.textContent || '$0';
            const price = parseFloat(priceText.replace(/[^\d.]/g, '')) || 0;
            const image = img.src;
            const id = `${name}-${price}`;

            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, image, quantity: 1 });
            }

            localStorage.setItem('cart', JSON.stringify(cart));

            
            openCart();
        }
    });

    
    cartItemsContainer.addEventListener('click', (e) => {
        const id = e.target.dataset.id;
        if (!id) return;

        if (e.target.classList.contains('plus')) {
            const item = cart.find(item => item.id === id);
            if (item) item.quantity += 1;
        } else if (e.target.classList.contains('minus')) {
            const item = cart.find(item => item.id === id);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            } else {
                cart = cart.filter(item => item.id !== id);
            }
        } else if (e.target.classList.contains('remove-btn')) {
            cart = cart.filter(item => item.id !== id);
        }

        updateCartUI();
    });

    
    placeOrderBtn?.addEventListener('click', () => {
        if (cart.length === 0) return;
        alert('your order is confirmed 🎉');
        cart = [];
        updateCartUI();
        cartModal.style.display = 'none';
    });

    cancelOrderBtn?.addEventListener('click', () => {
        cart = [];
        updateCartUI();
        cartModal.style.display = 'none';
    });
});
