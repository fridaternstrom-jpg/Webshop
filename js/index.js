"usestrict";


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

const flowerPower = document.querySelector("#flower-power");

function addProducts() {
    if (window.matchMedia("(min-width: 450px)").matches) {
        flowerPower.classList.remove("hidden");
    } else {
        flowerPower.classList.add("hidden");
    }
}

addProducts();



window.addEventListener("resize", addSymbols);
window.addEventListener("resize", addProducts);


