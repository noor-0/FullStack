const input1 = document.getElementById("num1")
const input2 = document.getElementById("num2")
const output = document.getElementById("output")
function add(){
    let num2 = Number(input2.value);
    let num1 = Number(input1.value);
    let result = num1 + num2;
    output.innerText = "Result : " + result;
    console.log(num1);
}
function subtract(){
    let num2 = Number(input2.value);
    let num1 = Number(input1.value);
    let result = num1 - num2;
    output.innerText = "Result : " + result;
}

function multiply(){
    let num2 = Number(input2.value);
    let num1 = Number(input1.value);
    let result = num1 * num2
    output.innerText = "Result : " + result;
}
function divide(){
    let num2 = Number(input2.value);
    let num1 = Number(input1.value);
    let result = num1 / num2
    output.innerText = "Result : " + result;
}