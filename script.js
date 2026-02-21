let displayValue = '';

function updateDisplay() {
    document.getElementById('display').value = displayValue;
}

function appendNumber(number) {
    if (number === '.' && displayValue.includes('.')) {
        return;
    }
    displayValue += number;
    updateDisplay();
}

function appendOperator(operator) {
    if (displayValue === '' && operator !== '-') {
        return;
    }
    const lastChar = displayValue.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        displayValue = displayValue.slice(0, -1) + operator;
    } else {
        displayValue += operator;
    }
    updateDisplay();
}

function clearDisplay() {
    displayValue = '';
    updateDisplay();
}

function deleteLast() {
    displayValue = displayValue.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        if (displayValue === '') {
            return;
        }
        // Replace × with * for evaluation
        const expression = displayValue.replace(/×/g, '*');
        const result = eval(expression);
        
        if (isFinite(result) && !isNaN(result)) {
            displayValue = result.toString();
        } else {
            displayValue = 'Error';
        }
        updateDisplay();
    } catch (error) {
        displayValue = 'Error';
        updateDisplay();
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});
