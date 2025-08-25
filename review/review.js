const burgerIcon = document.getElementById('burger-icon');
const burgerNav = document.getElementById('burger-nav');

burgerIcon.addEventListener('click', () => {
  burgerNav.classList.toggle('active');
});
