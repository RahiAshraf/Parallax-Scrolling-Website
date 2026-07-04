gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
    smoothWheel: true,
    duration: 1.2
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

gsap.utils.toArray("[data-speed]").forEach((el) => {
    const speed = parseFloat(el.dataset.speed);

    gsap.to(el, {
        y: () => window.innerHeight * speed,
        ease: "none",
        scrollTrigger: {
            trigger: el.closest("section") || document.body,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
});

gsap.utils.toArray(".journey-section").forEach((section) => {
    gsap.from(section.querySelectorAll(".section-title, .section-text, .section-subtitle, .glass-scene, .city-grid, .portal, .final-box"), {
        opacity: 0,
        y: 80,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
            trigger: section,
            start: "top 70%"
        }
    });
}); 



gsap.to(".mesh-back", {
    y: 220,
    x: -80,
    ease: "none",
    scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
});

gsap.to(".animated-mesh", {
    y: 360,
    x: -120,
    rotation: 3,
    ease: "none",
    scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
});

gsap.to(".mesh-front", {
    y: 520,
    x: 120,
    rotation: -4,
    ease: "none",
    scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
});