function getCart() {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
}
function getSum() {
    let total = 0;
	let cart = getCart()
	if (cart.length === 0) total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
	})
	return total;
}
var summ = getSum();

var dost = 0;
var skid = summ * 1.63 - summ
var prom = 0
var bonus = summ/10
var inputValue = 0
var itog = summ-prom+dost
var a = 0
var e = 1
var open = 1
var q = 0
if (localStorage.getItem('q') == 1){
	updateNameDisplay(350)
	vivod()
}

localStorage.setItem('sum',itog)
function processOrder() {
	const paymentMethod = document.querySelector('input[name="sposden"]:checked');
	if (!paymentMethod) {
		alert('Выберите способ оплаты!');
		return;
	}
	const filePaths = {
		'btnsbp': 'sbp.html',
		'shamankarta': 'shamankarta.html',
		'btnkarta': 'karta.html'
	};
	window.location.href = filePaths[paymentMethod.value];
	vivod()
}
function vivod(){
	skid = Math.round(summ * 1.63 - summ)
	a = localStorage.getItem('a')
	if (a == 1) prom = (summ + dost) / 10
	else prom = 0
	itog = summ - prom + dost
	if (e == 1) bonus = itog / 10
	document.querySelector('.por').textContent = `Доставка: ${dost}₽`;
	document.querySelector('.sumka').textContent = `Сумма ${Math.round(summ*1.63)}₽`;
	document.querySelector('.skidka').textContent = `Скидка: ${skid}₽`;
	document.querySelector('.promka').textContent = `Скидка по промокоду: ${prom}₽`;
	document.querySelector('.balls').textContent = `Баллов будет начислено: ${bonus}Ⓢ`;
	document.querySelector('.itogo').textContent = `Итого: ${itog}₽`;
	localStorage.setItem('sum',itog)
}
vivod()
function updateNameDisplay(newName) {
    dost = newName;
    vivod()
}

let savedValue = "";
const inputElement = document.getElementById('userInput');
const saveButton = document.getElementById('saveButton');
const displayElement = document.getElementById('savedValueDisplay');
function saveInput() {
	savedValue = inputElement.value;
	if (savedValue=='SHAMAN'){
		document.getElementById("savedValueDisplay").style.color = "green";
		displayElement.textContent = "Промокод успешно применен!";
		localStorage.setItem('a', 1)
	}
	else if(savedValue=='отмена' && localStorage.getItem('a')==1){
		localStorage.setItem('a', 0)
		document.getElementById("savedValueDisplay").style.color = "blue";
		displayElement.textContent = "Промокод отменен";
		vivod()
	}
	else{
		document.getElementById("savedValueDisplay").style.color = "red";
		displayElement.textContent = "Промокод не найден";
		vivod()
	}
	console.log("Значение сохранено:", savedValue);
	vivod()
	inputElement.value = "";
}
saveButton.addEventListener('click', saveInput);
inputElement.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        saveInput();
    }
});
if (a == 1) {
	document.getElementById("savedValueDisplay").style.color = "green";
	displayElement.textContent = "Промокод успешно применен!";
}

document.getElementById("vdost2").onclick = function() {
	updateNameDisplay(350)
	localStorage.setItem('q',1)
	vivod()
}
document.getElementById("vdost").onclick = function() {
	updateNameDisplay(0)
	localStorage.setItem('q',0)
	vivod()
}
document.getElementById("shamankarta").onclick = function() {
	e = 1
	open = 1
	vivod()
}
document.getElementById("btnsbp").onclick = function() {
	bonus = 0
	e = 0
	open = 0
	vivod()
}
document.getElementById("btnkarta").onclick = function() {
	bonus = 0
	e = 0
	open = 2
	vivod()
}
function saveValue() {
	let myVar = document.getElementById('myInput').value;
	console.log("В переменной сейчас:", myVar);
}
let storedValue = "";

const form = document.getElementById('inputForm');
const resultDisplay = document.getElementById('result');

