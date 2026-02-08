const productINFO = [
    { id: 1, name: "Русский сахар", price: "90₽", img: "pic/caxar.webp"},  /*Можно ставить сколько угодно товаров,но главное сохраняйте айди  на других страницах*/
    { id: 2, name: "IPhone17P", price: "5500₽", img: "pic/iphon.webp" }, 
    { id: 3, name: "Футболка", price: "899₽", img: "pic/sanic.webp" }
];
const zonatovarov = document.getElementById('zonatovarov');
const loading = document.getElementById('loading');

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.img}" alt="${product.name}" onclick="location.href='productcard.html';">
        <button type="button">
            <strong>${product.name}</strong><br>
            <span style="color: #e91e63; font-size: 18px;">${product.price}</span><br>
            <small>🔴за 3 часа, курьер 💳 ШаманКарта</small>
        </button>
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