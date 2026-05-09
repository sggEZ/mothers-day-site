const button = document.getElementById("surpriseBtn");
const message = document.getElementById("message");
const floatingContainer = document.getElementById("floating-container");

button.addEventListener("click", () => {

  message.classList.remove("hidden");

  createFloatingItems();

});

function createFloatingItems() {

  const emojis = ["💖", "🌸", "🌷", "💐", "💕", "🌹"];

  setInterval(() => {

    const item = document.createElement("div");

    item.classList.add("floating");

    item.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    item.style.left = Math.random() * 100 + "vw";

    item.style.animationDuration = (Math.random() * 3 + 3) + "s";

    floatingContainer.appendChild(item);

    setTimeout(() => {
      item.remove();
    }, 6000);

  }, 300);
}