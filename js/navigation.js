/* =========================================
   BOULANGERIE SAINT-MICHEL
   Navigation
   OL Creative Studio
   ========================================= */

"use strict";

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

const mobileBreakpoint = window.matchMedia(
    "(max-width: 1024px)"
);


/* =========================================
   01. Menu mobile
   ========================================= */

if (navToggle && navMenu) {

    const setMenuState = (isOpen) => {

        navToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        navToggle.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

        navMenu.classList.toggle("is-open", isOpen);
    };

    // Activation progressive du menu JavaScript
    navToggle.hidden = false;

    navToggle.addEventListener("click", () => {

        const isOpen =
            navToggle.getAttribute("aria-expanded") === "true";

        setMenuState(!isOpen);
    });


    // Fermeture après sélection d'un lien
    navMenu.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            if (mobileBreakpoint.matches) {
                setMenuState(false);

                const targetId = link.hash.slice(1);
                const target = document.getElementById(targetId);

                if (target) {
                    if (!target.hasAttribute("tabindex")) {
                        target.setAttribute("tabindex", "-1");
                    }

                    target.focus({ preventScroll: true });
                }
            }
        });
    });


    // Fermeture avec la touche Échap
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            navMenu.classList.contains("is-open")
        ) {
            setMenuState(false);
            navToggle.focus();
        }
    });


    // Fermeture lors d'un clic extérieur
    document.addEventListener("click", (event) => {

        if (
            navMenu.classList.contains("is-open") &&
            !navMenu.contains(event.target) &&
            !navToggle.contains(event.target)
        ) {
            setMenuState(false);
        }
    });


    // Réinitialisation au changement de breakpoint
    mobileBreakpoint.addEventListener("change", () => {
        setMenuState(false);
    });
}


/* =========================================
   02. Apparence du header au scroll
   ========================================= */

if (header) {

    const updateHeader = () => {
        header.classList.toggle(
            "is-scrolled",
            window.scrollY > 20
        );
    };

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();
}