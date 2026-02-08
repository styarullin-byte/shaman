function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const cartElement = document.getElementById('cart');
    const totalElement = document.getElementById('total');
    
    if (cart.length === 0) {
        cartElement.innerHTML = '<p>Корзина пуста</p>';
        totalElement.textContent = '0 ₽';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

		var paragraph = document.getElementsByClassName("cart-item");

		paragraph.textContent += `
            <h3>${item.name}</h3>
            <p>${item.price} ₽ × ${item.quantity} = ${itemTotal} ₽  </p>
        `;
    });
	
    cartElement.innerHTML = html;
    totalElement.textContent = `${total} ₽`;
}

document.addEventListener('DOMContentLoaded', displayCart);