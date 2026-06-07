/* ================================================
   BD Web Design Services — Playbook Landing Page
   Scroll reveal + form handling
   ================================================ */

(function () {
  "use strict";

  // Scroll-reveal with Intersection Observer
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }
})();

/**
 * Form submission handler.
 * Replace the body of this function with your GHL webhook/form integration.
 *
 * Example GHL integration:
 *   fetch('https://services.leadconnectorhq.com/hooks/YOUR_WEBHOOK_ID', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({ email: email })
 *   });
 */
function handleSubmit(e, formId) {
  e.preventDefault();
  var form = document.getElementById(formId);
  var input = form.querySelector('input[type="email"]');
  var email = input.value.trim();
  if (!email) return;

  // --- GHL INTEGRATION POINT ---
  // Uncomment and replace with your GoHighLevel webhook URL:
  //
  // fetch('https://services.leadconnectorhq.com/hooks/YOUR_WEBHOOK_ID', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email: email })
  // });

  // Hide form, show success
  form.style.display = "none";
  var success = document.getElementById(formId + "-success");
  if (success) success.classList.add("show");
}
