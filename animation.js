
/* ================================================
   NI GROUP - GLOBAL SCROLL ANIMATION ENGINE
================================================ */

document.addEventListener("DOMContentLoaded", () => {

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const revealSelectors = [
        ".section-header",
        ".project-card",
        ".vm-card",
        ".feature-card",
        ".service-card",
        ".testimonial-card",
        ".blog-card",
        ".property-card",
        ".gallery-item",
        ".contact-card",
        ".team-card",
        ".career-card",
        ".about-content",
        ".about-image",
        ".section-content",
        ".section-image"
    ];

    const elements = document.querySelectorAll(
        revealSelectors.join(",")
    );

    elements.forEach(element => {
        element.classList.add("motion-reveal");
    });

    // Reveal suitable section content

    document.querySelectorAll(
        ".projects-grid, .vm-grid, .features-grid, " +
        ".services-grid, .testimonials-grid, .blog-grid, " +
        ".gallery-grid, .team-grid"
    ).forEach(grid => {
        grid.classList.add("motion-stagger");
        grid.classList.add("motion-reveal");
    });

    // Activate animations only after setup

    document.body.classList.add("motion-enabled");

    // Scroll observer

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    currentObserver.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -45px 0px"
        }
    );

    document.querySelectorAll(
        ".motion-reveal"
    ).forEach(element => {
        observer.observe(element);
    });

    // Animate dynamically added content too

    const mutationObserver = new MutationObserver(records => {

        records.forEach(record => {

            record.addedNodes.forEach(node => {

                if (node.nodeType !== 1) return;

                const newElements = [];

                if (node.matches?.(revealSelectors.join(","))) {
                    newElements.push(node);
                }

                newElements.push(
                    ...node.querySelectorAll(revealSelectors.join(","))
                );

                newElements.forEach(element => {

                    if (element.classList.contains("motion-reveal")) return;

                    element.classList.add("motion-reveal");
                    observer.observe(element);

                });

            });

        });

    });

    mutationObserver.observe(document.body, {
        childList: true,
        subtree: true
    });

});
