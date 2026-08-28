let expression = "";
let angleMode = "DEG";
let history = [];

// ELEMENTOS
const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const historyPanel = document.getElementById("historyPanel");
const historyList = document.getElementById("historyList");

// ACTUALIZAR PANTALLA
function updateDisplay() {

    expressionDisplay.textContent = expression || "0";
}

// AGREGAR ELEMENTO
function addToExpression(value) {

    expression += value;
    updateDisplay();
}

// BORRAR TODO
function clearCalculator() {

    expression = "";
    resultDisplay.textContent = "";
    updateDisplay();
}

// CAMBIAR MODO DE ÁNGULO
function setAngleMode(mode, button) {

    angleMode = mode;

    document.querySelectorAll(".angle-modes button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    document.querySelector(".modo").textContent = mode;
}

// CONVERTIR A RADIANES
function toRadians(number) {

    if (angleMode === "DEG") {
        return number * Math.PI / 180;
    }

    if (angleMode === "GRAD") {
        return number * Math.PI / 200;
    }

    return number;
}

// FUNCIONES CIENTÍFICAS
function scientific(type) {

    let value = parseFloat(resultDisplay.textContent || expression);

    if (isNaN(value)) {
        return;
    }

    let result;

    switch (type) {

        case "sin":
            result = Math.sin(toRadians(value));
            break;

        case "cos":
            result = Math.cos(toRadians(value));
            break;

        case "tan":
            result = Math.tan(toRadians(value));
            break;

        case "log":
            result = Math.log10(value);
            break;

        case "ln":
            result = Math.log(value);
            break;

        case "square":
            result = Math.pow(value, 2);
            break;

        case "sqrt":
            result = Math.sqrt(value);
            break;

        case "power":
            expression = value + "^";
            updateDisplay();
            return;
    }

    expression = String(result);
    resultDisplay.textContent = formatNumber(result);
    updateDisplay();
}

// INVERSA
function inverse() {

    let value = parseFloat(resultDisplay.textContent || expression);

    if (isNaN(value)) return;

    let result = 1 / value;

    expression = String(result);
    resultDisplay.textContent = formatNumber(result);

    updateDisplay();
}

// COMBINACIÓN nCr
function combination() {

    let values = expression.split(",");

    if (values.length !== 2) {
        expression = "";
        resultDisplay.textContent = "Usá nCr entre dos números";
        return;
    }

    let n = Number(values[0]);
    let r = Number(values[1]);

    if (r > n || n < 0 || r < 0) {
        resultDisplay.textContent = "Error";
        return;
    }

    let result =
        factorial(n) /
        (factorial(r) * factorial(n - r));

    expression = String(result);
    resultDisplay.textContent = formatNumber(result);

    updateDisplay();
}

// FACTORIAL
function factorial(n) {

    if (n === 0 || n === 1) {
        return 1;
    }

    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

// CALCULAR
function calculate() {

    if (!expression) return;

    try {

        let originalExpression = expression;

        let calculation = expression
            .replaceAll("×", "*")
            .replaceAll("÷", "/")
            .replaceAll("−", "-")
            .replaceAll("π", "Math.PI")
            .replaceAll("E", "e")
            .replaceAll("^", "**")
            .replaceAll("%", "/100");

        // Si termina en operador
        if (/[+\-*/.]$/.test(calculation)) {
            calculation = calculation.slice(0, -1);
        }

        let result = Function(
            `"use strict"; return (${calculation})`
        )();

        if (!isFinite(result)) {
            throw new Error();
        }

        result = formatNumber(result);

        resultDisplay.textContent = "= " + result;

        addHistory(originalExpression, result);

    } catch (error) {

        resultDisplay.textContent = "Error";
    }
}

// FORMATEAR NÚMERO
function formatNumber(number) {

    if (Number.isInteger(number)) {
        return number.toString();
    }

    return Number(number.toFixed(10)).toString();
}

// HISTORIAL
function addHistory(exp, result) {

    history.unshift({
        expression: exp,
        result: result
    });

    if (history.length > 20) {
        history.pop();
    }

    renderHistory();
}

// MOSTRAR HISTORIAL
function mostrarHistorial() {

    historyPanel.classList.add("open");
    renderHistory();
}

// CERRAR HISTORIAL
function cerrarHistorial() {

    historyPanel.classList.remove("open");
}

// RENDERIZAR HISTORIAL
function renderHistory() {

    if (history.length === 0) {

        historyList.innerHTML =
            "<p>No hay operaciones todavía.</p>";

        return;
    }

    historyList.innerHTML = history.map(item => {

        return `
            <div class="history-item">
                <div class="history-expression">
                    ${item.expression}
                </div>

                <div class="history-result">
                    = ${item.result}
                </div>
            </div>
        `;

    }).join("");
}

// BORRAR HISTORIAL
function borrarHistorial() {

    history = [];
    renderHistory();
}

// MENU
function toggleMenu() {

    alert(
        "Menú de la calculadora\n\n" +
        "• Calculadora científica\n" +
        "• Gráficos\n" +
        "• Historial\n" +
        "• Ajustes"
    );
}

// BOTÓN CALCULADORA
function showCalculator() {

    cerrarHistorial();
}

// TECLADO DEL ORDENADOR
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (
        !isNaN(key) ||
        ["+", "-", "*", "/", ".", "(", ")"].includes(key)
    ) {

        let value = key;

        if (key === "*") value = "×";
        if (key === "/") value = "÷";
        if (key === "-") value = "−";

        addToExpression(value);
    }

    if (key === "Enter") {
        calculate();
    }

    if (key === "Escape") {
        clearCalculator();
    }

    if (key === "Backspace") {
        expression = expression.slice(0, -1);
        updateDisplay();
    }
});

// INICIAR
updateDisplay();