let count = 0;

const BUTTON_COLOR_PALETTE = ["#0f172a", "#0ea5e9", "#f97316", "#16a34a", "#dc2626"];
const DEFAULT_BUTTON_COLOR = BUTTON_COLOR_PALETTE[0];

const countElement = document.getElementById("count");
const incrementButton = document.getElementById("increment-button");

let currentButtonColor = DEFAULT_BUTTON_COLOR;

function renderCount() {
  countElement.textContent = String(count);
}

function pickRandomColorExcluding(currentColor) {
  const availableColors = BUTTON_COLOR_PALETTE.filter((color) => color !== currentColor);
  const randomIndex = Math.floor(Math.random() * availableColors.length);
  return availableColors[randomIndex];
}

incrementButton.addEventListener("click", () => {
  count += 1;
  currentButtonColor = pickRandomColorExcluding(currentButtonColor);
  incrementButton.style.setProperty("--button-color", currentButtonColor);
  renderCount();
});

renderCount();
