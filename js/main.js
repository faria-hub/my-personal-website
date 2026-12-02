/* =========================================================
   FARIA PORTFOLIO - main.js
   General page logic:
   - current year in the footer
   - "Copy email" button
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Footer year (updates itself every year) ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Copy email button ---------- */
  const copyBtn = document.getElementById("copy-email");

  if (copyBtn) {
    const originalText = copyBtn.textContent.trim();

    function showMessage(message) {
      copyBtn.textContent = message;
      setTimeout(function () {
        copyBtn.textContent = originalText;
      }, 2000);
    }

    // Older method, used if the modern clipboard is not available
    function fallbackCopy(text) {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "absolute";
      temp.style.left = "-9999px";
      document.body.appendChild(temp);
      temp.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      document.body.removeChild(temp);
      return ok;
    }

    copyBtn.addEventListener("click", function () {
      const email = copyBtn.dataset.email;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(
          function () { showMessage("Copied!"); },
          function () { showMessage(fallbackCopy(email) ? "Copied!" : "Copy failed"); }
        );
      } else {
        showMessage(fallbackCopy(email) ? "Copied!" : "Copy failed");
      }
    });
  }
})();
