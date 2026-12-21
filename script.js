
const phrases = [
    "Me encanta coincidir contigo. ❤️",

    "Contigo, hasta lo cotidiano tiene algo especial.",

    "Te elegiría para vivir muchas más aventuras.",

    "Eres mi casualidad favorita.",

    "Qué bonito es compartir este camino contigo.",

    "Me gusta tu forma de ver el mundo.",

    "Siempre hay algo nuevo que admirar de ti.",

    "Un poquito más de ti, un poquito más de nosotros.",

    "No necesito que todo sea perfecto, solo que sigamos juntos.",

    "Tu existencia es una de mis cosas favoritas.",

    "Me encanta aprender de ti y contigo.",

    "Eres mi persona favorita para coincidir.",

    "I would choose you, again and again.",

    "No sé qué nos espera, pero me gusta descubrirlo contigo.",

    "Quiero seguir conociendo cada versión de ti.",

    "Gracias por formar parte de mi vida.",

    "You are loved, more than you know.",

    "Ojalá nos sobren motivos para sonreír juntos.",

    "Mi lugar favorito también puede ser a tu lado.",

    "Te quiero en presente, y me emociona nuestro futuro."
];

const phraseElement = document.getElementById("phrase");
const phraseButton = document.getElementById("phraseButton");

let previousIndex = -1;

phraseButton.addEventListener("click", () => {

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * phrases.length);
    } while (randomIndex === previousIndex);

    previousIndex = randomIndex;

    phraseElement.style.opacity = "0";

    setTimeout(() => {
        phraseElement.textContent = phrases[randomIndex];
        phraseElement.style.opacity = "1";
    }, 300);

});

// Mostrar fotografías cuando hayan cargado
document.querySelectorAll(".photo-card img").forEach(img => {

    const showImage = () => {
        img.classList.add("loaded");
        img.nextElementSibling.style.display = "none";
    };

    img.addEventListener("load", showImage);

    if (img.complete && img.naturalWidth > 0) {
        showImage();
    }

});
