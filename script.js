function add(a, b) {
    return a+b;
}
function subtract(a, b) {
    return a-b;
}
function multiply(a, b) {
    return a*b;
}
function divide(a, b) {
    return a/b;
}
function operate(a, b, op) {
    switch (op) {
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            return divide(a, b);
    }
}

function getDigits(digitButtons) {
    digitButtons.forEach(digitDiv => {
    digitDiv.addEventListener('click', () => {
        if(shouldResetDisplay) {
            display.textContent = ""; 
            shouldResetDisplay = false;
        }
        display.textContent = display.textContent + digitDiv.textContent;
        data.currentNum = +display.textContent;
        });
    });
}

function chooseOperation(operationButtons) {

    const manageOperations = function() {
        if (data.previousNum == undefined) {
            data.previousNum = data.currentNum;
            data.currentNum=undefined;
            shouldResetDisplay=true;
        }
        else if (data.currentNum != undefined) {
            getResult();
        }
    }
    operationButtons.forEach(operationButton => {
        operationButton.addEventListener('click', () => {
            switch (operationButton.textContent) {
                case "+":
                    //operationButton.style.backgroundColor = "grey";
                    manageOperations();
                    data.operator = "+";
                    break;
                case "-":
                    manageOperations();
                    data.operator = "-";
                    break;
                case "*":
                    manageOperations();
                    data.operator = "*";
                    break;
                case "/":
                    manageOperations();
                    data.operator = "/";
                    break;
            }
        });
    });
}

const data = {previousNum: undefined, currentNum: undefined, operator: undefined};
let shouldResetDisplay = false;

const buttonsDiv = document.querySelector(".buttonsDiv");
const display = document.querySelector(".display");


for (let i = 1; i <= 16; i++) {
    const digit = document.createElement("button");
     if (i == 10) {
        digit.textContent = 0;
        digit.classList = `digit 0`;
        buttonsDiv.appendChild(digit);
    }
    else if (i == 11) {
        digit.textContent = "+";
        digit.classList = "operator add";
        buttonsDiv.appendChild(digit);
    }
    else if (i == 12) {
        digit.textContent = "-";
        digit.classList = "operator subtract";
        buttonsDiv.appendChild(digit);
    }
    else if (i == 13) {
        digit.textContent = "*";
        digit.classList = "operator multiply";
        buttonsDiv.appendChild(digit);
    }
    else if (i == 14) {
        digit.textContent = "/";
        digit.classList = "operator divide";
        buttonsDiv.appendChild(digit);
    }
    else if (i == 15) {
        digit.textContent = "=";
        digit.classList = "operator result";
        buttonsDiv.appendChild(digit);
    }
    else if (i == 16) {
        digit.textContent = "CE";
        digit.classList = "operator clear";
        buttonsDiv.appendChild(digit);
    }
    
   else { 
    digit.textContent = i;
    digit.classList = `digit ${i}`;
    buttonsDiv.appendChild(digit);
   }
}

const digitDivs = document.querySelectorAll(".digit");
const operatorDivs = document.querySelectorAll(".operator");
const resultDiv = document.querySelector(".result");
const clearDiv = document.querySelector(".clear");

function getResult() {
    let result = Math.round(operate(+data.previousNum, +data.currentNum, data.operator) * 100) / 100;
    console.log(operate(+data.previousNum, +data.currentNum, data.operator));
    console.log(data.previousNum, data.currentNum, data.operator);
    display.textContent = result;
    shouldResetDisplay = true;
    data.previousNum = result;
    data.currentNum = undefined;
       
}
function clear() {
        data.previousNum = undefined;
        data.currentNum = undefined;
        data.operator = undefined;
}

function startCalculator() {

    getDigits(digitDivs);
    chooseOperation(operatorDivs);

    resultDiv.addEventListener('click', () => {
        getResult();
        clear();
    });

    clearDiv.addEventListener('click', () => {
        clear();
        display.textContent="";
    });
}

startCalculator();

