import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    let ticking = false;

    const progressBar = document.getElementById("scroll-progress-bar");

    const updateScrollProgress = () => {
      if (progressBar) {
        const currentScrollY = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? (currentScrollY / totalHeight) * 100 : 0;
        progressBar.style.width = `${progress}%`;
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScrollProgress();

    // IntersectionObserver for bidirectional reveals (up & down)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          } else {
            // When scrolled away, allow re-reveal when scrolling back!
            if (entry.boundingClientRect.top > 0) {
              entry.target.classList.remove("revealed");
            }
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -20px 0px"
      }
    );

    const elements = document.querySelectorAll(".scroll-reveal, .scroll-reveal-left, .scroll-reveal-right");
    elements.forEach((el) => observer.observe(el));

    // Dynamic MutationObserver to automatically register filtered or dynamically added cards
    const mutationObserver = new MutationObserver(() => {
      const newElements = document.querySelectorAll(
        ".scroll-reveal:not([data-observed]), .scroll-reveal-left:not([data-observed]), .scroll-reveal-right:not([data-observed])"
      );
      newElements.forEach((el) => {
        el.setAttribute("data-observed", "true");
        observer.observe(el);
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
