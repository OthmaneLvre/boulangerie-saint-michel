"use strict";

// =========================================
// Gallery lightbox
// =========================================

(() => {
    const tiles = Array.from(
        document.querySelectorAll(".gallery-tile")
    );

    const lightbox = document.getElementById("gallery-lightbox");

    if (!tiles.length || !lightbox) return;

    const image = document.getElementById("lightbox-image");
    const caption = document.getElementById("lightbox-caption");
    const counter = document.getElementById("lightbox-counter");

    const closeButton = lightbox.querySelector(".lightbox-close");
    const prevButton = lightbox.querySelector(".lightbox-prev");
    const nextButton = lightbox.querySelector(".lightbox-next");

    let currentIndex = 0;
    let lastFocusedElement = null;

    // =====================================
    // Update photograph
    // =====================================

    function updateImage(index) {
        currentIndex = (index + tiles.length) % tiles.length;

        const tile = tiles[currentIndex];
        const source = tile.querySelector("img");
        const label = tile.querySelector(".gallery-tile-caption");

        image.alt = source.alt;
        image.src = source.currentSrc || source.src;

        caption.textContent = label.textContent.trim();

        counter.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ` +
            `${String(tiles.length).padStart(2, "0")}`;
    }

    // =====================================
    // Open / close
    // =====================================

    function openLightbox(index) {
        if (lightbox.open) return;

        lastFocusedElement = document.activeElement;

        updateImage(index);

        lightbox.showModal();
        document.body.classList.add("lightbox-open");

        closeButton.focus();
    }

    function closeLightbox() {
        if (lightbox.open) {
            lightbox.close();
        }
    }

    lightbox.addEventListener("close", () => {
        document.body.classList.remove("lightbox-open");

        image.removeAttribute("src");

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    });

    // =====================================
    // Gallery interactions
    // =====================================

    tiles.forEach((tile, index) => {
        tile.addEventListener("click", () => {
            openLightbox(index);
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    prevButton.addEventListener("click", () => {
        updateImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        updateImage(currentIndex + 1);
    });

    // Close when clicking outside content

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // =====================================
    // Keyboard navigation
    // =====================================

    lightbox.addEventListener("keydown", (event) => {
        if (!lightbox.open) return;

        switch (event.key) {
            case "ArrowLeft":
                event.preventDefault();
                updateImage(currentIndex - 1);
                break;

            case "ArrowRight":
                event.preventDefault();
                updateImage(currentIndex + 1);
                break;
        }
    });

})();