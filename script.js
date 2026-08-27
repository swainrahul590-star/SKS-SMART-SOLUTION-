/* =========================================
   SKS SMART SOLUTION
   JAVASCRIPT
========================================= */


document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       MOBILE MENU
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            if (navMenu.classList.contains("active")) {
                menuToggle.innerHTML = "✕";
            } else {
                menuToggle.innerHTML = "☰";
            }

        });


        // Close menu after clicking link

        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                menuToggle.innerHTML = "☰";

            });

        });

    }



    /* =====================================
       NAVBAR SCROLL EFFECT
    ===================================== */

    const navbar = document.getElementById("navbar");

    function handleNavbar() {

        if (window.scrollY > 30) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", handleNavbar);

    handleNavbar();



    /* =====================================
       SERVICE SEARCH
    ===================================== */

    const searchInput =
        document.getElementById("serviceSearch");

    const serviceCards =
        document.querySelectorAll(".service-card");

    const noResults =
        document.getElementById("noResults");


    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchValue =
                searchInput.value
                    .toLowerCase()
                    .trim();

            let visibleCount = 0;


            serviceCards.forEach(function (card) {

                const searchText =
                    (
                        card.innerText +
                        " " +
                        card.getAttribute("data-search")
                    ).toLowerCase();


                if (
                    searchValue === "" ||
                    searchText.includes(searchValue)
                ) {

                    card.style.display = "";

                    visibleCount++;

                } else {

                    card.style.display = "none";

                }

            });


            if (visibleCount === 0) {

                noResults.style.display = "block";

            } else {

                noResults.style.display = "none";

            }

        });

    }



    /* =====================================
       BACK TO TOP
    ===================================== */

    const backToTop =
        document.getElementById("backToTop");


    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });


    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }



    /* =====================================
       CURRENT YEAR
    ===================================== */

    const year =
        document.getElementById("currentYear");

    if (year) {

        year.textContent =
            new Date().getFullYear();

    }



    /* =====================================
       SMOOTH SCROLL
    ===================================== */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(function (anchor) {

        anchor.addEventListener("click", function (event) {

            const targetId =
                this.getAttribute("href");

            if (
                targetId &&
                targetId !== "#"
            ) {

                const target =
                    document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    const navbarHeight =
                        navbar.offsetHeight;

                    const targetPosition =
                        target.getBoundingClientRect().top +
                        window.pageYOffset -
                        navbarHeight;

                    window.scrollTo({

                        top: targetPosition,

                        behavior: "smooth"

                    });

                }

            }

        });

    });



    /* =====================================
       CARD REVEAL ANIMATION
    ===================================== */

    const animatedElements =
        document.querySelectorAll(
            ".service-card, .why-card, .review-card, .trust-item"
        );


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.08
            }
        );


    animatedElements.forEach(function (element) {

        element.classList.add("reveal");

        observer.observe(element);

    });


});
