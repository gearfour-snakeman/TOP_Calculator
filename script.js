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
        display.textContent = display.textContent + digitDiv.textContent;
        currentNum = display.textContent;
        });
    });
    return +currentNum;
}

function chooseOperation(operationButtons) {
    operationButtons.forEach(operationButton => {
        operationButton.addEventListener('click', () => {
            switch (operationButton.textContent) {
                case "+":
                    operator = "+";
                    previousNum = currentNum;
                    display.textContent = "";
                    getDigits(digitDivs);
                    return operator, previousNum;
            }
        });
    });
}

let previousNum, currentNum, operator;

const buttonsDiv = document.querySelector(".buttonsDiv");
const display = document.querySelector(".display");
display.textContent = 43;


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
getDigits(digitDivs);
chooseOperation(operatorDivs);
resultDiv.addEventListener('click', () => {
    let result = operate(previousNum, currentNum, operator);
    console.log(result);
    console.log(previousNum, currentNum, operator);
});

clearDiv.addEventListener('click', () => {
    previousNum = 0;
    currentNum = 0;
    display.textContent = "";
    operator = "";
})