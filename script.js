const counterEl = document.getElementById("counter");

const increaseBtn = document.querySelector(".increase");
const decreaseBtn = document.querySelector(".decrease");
const resetBtn = document.querySelector(".reset");

let count = 0;

increaseBtn.addEventListener("click", () => {
  count++;
  updateCounter();
});

decreaseBtn.addEventListener("click", () => {
  count--;
  updateCounter();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateCounter();
});

function updateCounter() {
  counterEl.textContent = count;

  if (count > 0) {
    counterEl.style.color = "#1dd1a1";
  } else if (count < 0) {
    counterEl.style.color = "#ff6b6b";
  } else {
    counterEl.style.color = "#667eea";
  }
}
