const name = "Juanita Brewoo";
const age = 18;
const programme = "Computer Engineering";

console.log(`My name is ${name}.`);
console.log(`I am ${age} years old.`);
console.log(`I study ${programme}.`);

const yearsUntil30 = 30 - age;

console.log(`I will turn 30 in ${yearsUntil30} years.`);

const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const storageKey = `capstone-${root.dataset.key}`;

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.warn(`Could not read "${key}" from local storage.`, error);
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn(`Could not save "${key}" to local storage.`, error);
  }
}

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  writeStorage(`${storageKey}-theme`, theme);
}

const savedTheme = readStorage(`${storageKey}-theme`);
setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : root.dataset.theme);
themeButton.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

const skills = [
  { name: "HTML", note: "The structure of my page" },
  { name: "CSS", note: "Colours, layout and dark mode" },
  { name: "JavaScript", note: "Making the page interactive" },
  { name: "Drawing", note: "Years of practice" },
  { name: "Coloring", note: "Making the art flow" },
  { name: "Writing stories", note: "Worlds from my imagination" }
];

let likes = {};
const savedLikes = readStorage(`${storageKey}-likes`);
if (savedLikes) {
  try {
    const parsedLikes = JSON.parse(savedLikes);
    if (parsedLikes && typeof parsedLikes === "object" && !Array.isArray(parsedLikes)) {
      likes = parsedLikes;
    } else {
      console.warn("Saved skill likes have an invalid format; starting with empty counts.");
    }
  } catch (error) {
    console.warn("Could not parse saved skill likes; starting with empty counts.", error);
  }
}

const skillList = document.getElementById("skill-list");
skills.forEach((skill) => {
  const item = document.createElement("li");
  const title = document.createElement("strong");
  title.textContent = skill.name;
  const note = document.createElement("span");
  note.textContent = skill.note;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ghost";
  button.setAttribute("aria-label", `Like ${skill.name}`);
  const count = document.createElement("span");
  count.textContent = Number.isSafeInteger(likes[skill.name]) && likes[skill.name] >= 0
    ? likes[skill.name]
    : 0;
  button.append("\u2665 ", count);
  button.addEventListener("click", () => {
    likes[skill.name] = Number(count.textContent) + 1;
    count.textContent = likes[skill.name];
    writeStorage(`${storageKey}-likes`, JSON.stringify(likes));
  });
  item.append(title, note, button);
  skillList.appendChild(item);
});

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const rules = {
  fullname: (value) => value.trim().length >= 2 || "Enter your full name (at least 2 characters).",
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || "Enter a valid email address.",
  msg: (value) => value.trim().length >= 10 || "Write at least 10 characters."
};

function validateField(field) {
  const result = rules[field.name](field.value);
  const valid = result === true;
  document.getElementById(`${field.id}-err`).textContent = valid ? "" : result;
  field.classList.toggle("bad", !valid);
  field.classList.toggle("ok", valid);
  field.setAttribute("aria-invalid", String(!valid));
  return valid;
}

const fields = [...form.querySelectorAll("#fullname, #email, #msg")];
fields.forEach((field) => field.addEventListener("input", () => validateField(field)));
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const valid = fields.map(validateField).every(Boolean);
  if (valid) {
    status.textContent = "Thanks! Your message passed validation (no server is connected yet).";
    form.reset();
    fields.forEach((field) => field.classList.remove("ok"));
  } else {
    status.textContent = "Fix the highlighted fields and send again.";
  }
});