const adviceEl = document.getElementById("advice");
const btn = document.getElementById("btn");

async function getAdvice() {
  const res = await fetch("https://api.adviceslip.com/advice");
  const data = await res.json();
  adviceEl.textContent = data.slip.advice;
}

btn.addEventListener("click", getAdvice);