// »Ì«‰«  ⁄—»… «· ”Êﬁ
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartCount = document.querySelector('.cart-count');
let totalPriceElement = document.getElementById('total-price');
let cartItemsContainer = document.querySelector('.cart-items');
let cartSidebar = document.getElementById('cart');

//  ÕœÌÀ ⁄œ«œ «·”·…
function updateCartCount() {
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
}

//  ÕœÌÀ «·”⁄— «·≈Ã„«·Ì
function updateTotalPrice() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceElement.textContent = total.toFixed(2);
}

// ≈÷«›… „‰ Ã ··”·…
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        const name = this.getAttribute('data-name');
        const price = parseFloat(this.getAttribute('data-price'));
        
        // «· Õﬁﬁ ≈–« «·„‰ Ã „ÊÃÊœ „”»ﬁ«
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });
        }
        
        // Õ›Ÿ ›Ì localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        //  ÕœÌÀ «·Ê«ÃÂ…
        updateCartCount();
        updateTotalPrice();
        renderCartItems();
        
        // ≈ŸÂ«— ≈‘⁄«—
        showNotification(` „ ≈÷«›… "${name}" ≈·Ï «·”·…`);
        
        // › Õ «·”·…  ·ﬁ«∆Ì«
        cartSidebar.classList.add('active');
    });
});

// ⁄—÷ ⁄‰«’— «·”·…
function renderCartItems() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">”·… «· ”Êﬁ ›«—€…</p>';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="https://via.placeholder.com/60x60/4CAF50/FFFFFF?text=P${item.id}" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${item.price} ◊ ${item.quantity}</div>
            </div>
            <button class="remove-item" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    // ≈÷«›… √Õœ«À ·Õ–› «·⁄‰«’—
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = this.getAttribute('data-id');
            removeFromCart(itemId);
        });
    });
}

// ≈“«·… „‰ Ã „‰ «·”·…
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateTotalPrice();
    renderCartItems();
    showNotification(' „ ≈“«·… «·„‰ Ã „‰ «·”·…');
}

// ≈ŸÂ«— ≈‘⁄«—
function showNotification(message) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// «·ﬁ«∆„… «·„ ‰ﬁ·…
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// ≈€·«ﬁ «·ﬁ«∆„… ⁄‰œ «·‰ﬁ— ⁄·Ï —«»ÿ
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// › Õ/≈€·«ﬁ ⁄—»… «· ”Êﬁ
document.querySelector('.cart-icon a').addEventListener('click', (e) => {
    e.preventDefault();
    cartSidebar.classList.add('active');
});

document.querySelector('.close-cart').addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

// ≈ „«„ «·‘—«¡
document.querySelector('.checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('«·”·… ›«—€…! √÷› „‰ Ã«  √Ê·«');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`‘ﬂ—« ·‘—«∆ﬂ!\n\n≈Ã„«·Ì «·ÿ·»: $${total.toFixed(2)}\n\n”Ì „ «· Ê«’· „⁄ﬂ ﬁ—Ì»« · √ﬂÌœ «·ÿ·».`);
    
    //  ›—Ì€ «·”·…
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateTotalPrice();
    renderCartItems();
    cartSidebar.classList.remove('active');
});

// ‰„Ê–Ã «·« ’«·
document.getElementById('messageForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    
    alert(`‘ﬂ—« ${name}!\n\n „ «” ·«„ —”«· ﬂ »‰Ã«Õ.\n”Ì „ «·—œ ⁄·Ï ${email} ›Ì √ﬁ—» Êﬁ .`);
    
    this.reset();
    showNotification(' „ ≈—”«· —”«· ﬂ »‰Ã«Õ!');
});

// ≈€·«ﬁ «·”·… »«·‰ﬁ— Œ«—ÃÂ«
document.addEventListener('click', (e) => {
    if (!cartSidebar.contains(e.target) && 
        !e.target.closest('.cart-icon') && 
        cartSidebar.classList.contains('active')) {
        cartSidebar.classList.remove('active');
    }
});

// «· ÂÌ∆… «·√Ê·Ì…
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateTotalPrice();
    renderCartItems();
    
    // «· Õﬁﬁ „‰ √‰ «·—Ê«»ÿ ·«  ƒœÌ ·„”«— Œ«ÿ∆
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});