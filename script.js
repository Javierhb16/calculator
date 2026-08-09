let n1 = '';
let n2 = '';
let operator = '';
const result = document.querySelector(".result");

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => (a / b).toFixed(5);

const operate = (op, n1, n2) => {
    if (op === '+') return add(n1, n2);
    if (op === '-') return subtract(n1, n2);
    if (op === 'x') return multiply(n1, n2);
    if (op === '/') return divide(n1, n2);
};

const equal = document.querySelector(".equal");
equal.addEventListener("click", () => {
    if (n1 !== '' && operator !== '') {
        n2 = result.textContent;
        console.log("Operating: ", `${n1} ${operator} ${n2}`);
        result.textContent = operate(operator, Number(n1), Number(n2));
        n1 = result.textContent;
        n2 = '';
        operator = '';    
    }
});

const numbers = document.querySelectorAll(".number");
numbers.forEach(num => {
    num.addEventListener("click", () => {
        typeNumber(num.textContent);
    });
});

const clear = document.querySelector(".clear");
clear.addEventListener("click", () => {
    n1 = '';
    n2 = '';
    operator = '';
    result.textContent = '0';
});

const backspace = document.querySelector(".backspace");
backspace.addEventListener("click", () => {
    result.textContent = result.textContent.slice(0, result.textContent.length - 1);
    if (result.textContent === '') {
        result.textContent = '0';
    }
});

let secondNumber = false;

const typeNumber = (num) => {
    if (result.textContent === '0' || (operator !== '' && !secondNumber)) {
        result.textContent = '';
        secondNumber = true;
    }
    if (num === '.') {
        typeDecimal();
    } else {
        result.textContent += num;
    }
}

const typeDecimal = () => {
    if (!result.textContent.includes('.')) {
        result.textContent += '.';
    }
}


const operations = document.querySelectorAll(".operation");
operations.forEach(op => {
    op.addEventListener("click", () => {
        if (operator !== '' && n1 !== '') {
            if (secondNumber) {
                n2 = result.textContent;
                console.log("Operating: ", `${n1} ${operator} ${n2}`);
                result.textContent = operate(operator, Number(n1), Number(n2));
                operator = '';
            }
        }
        if (operator.textContent !== '=') {
            operator = op.textContent;
        }
        n1 = result.textContent;
        n2 = '';
        secondNumber = false;
    });
});