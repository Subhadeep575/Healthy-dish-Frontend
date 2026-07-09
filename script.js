const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");

hamburger.addEventListener("click", (e) => {
  e.stopPropagation();
  navLinks.classList.toggle("active-menu");
  if (navLinks.classList.contains("active-menu")) {
    hamburger.innerHTML = "<h2>×</h2>";
  } else {
    hamburger.innerHTML = `<i class="fa-solid fa-bars"></i>`;
  }
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active-menu");
  });
});

window.addEventListener("click", () => {
  navLinks.classList.remove("active-menu");
  if (navLinks.classList.contains("active-menu")) {
    hamburger.innerHTML = "<h2>×</h2>";
  } else {
    hamburger.innerHTML = `<i class="fa-solid fa-bars"></i>`;
  }
});
