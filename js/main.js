/* Global JS: Navbar scroll behavior, theme listeners, and mobile hamburger menu  */

//--------Navbar-----------

const navbar = document.getElementById("navbar");
const barsIcon = document.querySelector(".bars-icon i");

window.addEventListener("scroll", () => {
  if (window.scrollY >= 50) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

barsIcon.addEventListener("click", () => {
    navbar.classList.toggle("menu-open"); 
    barsIcon.classList.toggle("fa-x"); 
    barsIcon.classList.toggle("fa-bars"); 
});
