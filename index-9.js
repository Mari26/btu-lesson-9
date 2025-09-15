//1

function getRandomRgbColor() {
  const r = Math.floor(Math.random() * 256); 
  const g = Math.floor(Math.random() * 256); 
  const b = Math.floor(Math.random() * 256); 
  return `rgb(${r}, ${g}, ${b})`;
}


const changebackground=document.getElementById("stylebtn");
const Changecolor=document.getElementById("btn");
Changecolor.addEventListener("click",()=>
changebackground.style.backgroundColor = getRandomRgbColor());


// 2

const removeElement=document.getElementById('btnX');
const removeElementTwo=document.getElementById('btnXX');
const removeElementThree=document.getElementById('btnXXX');

const change1=document.getElementById("apple");
const change2=document.getElementById("banana");
const change3=document.getElementById("strawbery");

removeElement.addEventListener("click",()=>{
    change1.remove();
})

removeElementTwo.addEventListener("click",()=>{
    change2.remove();
})
removeElementThree.addEventListener("click",()=>{
    change3.remove();
})

//3

const Increase = document.getElementById("increase");
const Counter = document.getElementById("counter");

Increase.addEventListener("click",()=>{
    Counter.innerHTML++;
    // if(Counter.innerHTML==10){
    //     document.getElementById("counter").innerHTML=0;
    // }

})
const Decrease = document.getElementById("decrease");

Decrease.addEventListener("click",()=>{
    Counter.innerHTML--;
})


//4

const Length = document.getElementById("length");
const Countlength= document.getElementById("countlength");

Length.addEventListener('input',() => {

const inputValue = Length.value;
const symbolCount = inputValue.length;
Countlength.textContent = symbolCount;

})

//6
const myForm = document.getElementById('myForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const errorMessage = document.getElementById('errorMessage');

myForm.addEventListener('submit', () => {
    // event.preventDefault();
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    if (nameValue === '' || emailValue === '') {
        errorMessage.textContent = 'გთხოვთ შეავსოთ ყველა ველი.';
        return; 
    }
    if (!emailValue.includes('@')) {
        errorMessage.textContent = 'გთხოვთ შეიყვანოთ სწორი ელ-ფოსტის მისამართი.';
        return; 
    }
    errorMessage.textContent = '';
    
    alert('ფორმა წარმატებით გაიგზავნა!');
});

//7
const myInput = document.getElementById('myInput');
const displayText = document.getElementById('displayText');

myInput.addEventListener('input', () => {
  displayText.textContent = myInput.value;
});
myInput.addEventListener('keydown', (event) => {

  if (event.key === 'Enter') {
    const upperCaseText = myInput.value.toUpperCase();
    displayText.textContent = upperCaseText;
  }

})
  
//8

const clockElement = document.getElementById('clock');
function updateClock() {
    const now = new Date(); 
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const timeString = `${hours}:${minutes}:${seconds}`;

    clockElement.textContent = timeString;
}

setInterval(updateClock, 1000);

updateClock();

