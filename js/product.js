"usestrict";
/* Hamburgermeny */

const hamburgerMenu = document.querySelector("#hamburger-menu");
const menu = document.querySelector("#menu");
const closeMenu = document.querySelector("#close-menu");

hamburgerMenu.addEventListener("click", openMenu);
closeMenu.addEventListener("click", shutMenu);


function openMenu(){
menu.classList.remove("hidden");
closeMenu.classList.remove("hidden");
hamburgerMenu.classList.add("hidden");
}

function shutMenu(){
    menu.classList.add("hidden");
closeMenu.classList.add("hidden");
hamburgerMenu.classList.remove("hidden");
}

/* För produktvisningens bilder */
const showingImage = document.querySelector(".product-img-view");
const allImages = document.querySelector(".product-images");
const Image1 = document.querySelector("#big-sheeting");
const Image1Thumb = document.querySelector("#sheeting-thumb");

