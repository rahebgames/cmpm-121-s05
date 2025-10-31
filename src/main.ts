// CMPM 121 Smelly Code Activity

let counter = 0;

const headerID = "CMPM 121 Project";
const counterID = "counter";
const incrementButtonID = "increment";
const decrementButtonID = "decrement";
const resetButtonID = "reset";

function chooseBackgroundColor() {
  return counter % 2 ? "pink" : "lightblue";
}

function updatePage(counterElement: HTMLElement) {
  counterElement.textContent = `${counter}`;
  document.title = "Clicked " + counter;
  document.body.style.backgroundColor = chooseBackgroundColor();
}

function setup() {
  // Create the HTML for the counter
  document.body.innerHTML = `
    <h1>${headerID}</h1>
    <p>Counter: <span id="${counterID}">0</span></p>
    <button id="${incrementButtonID}">Click Me!</button>
    <button id="${decrementButtonID}">Decrement</button>
    <button id="${resetButtonID}">Reset</button>
  `;

  const incrementButton = document.getElementById(incrementButtonID);
  const decrementButton = document.getElementById(decrementButtonID);
  const resetButton = document.getElementById(resetButtonID);
  const counterElement = document.getElementById(counterID);

  // Check if any element is missing, then exit the function
  if (!incrementButton || !decrementButton || !resetButton || !counterElement) {
    return;
  }

  incrementButton.addEventListener("click", () => {
    counter++;
    updatePage(counterElement);
  });

  decrementButton.addEventListener("click", () => {
    counter--;
    updatePage(counterElement);
  });

  resetButton.addEventListener("click", () => {
    counter = 0;
    updatePage(counterElement);
  });
}

function start() {
  // Call setup to initialize the UI
  setup();
}
// Start the counter app
start();
