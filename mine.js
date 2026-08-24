var display = document.getElementById('display');

function appendToDisplay(input) {
    if (display.value === "Error" || (display.value === "0" && input !== ".")) {
        display.value = "";
    }
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function toggleSign() {

    if (display.value && display.value !== "Error") {
        display.value = -parseFloat(display.value);
    }
}

function calculate() {
    if (!display.value) return;

    try {

        var equation = display.value.replace(/%/g, '/100');
        var result = eval(equation);
        display.value = result.toFixed(2).replace(/\.00$/, ''); 
        
    } catch (error) {
        display.value = "Error";
    }
}