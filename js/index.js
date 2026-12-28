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

/* Funktion och eventlyssnare för att lägga till symboler */
const symbol = document.querySelectorAll(".symbol");

function addSymbols() {
    if (window.matchMedia("(min-width: 450px)").matches) {
        symbol.forEach(element => {
            element.classList.remove("hidden");
    });
} else {
        symbol.forEach(element=> {
            element.classList.add("hidden");
    });
}
    }

addSymbols();

window.addEventListener("resize", addSymbols);

/* För slideshow */
const previewBox = document.querySelector(".preview-box");
const carousel = previewBox.querySelector(".article-carousel");
const rightButton = previewBox.querySelector(".to-the-right");
const leftButton = previewBox.querySelector(".to-the-left");
const articleWidth = previewBox.querySelector(".preview-product").clientWidth;

rightButton.addEventListener("click", nextArticle);
leftButton.addEventListener("click", previousArticle);

function nextArticle() {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    if(carousel.scrollLeft < maxScroll - 1){
    carousel.scrollBy({left: articleWidth, top: 0, behavior: "smooth"});
} else {
    carousel.scrollTo({left: 0, top: 0, behavior: "smooth"});
}
}

function previousArticle() {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    if(carousel.scrollLeft > 1){
    carousel.scrollBy({left: -articleWidth, top: 0, behavior: "smooth"});
    } else {
        carousel.scrollTo({left: maxScroll, top: 0, behavior: "smooth"});
    }
}

