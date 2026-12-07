
// =========================================
// 1. MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("show");

    const isOpen = navbar.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// Close mobile menu after clicking a link

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


// =========================================
// 2. SCROLL REVEAL ANIMATION
// =========================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    revealObserver.observe(element);

});


// =========================================
// 3. ACTIVE NAVIGATION LINK
// =========================================

const sections = document.querySelectorAll("main section[id]");

function updateActiveLink() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveLink);


// =========================================
// 4. DYNAMIC FOOTER YEAR
// =========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =========================================
// 5. CONTACT FORM
// =========================================

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    const recipient = "mdsharierhossaintonmoy@gmail.com";

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
        "Hello Md Sharier Hossain Tonmoy,\n\n" +
        message +
        "\n\nSender Name: " + name +
        "\nSender Email: " + email
    );

    const mailtoLink =
        `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

    window.location.href = mailtoLink;

});


// =========================================
// 6. INITIAL NAVIGATION STATE
// =========================================

updateActiveLink();
