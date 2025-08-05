// Countdown Timer
const countdown = () => {
  const launchDate = new Date("2025-12-31T00:00:00").getTime();
  const now = new Date().getTime();
  const gap = launchDate - now;

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(gap / day);
  const hours = Math.floor((gap % day) / hour);
  const minutes = Math.floor((gap % hour) / minute);
  const seconds = Math.floor((gap % minute) / second);

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
};

setInterval(countdown, 1000);

// Theme Toggle
const toggle = document.getElementById("themeToggle");
const body = document.body;

function setTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark");
    toggle.textContent = "☀️";
  } else {
    body.classList.remove("dark");
    toggle.textContent = "🌙";
  }
  localStorage.setItem("theme", theme);
}

toggle.addEventListener("click", () => {
  const currentTheme = body.classList.contains("dark") ? "light" : "dark";
  setTheme(currentTheme);
});

const savedTheme = localStorage.getItem("theme") || "light";
setTheme(savedTheme);

// Form Handling
const form = document.getElementById("subscribeForm");
const emailInput = document.getElementById("email");
const messageBox = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = emailInput.value.trim();

  if (!validateEmail(email)) {
    messageBox.style.color = "red";
    messageBox.textContent = "Please enter a valid email address.";
    return;
  }

  submitBtn.classList.add("loading");
  messageBox.style.color = "green";
  messageBox.textContent = "Submitting...";

  setTimeout(() => {
    messageBox.textContent = `Thank you! We'll notify you at ${email}`;
    submitBtn.classList.remove("loading");
    form.reset();
  }, 1500);
});

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
