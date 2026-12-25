const btn = document.querySelector('#snowBtn');
let snowing = false;
let timer;

function createSnowflake() {
  const flake = document.createElement("span");

  flake.classList.add("snowflake");
  flake.textContent = "❄";

  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = Math.random() * 20 + 10 + "px";
  flake.style.opacity = Math.random() * 0.7 + 0.3;
  flake.style.animationDuration = Math.random() * 5 + 5 + "s";

  flake.style.setProperty("--drift", Math.random() * 200 - 100 + "px");

  document.body.appendChild(flake);

  flake.addEventListener("animationend", () => flake.remove());
}
btn.addEventListener("click", () => {
  snowing = !snowing;

  if (snowing) {
    timer = setInterval(createSnowflake, 100);
    btn.textContent = "Stop Snowing ❄️";
  } else {
    clearInterval(timer);
    btn.textContent = "Make It Snow ❄️";
  }
});
