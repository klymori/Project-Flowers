let buyBtns = document.querySelectorAll('.buy')
let cartCount = document.querySelector('.cart-count')
let count = 0

buyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        count++
        cartCount.textContent = count
        cartCount.style.display = "block"
    })
})


let favBtns = document.querySelectorAll('.img-fav')
let cardCount = document.querySelector('.card-count')
let cound = 0

favBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        cound++
        cardCount.textContent = cound
        cardCount.style.display = "block"
    })
})
let burger = document.getElementById("burger");
let mobileMenu = document.getElementById("mobileMenu");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});