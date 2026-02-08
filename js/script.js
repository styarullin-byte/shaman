function getCart() {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += (product.quantity || 1);
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            img: product.img || '',
            quantity: product.quantity || 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
    
    showNotification(`"${product.name}" добавлен в корзину!`);
}

function updateCartDisplay() {
    const cartElement = document.getElementById('cart');
    const totalElement = document.getElementById('total');
	const skidko = document.getElementById('skidka');
	const totalQaElement = document.getElementById('quantityOfAll');
    
    if (!cartElement || !totalElement) return;
    
    let cart = getCart();
    
    if (cart.length === 0) {
        cartElement.innerHTML = '<p style="color: #999; text-align: center;">Корзина пуста</p>';
        totalElement.textContent = 'Общая сумма: 0 ₽';
        return;
    }
    
    cartElement.innerHTML = '';
    let total = 0;
	let totalQuantity = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
		totalQuantity += item.quantity;
        
        const itemHTML = `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>Цена: ${item.price} ₽</p>
                <p>Количество: ${item.quantity}</p>
                <p>Сумма: ${itemTotal} ₽</p>
				<img src="${item.img}" alt="Product image" style="border-radius: 25px; border: 3px solid black;" width=150px; height=200px;>
				<div id="linnka"></div>
				<div id="btnss">
                <button onclick="removeFromCart(${item.id})"style="border-radius: 25px; border: 0px;">Удалить</button>
				<button onclick="decreaseQuantity(${item.id})"style="border-radius: 25px; border: 0px;">-</button>
				<button onclick="increaseQuantity(${item.id})"style="border-radius: 25px; border: 0px;">+</button>
				</div>
				<div id="linnka"></div>
            </div>
        `;
        
        cartElement.innerHTML += itemHTML;
    });
    
    totalElement.textContent = `
	Общая сумма: ${total} ₽
	`;
	totalQaElement.textContent = `
	Цена за ${totalQuantity} шт.  : ${Math.trunc(total * 1.63)} ₽
	`;
	skidko.textContent = `
	Скидка : ${total * 0.63} ₽
	`;
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
    
    showNotification('Товар удалён из корзины', 'warning');
}

function decreaseQuantity(productId) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex === -1) return; 
    const item = cart[itemIndex];
    
    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        cart.splice(itemIndex, 1);
   } 
    localStorage.setItem('cart', JSON.stringify(cart));
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
    
    return true; 
}

function increaseQuantity(productId) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex === -1) return; 
    const item = cart[itemIndex];
    item.quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
    
    return true; 
}

function clearCart() {
    if (confirm('Очистить всю корзину?')) {
        saveCart([]);
        
        if (typeof updateCartDisplay === 'function') {
            updateCartDisplay();
        }
        
        showNotification('Корзина очищена', 'warning');
    }
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 5px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

if (document.getElementById('cart')) {
    document.addEventListener('DOMContentLoaded', updateCartDisplay);
}
