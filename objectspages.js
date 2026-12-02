
/* =========================
   ARTWORK — IMAGE CAROUSEL
========================= */

document.addEventListener("DOMContentLoaded", function () {

    const carousels = document.querySelectorAll(".artwork-carousel");

    carousels.forEach(function (carousel) {

        const slides = carousel.querySelectorAll(".carousel-slide");
        const prev = carousel.querySelector(".carousel-prev");
        const next = carousel.querySelector(".carousel-next");

        const container = carousel.closest(".photos-content");
        const currentCounter = container.querySelector(".current-slide");
        const totalCounter = container.querySelector(".total-slides");

        let currentIndex = 0;

        if (!slides.length) return;

        function formatNumber(number) {
            return String(number).padStart(2, "0");
        }

        function showSlide(index) {

            currentIndex = (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {
                slide.classList.toggle("active", i === currentIndex);
            });

            currentCounter.textContent = formatNumber(currentIndex + 1);
        }

        totalCounter.textContent = formatNumber(slides.length);

        prev.addEventListener("click", function () {
            showSlide(currentIndex - 1);
        });

        next.addEventListener("click", function () {
            showSlide(currentIndex + 1);
        });

        showSlide(0);

        /* Hide arrows if there is only one image */

        if (slides.length === 1) {
            prev.hidden = true;
            next.hidden = true;
            prev.style.display = "none";
            next.style.display = "none";
            currentCounter.parentElement.hidden = true;
            currentCounter.parentElement.style.display = "none";
        }

    });

});
