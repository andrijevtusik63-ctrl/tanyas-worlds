document.addEventListener("DOMContentLoaded", () => {
const button = document.querySelector(".hero button");
const cards = document.querySelectorAll(".card");
console.log("Знайдено карток:", cards.length);

// Ховаємо картки під час завантаження
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(25px)";
});

// Показуємо картки після натискання
button.addEventListener("click", () => {
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transition = "all 0.7s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 400 + index * 400);
    });
});
});



  document.addEventListener("DOMContentLoaded", () => {
const photos = document.querySelectorAll(".photo-card");

console.log("Знайдено фотографій:", photos.length);

photos.forEach((photo, index) => {
    photo.style.opacity = "0";
    photo.style.transform = "translateY(20px)";
    photo.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    void photo.offsetWidth;

    setTimeout(() => {
        photo.style.opacity = "1";
        photo.style.transform = "translateY(0)";
    }, 500 + index * 700);
});
});

function openSection(sectionName) {
document.querySelectorAll(".page-section").forEach(section => {
section.style.display = "none";
});

const selectedSection = document.getElementById(sectionName);

if (selectedSection) {
    selectedSection.style.display = "block";
}
}
