// ===== Live clock in sidebar =====
function updateClock() {
  const clockEl = document.getElementById('clock');
  if (!clockEl) return;
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${h}:${m}:${s} local`;
}
updateClock();
setInterval(updateClock, 1000);

// ===== Scroll-spy: highlight active nav link =====
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
);

sections.forEach((section) => observer.observe(section));

// ===== Download CV as PDF (uses the browser's print-to-PDF) =====
const downloadCvBtn = document.getElementById('downloadCvBtn');

downloadCvBtn.addEventListener('click', () => {
  document.body.classList.add('print-cv');
  window.print();
});

window.addEventListener('afterprint', () => {
  document.body.classList.remove('print-cv');
});
