/**
 * Global High-End Magnetic Cursor
 * Shared across all pages (Home, FAQ, Careers)
 */
(function () {
  // Don't run on touch devices
  if (!window.matchMedia("(pointer: fine)").matches) return;

  // Wait for GSAP
  function initWhenReady() {
    if (typeof gsap === "undefined") {
      setTimeout(initWhenReady, 100);
      return;
    }
    initGlobalCursor();
  }

  function initGlobalCursor() {
    let cursorGlow = document.getElementById("custom-cursor-glow");
    let cursorDot = document.getElementById("custom-cursor-dot");

    if (!cursorGlow) {
      cursorGlow = document.createElement("div");
      cursorGlow.id = "custom-cursor-glow";
      document.body.appendChild(cursorGlow);
    }
    if (!cursorDot) {
      cursorDot = document.createElement("div");
      cursorDot.id = "custom-cursor-dot";
      document.body.appendChild(cursorDot);
    }

    gsap.set([cursorGlow, cursorDot], { xPercent: -50, yPercent: -50 });

    const xGlow = gsap.quickTo(cursorGlow, "x", { duration: 0.35, ease: "power3.out" });
    const yGlow = gsap.quickTo(cursorGlow, "y", { duration: 0.35, ease: "power3.out" });

    const xDot = gsap.quickTo(cursorDot, "x", { duration: 0.08, ease: "power2.out" });
    const yDot = gsap.quickTo(cursorDot, "y", { duration: 0.08, ease: "power2.out" });

    window.addEventListener("mousemove", (e) => {
      xGlow(e.clientX);
      yGlow(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    });

    // Scale up and shift color on hovers
    const hoverSelectors = "a, button, .card, .process-card, .wcard, .test-card, .faq-item, .benefit-card, .card-slide, .culture-img-frame, .about-img, .arrow";
    
    document.querySelectorAll(hoverSelectors).forEach(el => {
      el.addEventListener("mouseenter", () => {
        gsap.to(cursorGlow, {
          scale: 1.8,
          background: "radial-gradient(circle, rgba(127, 119, 221, 0.45) 0%, transparent 70%)",
          duration: 0.3
        });
        gsap.to(cursorDot, {
          scale: 2.2,
          backgroundColor: "#7f77dd",
          duration: 0.3
        });
      });

      el.addEventListener("mouseleave", () => {
        gsap.to(cursorGlow, {
          scale: 1,
          background: "radial-gradient(circle, rgba(37, 150, 190, 0.3) 0%, transparent 70%)",
          duration: 0.3
        });
        gsap.to(cursorDot, {
          scale: 1,
          backgroundColor: "#2596be",
          duration: 0.3
        });
      });
    });
  }

  // Start
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWhenReady);
  } else {
    initWhenReady();
  }
})();
