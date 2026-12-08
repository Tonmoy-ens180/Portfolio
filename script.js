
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

(function () {

    emailjs.init({
        publicKey: "_YRN3l50J2BbBq0DI",
    });

})();

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector("button");
const buttonText = submitButton.querySelector(".button-text");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    buttonText.textContent = "Sending...";
    submitButton.disabled = true;

    formStatus.textContent = "Please wait, sending your message...";

    emailjs.sendForm(
        "service_wlfmu0r",
        "template_34n5o54",
        contactForm
    )
    .then(function() {

        formStatus.textContent =
            "✓ Message sent successfully! Thank you for contacting me.";

        contactForm.reset();

        buttonText.textContent = "Send Message";
        submitButton.disabled = false;

    })
    .catch(function(error) {

        console.error("EmailJS Error:", error);

        formStatus.textContent =
            "Something went wrong. Please try again.";

        buttonText.textContent = "Send Message";
        submitButton.disabled = false;

    });

});


// =========================================
// 6. INITIAL NAVIGATION STATE
// =========================================

updateActiveLink();
