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

window.addEventListener("resize", addSymbols);



