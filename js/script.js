// =========================================================
// Ms. Ahoy — Studio Profile
// One script for all three pages.
// =========================================================

console.log("script.js is connected!");

// Task 2: select an element and prove we can grab it.
// (Only about.html has #bio-heading, so this logs null on the other pages. That's OK.)
const bioHeading = document.querySelector("#bio-heading");
console.log(bioHeading);


// ---------------------------------------------------------
// PRO TIP: this file runs on ALL three pages, but some elements
// only exist on ONE page. If we try to addEventListener to
// something that isn't there (null), the script crashes and
// everything below it stops working.
// So every feature checks "if (thing exists)" first.
// ---------------------------------------------------------


// ---------- Random fun-fact generator (Home page) ----------
const factBtn = document.querySelector("#fact-btn");
const funFact = document.querySelector("#fun-fact");

const facts = [
  "My first website had a spinning GIF and a guestbook. It was glorious.",
  "I've fixed a jammed printer with a paperclip and pure determination.",
  "My bike has more stickers on it than my laptop. Barely.",
  "Ctrl + Z is my most-used shortcut. I've tried it in real life. It doesn't work.",
  "I knit a hat so big it's now officially a dog blanket.",
  "I can type faster when there's a deadline. Coincidence? No.",
  "I've never lost a game of Mario Kart on purpose. Not once."
];

let lastFact = -1;

if (factBtn) {
  factBtn.addEventListener("click", function () {
    // Pick a random fact, but never the same one twice in a row
    let pick = Math.floor(Math.random() * facts.length);
    while (pick === lastFact) {
      pick = Math.floor(Math.random() * facts.length);
    }
    lastFact = pick;

    funFact.textContent = facts[pick];
    funFact.style.display = "block";
    factBtn.textContent = "Another one!";
  });
}


// ---------- Click-to-reveal pills (About page) ----------
// querySelectorAll grabs ALL the pills, forEach gives each one its own click.
const skillPills = document.querySelectorAll(".skill-pill");

skillPills.forEach(function (pill) {
  pill.addEventListener("click", function () {
    const detail = pill.querySelector(".skill-detail");

    // Toggle: open it if it's closed, close it if it's open
    if (detail.style.display === "none") {
      detail.style.display = "block";
      pill.classList.add("open");
    } else {
      detail.style.display = "none";
      pill.classList.remove("open");
    }
  });
});


// ---------- Typewriter tagline (Home page) ----------
const tagline = document.querySelector("#tagline");

if (tagline) {
  const fullText = tagline.textContent;   // the text already written in the HTML
  let i = 0;

  tagline.textContent = "";
  tagline.classList.add("typing");        // turns on the blinking cursor

  const typer = setInterval(function () {
    tagline.textContent = fullText.slice(0, i + 1);
    i++;
    if (i === fullText.length) {
      clearInterval(typer);               // stop when every letter is typed
    }
  }, 45);
}


// ---------- Dark mode that remembers your choice ----------
// The CSS does the colour switching. JavaScript just remembers
// the setting in localStorage so it stays on between pages and visits.
const darkToggle = document.querySelector("#dark-mode-toggle");

if (darkToggle) {
  if (localStorage.getItem("darkMode") === "on") {
    darkToggle.checked = true;
  }

  darkToggle.addEventListener("change", function () {
    if (darkToggle.checked) {
      localStorage.setItem("darkMode", "on");
    } else {
      localStorage.setItem("darkMode", "off");
    }
  });
}


// ---------- Console easter egg ----------
// Only people who open DevTools will ever see this. 👀
console.log(
  "%c👋 Hey, you found the secret console!",
  "font-size: 18px; font-weight: bold; background: #111; color: #fff; padding: 6px 10px; border-radius: 6px;"
);
console.log("%cCurious people make great developers. Welcome to the studio.", "font-size: 13px; color: gray;");
