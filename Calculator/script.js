// ── State ────────────────────────────────────────────────
let current = '0';
let previous = '';
let operator = null;
let shouldResetScreen = false;
let expressionStr = '';

const resultEl = document.getElementById('result');
const expressionEl = document.getElementById('expression');

// ── Display update ───────────────────────────────────────
function updateDisplay(value, flash = false) {
    let display = value;
    if (display.length > 12) {
        display = parseFloat(parseFloat(display).toPrecision(10)).toString();
    }
    resultEl.textContent = display;
    if (flash) {
        resultEl.classList.remove('flash');
        void resultEl.offsetWidth; // force reflow
        resultEl.classList.add('flash');
    }
}

function updateExpression(str) {
    expressionEl.textContent = str;
}

// ── Input number ─────────────────────────────────────────
function inputNum(n) {
    if (shouldResetScreen) {
        current = n;
        shouldResetScreen = false;
    } else {
        if (current === '0' && n !== '.') {
            current = n;
        } else {
            if (current.length < 12) current += n;
        }
    }
    updateDisplay(current);
}

// ── Input decimal ────────────────────────────────────────
function inputDot() {
    if (shouldResetScreen) {
        current = '0.';
        shouldResetScreen = false;
    } else if (!current.includes('.')) {
        current += '.';
    }
    updateDisplay(current);
}

// ── Input operator ───────────────────────────────────────
function inputOp(op) {
    if (operator && !shouldResetScreen) {
        computeIntermediate();
    }
    previous = current;
    operator = op;
    shouldResetScreen = true;

    const opSymbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
    expressionStr = previous + ' ' + opSymbols[op];
    updateExpression(expressionStr);
}

// ── Intermediate calculation ─────────────────────────────
function computeIntermediate() {
    if (!operator || previous === '') return;
    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result;

    if (operator === '+') result = a + b;
    else if (operator === '-') result = a - b;
    else if (operator === '*') result = a * b;
    else if (operator === '/') {
        if (b === 0) {
            current = 'ERR:DIV0';
            updateDisplay(current);
            operator = null;
            return;
        }
        result = a / b;
    }

    current = parseFloat(result.toPrecision(12)).toString();
    previous = current;
    updateDisplay(current);
}

// ── Equals / Calculate ───────────────────────────────────
function calculate() {
    if (!operator || previous === '') return;
    const a = parseFloat(previous);
    const b = parseFloat(current);
    const opSymbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
    const fullExpr = previous + ' ' + opSymbols[operator] + ' ' + current + ' =';
    updateExpression(fullExpr);

    let result;
    if (operator === '+') result = a + b;
    else if (operator === '-') result = a - b;
    else if (operator === '*') result = a * b;
    else if (operator === '/') {
        if (b === 0) {
            current = 'ERR:DIV0';
            updateDisplay(current, true);
            operator = null;
            return;
        }
        result = a / b;
    }

    current = parseFloat(result.toPrecision(12)).toString();
    operator = null;
    previous = '';
    shouldResetScreen = true;
    updateDisplay(current, true);
}

// ── Clear all ────────────────────────────────────────────
function clearAll() {
    current = '0';
    previous = '';
    operator = null;
    shouldResetScreen = false;
    expressionStr = '';
    updateDisplay('0');
    updateExpression('');
}

// ── Toggle sign ──────────────────────────────────────────
function toggleSign() {
    current = (parseFloat(current) * -1).toString();
    updateDisplay(current);
}

// ── Percent ──────────────────────────────────────────────
function percent() {
    current = (parseFloat(current) / 100).toString();
    updateDisplay(current);
}

// ── Keyboard support ─────────────────────────────────────
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') inputNum(e.key);
    else if (e.key === '.') inputDot();
    else if (e.key === '+') inputOp('+');
    else if (e.key === '-') inputOp('-');
    else if (e.key === '*') inputOp('*');
    else if (e.key === '/') { e.preventDefault(); inputOp('/'); }
    else if (e.key === 'Enter' || e.key === '=') calculate();
    else if (e.key === 'Escape') clearAll();
    else if (e.key === 'Backspace') {
        if (current.length > 1) current = current.slice(0, -1);
        else current = '0';
        updateDisplay(current);
    }
    else if (e.key === '%') percent();
});

// ── Particle generator ───────────────────────────────────
const container = document.getElementById('particles');
for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.width = p.style.height = (Math.random() * 2 + 1) + 'px';
    p.style.animationDuration = (Math.random() * 8 + 6) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    container.appendChild(p);
}