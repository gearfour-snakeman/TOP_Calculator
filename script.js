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
        data.currentNum = display.textContent;
        });
    });
    
    //return +data.currentNum;
}

function chooseOperation(operationButtons) {
    operationButtons.forEach(operationButton => {
        operationButton.addEventListener('click', () => {
            switch (operationButton.textContent) {
                case "+":
                    data.operator = "+";
                    //operationButton.style.backgroundColor = "grey";
                    if (data.previousNum == undefined) {
                        data.previousNum = data.currentNum;
                        data.currentNum=undefined;
                        shouldResetDisplay=true;
                    }
                    else {
                        getResult();
                    }
                    
                    //return data.operator, data.previousNum;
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
        
        let result = operate(+data.previousNum, +data.currentNum, data.operator);
        console.log(result);
        console.log(data.previousNum, data.currentNum, data.operator);
        display.textContent = result;
        shouldResetDisplay = true;
        data.previousNum = result;
        data.currentNum=undefined;
       
}

function startCalculator() {
    getDigits(digitDivs);

   chooseOperation(operatorDivs);

    resultDiv.addEventListener('click', () => {
        getResult()
    });
}

startCalculator();



/*clearDiv.addEventListener('click', () => {
    data.previousNum = 0;
    data.currentNum = 0;
    display.textContent = "";
    data.operator = "";
})*/

