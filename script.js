(() => {
    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    const revealTargets = document.querySelectorAll(
        ".competency-header, .criterion-heading, .evidence-card, .video-container, .reflection"
    );

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");
                currentObserver.unobserve(entry.target);
            });
        },
        {
            rootMargin: "0px 0px -8% 0px",
            threshold: 0.12
        }
    );

    revealTargets.forEach((target) => {
        target.classList.add("scroll-reveal");
        observer.observe(target);
    });
})();
