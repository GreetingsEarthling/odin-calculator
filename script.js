const background = document.querySelector("#background");
const bgBtn = background.querySelector("#bg-btn");
const screen = document.querySelector("#calc-screen")
const buttons = document.querySelectorAll(".calc-button");

function getRandomRGBValue() {
    return Math.floor(Math.random() * 256);  
}
function changeBgColor() {
    const r = getRandomRGBValue();
    const g = getRandomRGBValue();
    const b = getRandomRGBValue();

    background.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

let first = '';
let op = null;
let reset = false;

buttons.forEach(btn => btn.addEventListener("click", handle));

function handle(e) {
    const v = e.target.dataset.value;

    if (!isNaN(v) || v === '.') return append(v);
    if (['+', '-', 'x', '/'].includes(v)) return setOp(v);
    if (v === '=') return calc();
    if (v === 'clr') return clear();
    if (v === 'del') return back();
}

function append(n) {
    if (reset) {screen.textContent = ''; reset = false; }
    if (n === '.' && screen.textContent.includes('.')) return;
    screen.textContent = screen.textContent === '0' ? n : screen.textContent + n;
}

function setOp(o) {
    if (op) calc();
    first = screen.textContent;
    op = o;
    reset = true;
}

function calc() {
    if (!op) return;
    const a = +first, b = +screen.textContent;
    const res = { '+': a + b, '-': a - b, 'x': a * b, '/': b ? a / b : 'no 🙂' }[op];
    screen.textContent = typeof res === 'number' ? Math.round(res * 1e10) / 1e10 : res;
    op = null; reset = true;
}

function back() {
  if (reset) return;
  screen.textContent = screen.textContent.slice(0, -1) || '0';
}

function clear() {
  screen.textContent = '0';
  first = op = '';
  reset = false;
}

bgBtn.addEventListener("click", changeBgColor);

