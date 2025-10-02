// MaxTash Bread & Co. — interactions
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // WhatsApp link setup
  const whatsappNumber = '+233542684441';
  const msg = encodeURIComponent('Hello MaxTash Bread & Co. — I would like to order.');
  const waUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${msg}`;
  const waCta = document.getElementById('whatsapp-cta');
  const waCard = document.getElementById('whatsapp-card');
  if (waCta) waCta.href = waUrl;
  if (waCard) waCard.href = waUrl;

  // Mobile nav (simple)
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.style.display === 'flex';
      nav.style.display = open ? 'none' : 'flex';
      toggle.setAttribute('aria-expanded', String(!open));
    });
  }
})();
