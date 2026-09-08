/* =========================================================
   INITIALISATION AOS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 800,
            easing: "ease-out-cubic",
            once: true,
            offset: 80
        });
    }
});

/* =========================================================
   MENU MOBILE
========================================================= */

const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobile-menu");

if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");

        const isOpen = mobileMenu.classList.contains("active");

        burger.setAttribute(
            "aria-expanded",
            isOpen
        );
    });

    const mobileLinks = mobileMenu.querySelectorAll("a");

    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");

            burger.setAttribute(
                "aria-expanded",
                "false"
            );
        });
    });
}

/* =========================================================
   FERMER LE MENU SI ON CLIQUE AILLEURS
========================================================= */

document.addEventListener("click", (event) => {
    if (!burger || !mobileMenu) {
        return;
    }

    const clickedInsideMenu = mobileMenu.contains(event.target);
    const clickedBurger = burger.contains(event.target);

    if (
        mobileMenu.classList.contains("active") &&
        !clickedInsideMenu &&
        !clickedBurger
    ) {
        mobileMenu.classList.remove("active");

        burger.setAttribute(
            "aria-expanded",
            "false"
        );
    }
});

/* =========================================================
   BOUTON RETOUR EN HAUT
========================================================= */

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (!backToTop) {
        return;
    }

    if (window.scrollY > 500) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* =========================================================
   FORMULAIRE — VERSION PROVISOIRE
========================================================= */

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener(
        "submit",
        (event) => {
            event.preventDefault();

            const name = document.getElementById("name").value;

            alert(
                `Merci ${name} ! Votre message a bien été préparé. Le système d'envoi sera connecté dans la prochaine étape.`
            );

            contactForm.reset();
        }
    );
}

/* =========================================================
   ANNEE AUTOMATIQUE
========================================================= */

const currentYear = new Date().getFullYear();

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {
    footerYear.innerHTML = footerYear.innerHTML.replace(
        "2026",
        currentYear
    );
}
