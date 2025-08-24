/* script.js */

/* ---------- Helpers ---------- */
const onReady = (fn) => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fn);
  } else {
    fn();
  }
};

/* ---------- Discount Popup (10%) ---------- */
function showDiscountPopup() {
  // Avoid duplicates
  if (document.querySelector(".discount-popup")) return;

  const popup = document.createElement("div");
  popup.className = "discount-popup";
  popup.innerHTML = `
    <div class="discount-popup__overlay"></div>
    <div class="discount-popup__card" role="dialog" aria-live="polite" aria-label="Discount notice">
      <button class="discount-popup__close" aria-label="Close">×</button>
      <h3>🎉 You’ve unlocked 10% off!</h3>
      <p>Get a <strong>10% discount</strong> on your first loan with Amalo Credit.</p>
      <a href="contact.html" class="discount-popup__cta">Apply Now</a>
    </div>
  `;
  document.body.appendChild(popup);

  // Close handlers
  popup.querySelector(".discount-popup__close").addEventListener("click", () => popup.remove());
  popup.querySelector(".discount-popup__overlay").addEventListener("click", () => popup.remove());

  // ESC to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") popup.remove();
  }, { once: true });

  // Auto-remove after 4s
  setTimeout(() => popup.remove(), 4000);
}

/* ---------- Counting Animation ---------- */
function startCounters() {
  const counters = document.querySelectorAll(".count");
  if (!counters.length) return;

  const animate = (el) => {
    const target = Number(el.getAttribute("data-target") || "0");
    if (!target) return;

    const duration = 1200; // ms
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = value.toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString();
    };

    requestAnimationFrame(tick);
  };

  // Use IntersectionObserver to trigger once in view
  if ("IntersectionObserver" in window) {
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !seen.has(entry.target)) {
          seen.add(entry.target);
          animate(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach((c) => io.observe(c));
  } else {
    // Fallback: animate immediately
    counters.forEach(animate);
  }
}

/* ---------- Init ---------- */
onReady(() => {
  // Show discount popup after 3s
  setTimeout(showDiscountPopup, 3000);

  // Keep showing every 6s
  setInterval(showDiscountPopup, 6000);

  // Start counters when visible
  startCounters();

  // Auto year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
