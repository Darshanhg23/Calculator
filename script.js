const display = document.getElementById("display");

function addToDisplay(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    if (display.value.includes("/0")) {
      display.value = "Error: Divide by 0";
      return;
    }
    display.value = eval(display.value);
  } 
  catch {
    display.value = "Error";
  }
}
