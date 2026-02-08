const productINFO = [
    { id: 1, name: "Сахар белый кусковой «Русский сахар»", price: "90₽", img: "pic/caxar.webp" },
    { id: 2, name: "IPhone 17 Pro", price: "5500₽", img: "pic/iphon.webp" },
    { id: 3, name: "Футболка с принтом «Соник»", price: "899₽", img: "pic/sanic.webp" },
    { id: 4, name: "Кофе растворимый Jacobs Monarch", price: "450₽", img: "pic/coffee.webp" },
    { id: 5, name: "Чай зеленый Ahmad Tea", price: "320₽", img: "pic/tea.webp" },
    { id: 6, name: "Шоколад молочный Alpen Gold", price: "120₽", img: "pic/chocolate.webp" },
    { id: 7, name: "Макароны Barilla", price: "180₽", img: "pic/pasta.webp" },
    { id: 8, name: "Рис пропарленный Мистраль", price: "150₽", img: "pic/rice.webp" },
    { id: 9, name: "Масло подсолнечное Щедрое лето", price: "220₽", img: "pic/oil.webp" },
    { id: 10, name: "Молоко пастеризованное Простоквашино", price: "85₽", img: "pic/milk.webp" },
    { id: 11, name: "Хлеб белый нарезной", price: "65₽", img: "pic/bread.webp" },
    { id: 12, name: "Яйца куриные С1 (10 шт)", price: "130₽", img: "pic/eggs.webp" },
    { id: 13, name: "Сыр российский", price: "450₽", img: "pic/cheese.webp" },
    { id: 14, name: "Колбаса докторская", price: "550₽", img: "pic/sausage.webp" },
    { id: 15, name: "Мыло жидкое Safeguard", price: "280₽", img: "pic/soap.webp" },
    { id: 16, name: "Стиральный порошок Tide", price: "650₽", img: "pic/powder.webp" },
    { id: 17, name: "Зубная паста Colgate", price: "210₽", img: "pic/toothpaste.webp" },
    { id: 18, name: "Шампунь Head & Shoulders", price: "390₽", img: "pic/shampoo.webp" },
    { id: 19, name: "Ноутбук ASUS VivoBook", price: "45990₽", img: "pic/laptop.webp" },
    { id: 20, name: "Наушники беспроводные Sony", price: "7990₽", img: "pic/headphones.webp" },
    { id: 21, name: "Клавиатура игровая Logitech", price: "3490₽", img: "pic/keyboard.webp" },
    { id: 22, name: "Мышь игровая Razer", price: "2990₽", img: "pic/mouse.webp" },
    { id: 23, name: "Монитор 24'' Samsung", price: "15990₽", img: "pic/monitor.webp" },
    { id: 24, name: "Флешка USB 64GB Kingston", price: "890₽", img: "pic/flash.webp" },
    { id: 25, name: "Рюкзак городской", price: "2490₽", img: "pic/backpack.webp" },
    { id: 26, name: "Кроссовки спортивные Nike", price: "5990₽", img: "pic/sneakers.webp" },
    { id: 27, name: "Джинсы мужские Levi's", price: "4590₽", img: "pic/jeans.webp" },
    { id: 28, name: "Куртка зимняя", price: "7990₽", img: "pic/jacket.webp" },
    { id: 29, name: "Часы наручные Casio", price: "3290₽", img: "pic/watch.webp" },
    { id: 30, name: "Очки солнцезащитные", price: "1890₽", img: "pic/glasses.webp" },
    { id: 31, name: "Кофеварка капельная", price: "3490₽", img: "pic/coffeemaker.webp" },
    { id: 32, name: "Чайник электрический", price: "1990₽", img: "pic/kettle.webp" },
    { id: 33, name: "Микроволновая печь LG", price: "8990₽", img: "pic/microwave.webp" },
    { id: 34, name: "Блендер погружной", price: "2590₽", img: "pic/blender.webp" },
    { id: 35, name: "Утюг с парогенератором", price: "4590₽", img: "pic/iron.webp" },
    { id: 36, name: "Велосипед горный", price: "24990₽", img: "pic/bike.webp" },
    { id: 37, name: "Скейтборд", price: "3990₽", img: "pic/skateboard.webp" },
    { id: 38, name: "Набор инструментов", price: "2990₽", img: "pic/tools.webp" },
    { id: 39, name: "Лампа настольная LED", price: "1290₽", img: "pic/lamp.webp" },
    { id: 40, name: "Книга «Мастер и Маргарита»", price: "590₽", img: "pic/book.webp" },
    { id: 41, name: "Настольная игра Монополия", price: "1990₽", img: "pic/monopoly.webp" },
    { id: 42, name: "Мяч футбольный", price: "1490₽", img: "pic/ball.webp" },
    { id: 43, name: "Гитара акустическая", price: "8990₽", img: "pic/guitar.webp" },
    { id: 44, name: "Набор для рисования", price: "890₽", img: "pic/art.webp" },
    { id: 45, name: "Цветы в горшке", price: "990₽", img: "pic/plant.webp" },
    { id: 46, name: "Сумка женская кожаная", price: "5590₽", img: "pic/bag.webp" },
    { id: 47, name: "Духи Chanel N°5", price: "12990₽", img: "pic/perfume.webp" },
    { id: 48, name: "Крем для лица Nivea", price: "490₽", img: "pic/cream.webp" },
    { id: 49, name: "Вино красное сухое", price: "1290₽", img: "pic/wine.webp" },
    { id: 50, name: "Шампанское Советское", price: "990₽", img: "pic/champagne.webp" }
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