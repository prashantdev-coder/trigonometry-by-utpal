const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll(".section");

// Click on navigation links
navLinks.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

// Update active link while scrolling
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {
                link.classList.remove("active");

                if (link.getAttribute("href") ===
                    "#" + entry.target.id) {

                    link.classList.add("active");
                }
            });

        }

    });

}, {
    rootMargin: "-20% 0px -60% 0px"
});

sections.forEach(section => {
    observer.observe(section);
});