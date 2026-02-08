const productINFO = [
    { id: 1, name: "Русский сахар", price: "90₽", img: "pic/caxar.webp"},
    { id: 2, name: "IPhone17P", price: "5500₽", img: "pic/iphon.webp" }, 
    { id: 3, name: "Футболка", price: "899₽", img: "pic/sanic.webp" }
];
const zonatovarov = document.getElementById('zonatovarov');
const loading = document.getElementById('loading');

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product) {
    let cart = getCart();
    
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += (product.quantity || 1);
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: product.quantity || 1,
			img: product.img
        });
    }
    
    saveCart(cart);
    
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
    
    showNotification(`"${product.name}" добавлен в корзину!`);
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.img}" alt="${product.name}">
		<span style="color: #e91e63; font-size: 28px; font-weight: bold;">${product.price}</span><br>
		<strong style="color: #fffff; font-weight: bold;">${product.name}</strong><br>
        <button type="button" onclick="addToCart({
				id: product.id,
				name: product.name,
				price: product.price,
				quantity: 1,
				img: product.img
				})"><text style="color: #ffff; font-size: 20px; font-weight: bold;">Добавить в корзину</text></button>
    `;
    return card;
}

function zagruzkatovarov() {

    for (let i = 0; i < 15; i++) {
        const randomIndex = Math.floor(Math.random() * productINFO.length);
        const product = productINFO[randomIndex];
        zonatovarov.appendChild(createProductCard(product));
    }
}


const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        setTimeout(zagruzkatovarov, 600); 
    }
}, { rootMargin: '100px' });

observer.observe(loading);


zagruzkatovarov();	