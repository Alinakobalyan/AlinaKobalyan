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
        let autoplayTimer = null;

        const autoplayDelay = 4000;

        if (!slides.length) return;

        /* Format slide number */

        function formatNumber(number) {
            return String(number).padStart(2, "0");
        }

        /* Show active slide */

        function showSlide(index) {

            currentIndex = (index + slides.length) % slides.length;

            slides.forEach(function (slide, i) {
                slide.classList.toggle("active", i === currentIndex);
            });

            currentCounter.textContent = formatNumber(currentIndex + 1);
        }

        /* Autoplay */

        function stopAutoplay() {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
        }

        function startAutoplay() {

            stopAutoplay();

            if (
                slides.length <= 1 ||
                document.hidden ||
                carousel.matches(":hover") ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ) return;

            autoplayTimer = setInterval(function () {
                showSlide(currentIndex + 1);
            }, autoplayDelay);
        }

        /* Manual navigation */

        prev.addEventListener("click", function () {
            showSlide(currentIndex - 1);
            startAutoplay();
        });

        next.addEventListener("click", function () {
            showSlide(currentIndex + 1);
            startAutoplay();
        });

        /* Pause autoplay on hover */

        carousel.addEventListener("mouseenter", stopAutoplay);
        carousel.addEventListener("mouseleave", startAutoplay);

        /* Pause autoplay when the browser tab is inactive */

        document.addEventListener("visibilitychange", function () {

            if (document.hidden) {
                stopAutoplay();
            } else {
                startAutoplay();
            }

        });

        /* Initialize carousel */

        totalCounter.textContent = formatNumber(slides.length);

        showSlide(0);
        startAutoplay();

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


window.addEventListener('scroll', function() {
    var header = document.querySelector('header');
    var scrollPosition = window.scrollY;

    if (scrollPosition > 84) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});



let lastScrollTop = 0;

// При загрузке страницы
window.addEventListener("load", function() {
    // Показываем header
    document.getElementById("header").style.top = "0";
});

// При скролле
window.addEventListener("scroll", function() {
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > lastScrollTop) {
        // Скролл вниз
        document.getElementById("header").style.top = "-100px"; // Скрыть header
    } else {
        // Скролл вверх
        document.getElementById("header").style.top = "0"; // Показать header
    }
    
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // Для Mobile Safari
}, false);
