const burger = document.getElementById("burger");
const menu = document.querySelector(".header-up ul");

burger.addEventListener("click", () => {
  menu.classList.toggle("active");
});
