// Shared website behaviour. No libraries or external services required.
document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
if (toggle && nav) {
  toggle.hidden = false;
  function closeMenu() { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
}
document.querySelectorAll('[data-year]').forEach(node => { node.textContent = new Date().getFullYear(); });
const search = document.getElementById('publication-search');
if (search) {
  const entries = Array.from(document.querySelectorAll('#publication-list .publication'));
  const empty = document.getElementById('publication-empty');
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let matches = 0;
    entries.forEach(entry => { const match = entry.textContent.toLowerCase().includes(query); entry.hidden = !match; if (match) matches++; });
    empty.hidden = matches !== 0;
  });
}
/* =========================================
          INTERACTIVE RESEARCH PORTFOLIO
========================================== */

function initResearchPortfolio() {

    const portfolio = document.querySelector(
        ".research-portfolio"
    );

    // Do nothing on pages without the research portfolio.
    if (!portfolio) return;


    const projectButtons = portfolio.querySelectorAll(
        "[data-project-toggle]"
    );

    const projectPanels = portfolio.querySelectorAll(
        ".project-details"
    );

    const closeButtons = portfolio.querySelectorAll(
        "[data-project-close]"
    );


    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =====================================
              LOAD PROJECT IMAGES
    ====================================== */

    function loadProjectImage(image, source, altText) {

        if (!image || !source) return;

        image.hidden = true;
        image.alt = altText || "";

        image.onload = function () {
            image.hidden = false;
        };

        // Keep the placeholder visible if the image
        // does not exist yet or cannot be loaded.
        image.onerror = function () {
            image.hidden = true;
        };

        image.src = source;

        if (image.complete && image.naturalWidth > 0) {
            image.hidden = false;
        }
    }


    /* Load project cover images */

    portfolio.querySelectorAll("img[data-src]").forEach(
        function (image) {

            loadProjectImage(
                image,
                image.dataset.src,
                image.alt
            );

        }
    );


    /* =====================================
              INTERACTIVE GALLERIES
    ====================================== */

    function selectGalleryImage(gallery, thumbnail) {

        const mainImage = gallery.querySelector(
            ".project-main-image"
        );

        const caption = gallery.querySelector(
            ".project-image-caption"
        );

        const thumbnails = gallery.querySelectorAll(
            ".project-thumbnail"
        );


        // Update the main image.

        loadProjectImage(
            mainImage,
            thumbnail.dataset.photo,
            thumbnail.dataset.caption
        );


        // Update the image caption.

        caption.textContent = thumbnail.dataset.caption;


        // Highlight the currently selected thumbnail.

        thumbnails.forEach(function (item) {

            item.setAttribute(
                "aria-pressed",
                item === thumbnail ? "true" : "false"
            );

        });
    }


    /* Initialise each project gallery */

    portfolio.querySelectorAll(".project-gallery").forEach(
        function (gallery) {

            const thumbnails = gallery.querySelectorAll(
                ".project-thumbnail"
            );

            thumbnails.forEach(function (thumbnail) {

                const thumbnailImage =
                    thumbnail.querySelector("img");

                loadProjectImage(
                    thumbnailImage,
                    thumbnail.dataset.photo,
                    ""
                );

                thumbnail.addEventListener(
                    "click",
                    function () {

                        selectGalleryImage(
                            gallery,
                            thumbnail
                        );

                    }
                );

            });


            // Display the first image by default.

            if (thumbnails.length > 0) {

                selectGalleryImage(
                    gallery,
                    thumbnails[0]
                );

            }

        }
    );


    /* =====================================
              CLOSE ALL PROJECTS
    ====================================== */

    function closeAllProjects() {

        projectPanels.forEach(function (panel) {
            panel.hidden = true;
        });

        projectButtons.forEach(function (button) {

            button.setAttribute(
                "aria-expanded",
                "false"
            );

            button.querySelector(
                "[data-toggle-label]"
            ).textContent = "Explore Project";

        });
    }


    /* =====================================
              EXPAND SELECTED PROJECT
    ====================================== */

    projectButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const projectId = button.getAttribute(
                "aria-controls"
            );

            const projectPanel =
                document.getElementById(projectId);

            if (!projectPanel) return;


            const isAlreadyOpen =
                button.getAttribute("aria-expanded") === "true";


            // Only one project remains open at a time.

            closeAllProjects();


            // Clicking an already-open project closes it.

            if (isAlreadyOpen) return;


            // Display the selected project.

            projectPanel.hidden = false;

            button.setAttribute(
                "aria-expanded",
                "true"
            );

            button.querySelector(
                "[data-toggle-label]"
            ).textContent = "Close Project";


            // Move keyboard focus to the project heading.

            const heading = document.getElementById(
                projectPanel.getAttribute("aria-labelledby")
            );

            if (heading) {
                heading.focus({ preventScroll: true });
            }


            // Scroll smoothly to the expanded section.

            projectPanel.scrollIntoView({

                behavior: reducedMotion.matches
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        });

    });


    /* =====================================
              CLOSE PROJECT BUTTONS
    ====================================== */

    closeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const panel = button.closest(
                ".project-details"
            );

            const openingButton = Array.from(
                projectButtons
            ).find(function (item) {

                return item.getAttribute(
                    "aria-controls"
                ) === panel.id;

            });


            closeAllProjects();


            // Return to the original project card.

            if (openingButton) {

                openingButton.focus({
                    preventScroll: true
                });

                openingButton.scrollIntoView({

                    behavior: reducedMotion.matches
                        ? "auto"
                        : "smooth",

                    block: "center"

                });

            }

        });

    });

}


/* Initialise when the page is ready */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initResearchPortfolio
    );

} else {

    initResearchPortfolio();

}

/* Automatically highlight the active navigation page */

function highlightActivePage() {
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".site-nav a").forEach(link => {

        const linkPage = new URL(link.href)
            .pathname.split("/").pop() || "index.html";

        link.removeAttribute("aria-current");

        if (linkPage === currentPage) {
            link.setAttribute("aria-current", "page");
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", highlightActivePage);
} else {
    highlightActivePage();
}

/* =========================================
          MOBILE FLOATING MENU
========================================== */

function initMobileMenu() {

    const header = document.querySelector(".inline-header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#main-nav");

    if (!header || !menuToggle || !navigation) return;

    const menuIcon = menuToggle.querySelector("i");
    const menuText = menuToggle.querySelector(".menu-label");

    const mobileScreen = window.matchMedia(
        "(max-width: 900px)"
    );

    menuToggle.hidden = false;


    // Open or close menu

    function setMenu(open) {

        menuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        if (menuIcon) {
            menuIcon.className = open
                ? "fa-solid fa-xmark"
                : "fa-solid fa-bars";
        }

        if (menuText) {
            menuText.textContent = open
                ? "Close"
                : "Menu";
        }

    }


    // Initially keep menu closed

    setMenu(false);


    // Toggle menu on button click

    // menuToggle.addEventListener("click", () => {

    //     const isOpen =
    //         menuToggle.getAttribute("aria-expanded") === "true";

    //     setMenu(!isOpen);

    // });


    // Close menu when a navigation link is selected

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            setMenu(false);
        });

    });


    // Close menu when clicking outside the header

    document.addEventListener("click", event => {

        if (!header.contains(event.target)) {
            setMenu(false);
        }

    });


    // Close menu using Escape key

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {
            setMenu(false);
            menuToggle.focus();
        }

    });


    // Reset menu when switching to desktop

    mobileScreen.addEventListener("change", () => {
        setMenu(false);
    });

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initMobileMenu
    );

} else {

    initMobileMenu();

}
