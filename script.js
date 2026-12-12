const cards = document.querySelectorAll(".card");

const bgImage = document.getElementById("bgImage");
const country = document.getElementById("country");
const title = document.getElementById("title");
const description = document.getElementById("description");

const prev = document.getElementById("prev");
const next = document.getElementById("next");

const slider = document.querySelector(".right");

let current = 0;

// Show Selected Place
function showPlace(index) {

    cards.forEach(card => card.classList.remove("active"));

    const card = cards[index];

    card.classList.add("active");

    // Automatically scroll selected card into view
    card.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
    });

    bgImage.style.opacity = "0";

    setTimeout(() => {

        bgImage.src = card.dataset.image;

        country.textContent = card.dataset.country;
        title.textContent = card.dataset.title;
        description.textContent = card.dataset.description;

        bgImage.style.opacity = "1";

    }, 300);

}

// Card Click
cards.forEach((card, index) => {

    card.addEventListener("click", () => {

        current = index;
        showPlace(current);

    });

});

// Next Button
next.addEventListener("click", () => {

    current++;

    if (current >= cards.length) {
        current = 0;
    }

    showPlace(current);

});

// Previous Button
prev.addEventListener("click", () => {

    current--;

    if (current < 0) {
        current = cards.length - 1;
    }

    showPlace(current);

});

// Auto Slide
setInterval(() => {

    current++;

    if (current >= cards.length) {
        current = 0;
    }

    showPlace(current);

}, 5000);

// Keyboard Support
document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {
        next.click();
    }

    if (e.key === "ArrowLeft") {
        prev.click();
    }

});

// Mouse Wheel Scroll
slider.addEventListener("wheel", (e) => {

    e.preventDefault();

    slider.scrollLeft += e.deltaY;

}, { passive: false });

// First Load
showPlace(current);