// SIMPLE CLOCK CODE 

function displayclock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes: minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    

    document.getElementById(
     "clock"
    ).textContent= `${hours}:${minutes}:${seconds}`;
}

displayclock();
setInterval(displayclock, 1000);

// variable = Condition ? valu_true : valu_false
// SIMPLE CALCULATOR CODE
function simpleCalculator(){
let num1 =parseFloat(prompt("Enter first number"));
let num2 =parseFloat(prompt("Enter second number"));
let operator = prompt("Enter operation (*,-,+,/):");
let result;

if (isNaN(num1) || isNaN(num2)) {
    alert("you entered an invalid number");
}

switch (operator) {
    case "+":
     result = num1 + num2;
     break;
    case "*":
     result = num1 * num2;
     break;
    case "-":
     result = num1 - num2;
     break;
    case "/":
     result = num2 === 0 ? "cannot divide by 0" : num1 / num2;
     break;
    default:
     result = "you entered an invalid operation";
}
alert("Result: " + result);
}