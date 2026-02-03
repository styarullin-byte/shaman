var dost=0
var summ=100
var skid=summ*1.63-summ
var prom=0
var bonus=summ/10
var inputValue=0
var itog = summ-prom+dost
var a=0
var e=1
function vivod(){
skid=summ*1.63-summ
if (e==1) bonus=itog/10
if (a==1) prom=(summ+dost)/10
itog=summ-prom+dost
document.querySelector('.por').textContent = `Доставка: ${dost}₽`;
document.querySelector('.sumka').textContent = `Сумма ${summ*1.63}₽`;
document.querySelector('.skidka').textContent = `Скидка: ${skid}₽`;
document.querySelector('.promka').textContent = `Скидка по промокоду: ${prom}₽`;
document.querySelector('.balls').textContent = `Баллов будет начислено: ${bonus}Ⓢ`;
document.querySelector('.itogo').textContent = `Итого: ${itog}₽`;
}
vivod()
function updateNameDisplay(newName) {
    dost = newName;
    vivod()
}
document.getElementById("vdost2").onclick = function() {
  updateNameDisplay(350)
  vivod()
}
document.getElementById("vdost").onclick = function() {
    updateNameDisplay(0)
    vivod()
  }
  document.getElementById("shamankarta").onclick = function() {
    e=1
    vivod()
  }
  document.getElementById("btnsbp").onclick = function() {
    bonus=0
    e=0
    vivod()
  }
  document.getElementById("bnkarta").onclick = function() {
    bonus=0
    e=0
    vivod()
  }
  function saveValue() {
    let myVar = document.getElementById('myInput').value;
    console.log("В переменной сейчас:", myVar);
  }
  let storedValue = "";
    
  const form = document.getElementById('inputForm');
  const resultDisplay = document.getElementById('result');
  
  form.addEventListener('submit', function(event) {
      event.preventDefault();
      const inputElement = document.getElementById('textInput');
      storedValue = inputElement.value;
      console.log("Сохранено через форму:", storedValue);
      form.reset();
      document.getElementById("vivpromo").classList.add("primenen")
      if (storedValue=='SHAMAN') {
        document.getElementById("vivpromo").style.color = "green";
        document.getElementById('vivpromo').textContent = 'Промокод успешно применен!';
        a=1
        vivod()
        document.querySelector('.promka').textContent = `Скидка по промокоду: ${prom}₽`;
      }
      else {
        document.getElementById("vivpromo").style.color = "red";
        document.getElementById('vivpromo').textContent = 'Промокод не найден';
      }
  });
