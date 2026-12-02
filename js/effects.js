/* =========================================================
   FARIA PORTFOLIO - effects.js
   Small visual effects:
   - fade-in when sections scroll into view
   - typing effect in the hero
   - back-to-top button
   ========================================================= */

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Reveal on scroll ---------- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    // Old browser or reduced motion: just show everything
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  /* ---------- 2. Typing effect ----------
     Edit this list to change the words in the hero. */
  const words = [
    "Cybersecurity fundamentals",
    "Networking",
    "Linux",
    "Python",
    "Security labs"
  ];

  const typedEl = document.getElementById("typed");

  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = words[0];
    } else {
      let wordIndex = 0;
      let charIndex = 0;
      let deleting = false;

      function type() {
        const word = words[wordIndex];

        if (deleting) {
          charIndex--;
        } else {
          charIndex++;
        }
        typedEl.textContent = word.slice(0, charIndex);

        let delay = deleting ? 45 : 90;

        if (!deleting && charIndex === word.length) {
          delay = 1500; // pause on the full word
          deleting = true;
        } else if (deleting && charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          delay = 350;
        }

        setTimeout(type, delay);
      }
      type();
    }
  }

  /* ---------- 3. Back-to-top button ---------- */
  const toTop = document.getElementById("to-top");

  if (toTop) {
    window.addEventListener(
      "scroll",
      function () {
        toTop.hidden = window.scrollY < 600;
      },
      { passive: true }
    );

    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
})();
