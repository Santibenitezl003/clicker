let count = 0;

const countElement = document.getElementById("count");
const incrementButton = document.getElementById("increment-button");

function renderCount() {
  countElement.textContent = String(count);
}

incrementButton.addEventListener("click", () => {
  count += 1;
  renderCount();
});

renderCount();
