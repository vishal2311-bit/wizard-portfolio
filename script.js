// Smooth scrolling for nav links
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 30,
        behavior: "smooth"
      });
    }
  });
});

// Wizard floating rune effect
const body = document.querySelector("body");

function createRune() {
  const rune = document.createElement("div");
  rune.classList.add("rune");
  rune.innerHTML = ["✦", "✧", "✹", "✸", "❂"][Math.floor(Math.random() * 5)];

  rune.style.left = Math.random() * window.innerWidth + "px";
  rune.style.animationDuration = 3 + Math.random() * 4 + "s";

  body.appendChild(rune);

  setTimeout(() => {
    rune.remove();
  }, 5000);
}

setInterval(createRune, 700);
function toggleTheme() {
  document.body.classList.toggle("light-mode");
}
const spells = [
  "Debugging Charm Activated ✨",
  "Summoned Python Familiar 🐍",
  "Refactor Rune Cast 🔮",
  "Memory Leak Banished 💨"
];

function generateSpell() {
  document.getElementById("spell-output").innerText =
    spells[Math.floor(Math.random() * spells.length)];
}
