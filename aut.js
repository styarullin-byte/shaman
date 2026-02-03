var dost=0
var summ=100
var skid=summ*1.63-summ
var prom=0
var bonus=summ/10
var inputValue=0
var itog = summ-prom+dost

function vivod(){
skid=summ*1.63-summ
itog=summ-prom+dost
bonus=itog/10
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
}
document.getElementById("vdost").onclick = function() {
    updateNameDisplay(0)
  }
  document.getElementById("shamankarta").onclick = function() {
    bonus=summ/10
    vivod()
  }
  document.getElementById("btnsbp").onclick = function() {
    bonus=0
    document.querySelector('.balls').textContent = `Баллов будет начислено: ${bonus}Ⓢ`;
  }
  document.getElementById("bnkarta").onclick = function() {
    bonus=0
    document.querySelector('.balls').textContent = `Баллов будет начислено: ${bonus}Ⓢ`;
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
        prom=(summ+dost)/10
        vivod()
        document.querySelector('.promka').textContent = `Скидка по промокоду: ${prom}₽`;
      }
      else {
        document.getElementById("vivpromo").style.color = "red";
        document.getElementById('vivpromo').textContent = 'Промокод не найден';
      }
  });
