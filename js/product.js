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
const image1 = document.querySelector("#big-sheeting");
const image2 = document.querySelector("#big-sheeting-back");
const inactive1 = document.querySelector("#nr1");
const inactive2 = document.querySelector("#nr2");
const overlay = document.querySelector(".overlay");

inactive1.addEventListener("click", showImage1);
inactive2.addEventListener("click", showImage2);

function showImage1(){
    image2.classList.add("hidden");
    image1.classList.remove("hidden");
    inactive1.classList.add("active");
    inactive2.classList.remove("active");
}

function showImage2(){
    image1.classList.add("hidden");
    image2.classList.remove("hidden");
    inactive2.classList.add("active");
    inactive1.classList.remove("active");
}
