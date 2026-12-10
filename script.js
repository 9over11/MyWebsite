// 1. Begrüßung je nach Tageszeit
const stunde = new Date().getHours();
let gruss;

if (stunde < 12) {
  gruss = "Guten Morgen!";
} else if (stunde < 18) {
  gruss = "Guten Tag!"; 
} else {
  gruss = "Guten Abend!";
}
document.getElementById("begruessung").textContent = gruss + "Schön, Schön, Schön, dass du da bist.";

// 2. Klick-Zähler
let anzahl = 0;
const zaehler = document.getElementById("zaehler");

document.getElementById("klickButton").addEventListener("click", function () {
  anzahl = anzahl + 1;
  zaehler.textContent = anzahl;
});

// 3. Hell- und Dunkelmodus umschalten
const modusButton = document.getElementById("modusButton");

modusButton.addEventListener("click", function () {
  document.body.classList.toggle("dunkel");

  if (document.body.classList.contains("dunkel")) {
    modusButton.textContent = "Dunkelmodus aus";
  } else {
    modusButton.textContent = "Dunkelmodus an";
  }
});

// 4. Aktuelles Jahr im Footer
document.getElementById("jahr").textContent = new Date().getFullYear();


document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
        document.getElementById("result").textContent = "Login successful!";
    } else {
        document.getElementById("result").textContent = "Invalid credentials!";
    }
});
