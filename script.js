
// Welcome message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Personal Portfolio Website Loaded Successfully!");

    // Get current page
    const currentPage = window.location.pathname;

    if (currentPage.endsWith("index.html") ||
        currentPage.endsWith("/")) {

        console.log("Welcome to Home Page!");
    }

    // Highlight active navigation link
    const links = document.querySelectorAll("nav a");

    links.forEach(function (link) {
        if (link.href === window.location.href) {
            link.classList.add("active");
        }
    });

});
