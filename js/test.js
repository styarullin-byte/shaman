const productINFO = [
    { id: 1, name: "Сахар белый кусковой «Русский сахар»", price: "90₽", img: "src/caxar.webp" },
    { id: 2, name: "IPhone 17 Pro", price: "5500₽", img: "src/iphon.webp" },
    { id: 3, name: "Футболка с принтом «Соник»", price: "899₽", img: "src/sanic.webp" },
    { id: 4, name: "Кофе растворимый Jacobs Monarch", price: "450₽", img: "src/coffee.webp" },
    { id: 5, name: "Чай зеленый Ahmad Tea", price: "320₽", img: "src/tea.webp" },
    { id: 6, name: "Шоколад молочный Alpen Gold", price: "120₽", img: "src/chocolate.webp" },
    { id: 7, name: "Макароны Barilla", price: "180₽", img: "src/pasta.webp" },
    { id: 8, name: "Рис пропарленный Мистраль", price: "150₽", img: "src/rice.webp" },
    { id: 9, name: "Масло подсолнечное Щедрое лето", price: "220₽", img: "src/oil.webp" },
    { id: 10, name: "Молоко пастеризованное Простоквашино", price: "85₽", img: "src/milk.webp" },
    { id: 11, name: "Хлеб белый нарезной", price: "65₽", img: "src/bread.webp" },
    { id: 12, name: "Яйца куриные С1 (10 шт)", price: "130₽", img: "src/eggs.webp" },
    { id: 13, name: "Сыр российский", price: "450₽", img: "src/cheese.webp" },
    { id: 14, name: "Колбаса докторская", price: "550₽", img: "src/sausage.webp" },
    { id: 15, name: "Мыло жидкое Safeguard", price: "280₽", img: "src/soap.webp" },
    { id: 16, name: "Стиральный порошок Tide", price: "650₽", img: "src/powder.webp" },
    { id: 17, name: "Зубная паста Colgate", price: "210₽", img: "src/toothpaste.webp" },
    { id: 18, name: "Шампунь Head & Shoulders", price: "390₽", img: "src/shampoo.webp" },
    { id: 19, name: "Ноутбук ASUS VivoBook", price: "45990₽", img: "src/laptop.webp" },
    { id: 20, name: "Наушники беспроводные Sony", price: "7990₽", img: "src/headphones.webp" },
    { id: 21, name: "Клавиатура игровая Logitech", price: "3490₽", img: "src/keyboard.webp" },
    { id: 22, name: "Мышь игровая Razer", price: "2990₽", img: "src/mouse.webp" },
    { id: 23, name: "Монитор 24'' Samsung", price: "15990₽", img: "src/monitor.webp" },
    { id: 24, name: "Флешка USB 64GB Kingston", price: "890₽", img: "src/flash.webp" },
    { id: 25, name: "Рюкзак городской", price: "2490₽", img: "src/backpack.webp" },
    { id: 26, name: "Кроссовки спортивные Nike", price: "5990₽", img: "src/sneakers.webp" },
    { id: 27, name: "Джинсы мужские Levi's", price: "4590₽", img: "src/jeans.webp" },
    { id: 28, name: "Куртка зимняя", price: "7990₽", img: "src/jacket.webp" },
    { id: 29, name: "Часы наручные Casio", price: "3290₽", img: "src/watch.webp" },
    { id: 30, name: "Очки солнцезащитные", price: "1890₽", img: "src/glasses.webp" },
    { id: 31, name: "Кофеварка капельная", price: "3490₽", img: "src/coffeemaker.webp" },
    { id: 32, name: "Чайник электрический", price: "1990₽", img: "src/kettle.webp" },
    { id: 33, name: "Микроволновая печь LG", price: "8990₽", img: "src/microwave.webp" },
    { id: 34, name: "Блендер погружной", price: "2590₽", img: "src/blender.webp" },
    { id: 35, name: "Утюг с парогенератором", price: "4590₽", img: "src/iron.webp" },
    { id: 36, name: "Велосипед горный", price: "24990₽", img: "src/bike.webp" },
    { id: 37, name: "Скейтборд", price: "3990₽", img: "src/skateboard.webp" },
    { id: 38, name: "Набор инструментов", price: "2990₽", img: "src/tools.webp" },
    { id: 39, name: "Лампа настольная LED", price: "1290₽", img: "src/lamp.webp" },
    { id: 40, name: "Книга «Мастер и Маргарита»", price: "590₽", img: "src/book.webp" },
    { id: 41, name: "Настольная игра Монополия", price: "1990₽", img: "src/monopoly.webp" },
    { id: 42, name: "Мяч футбольный", price: "1490₽", img: "src/ball.webp" },
    { id: 43, name: "Гитара акустическая", price: "8990₽", img: "src/guitar.webp" },
    { id: 44, name: "Набор для рисования", price: "890₽", img: "src/art.webp" },
    { id: 45, name: "Цветы в горшке", price: "990₽", img: "src/plant.webp" },
    { id: 46, name: "Сумка женская кожаная", price: "5590₽", img: "src/bag.webp" },
    { id: 47, name: "Духи Chanel N°5", price: "12990₽", img: "src/perfume.webp" },
    { id: 48, name: "Крем для лица Nivea", price: "490₽", img: "src/cream.webp" },
    { id: 49, name: "Вино красное сухое", price: "1290₽", img: "src/wine.webp" },
    { id: 50, name: "Шампанское Советское", price: "990₽", img: "src/champagne.webp" }
];
const zonatovarov = document.getElementById('zonatovarov');
const loading = document.getElementById('loading');

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.img}" alt="${product.name}" style="width: 200px; height: 270px; object-fit: cover;">
		<span style="color: #e91e63; font-size: 28px; font-weight: bold;">${product.price}</span><br>
		<strong style="color: #fffff; font-weight: bold;">${product.name}</strong><br>
        <button type="button" 
                class="add-to-cart-btn"
                data-id="${product.id}"
                data-name="${product.name}"
                data-price="${parseInt(product.price)}"
                data-img="${product.img}">
            <text style="color: #ffff; font-size: 20px; font-weight: bold;">Добавить в корзину</text>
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
    
    addCartEventListeners();
}

function addCartEventListeners() {
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const product = {
                id: parseInt(this.dataset.id),
                name: this.dataset.name,
                price: parseInt(this.dataset.price),
                img: this.dataset.img, 
                quantity: 1
            };
            addToCart(product);
        });
    });
}

const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        setTimeout(() => {
            zagruzkatovarov();
            setTimeout(addCartEventListeners, 100);
        }, 600); 
    }
}, { rootMargin: '100px' });

observer.observe(loading);

zagruzkatovarov();
document.addEventListener('DOMContentLoaded', addCartEventListeners);
