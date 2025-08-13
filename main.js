
// Mobile nav (simple sticky header effect)
document.addEventListener('scroll', () => {
  const h = document.querySelector('.header');
  if (window.scrollY > 8) { h.style.boxShadow = '0 6px 24px rgba(2,6,23,0.06)'; }
  else { h.style.boxShadow = 'none'; }
});

// Smooth internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
  });
});

// Dummy form submit -> mailto fallback + localStorage
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const payload = JSON.stringify(data);
    try { localStorage.setItem('contact_request', payload); } catch {}
    const subject = encodeURIComponent('Запрос с сайта');
    const body = encodeURIComponent(`Имя: ${data.name}\nТелефон: ${data.phone}\nEmail: ${data.email}\nСообщение: ${data.message}`);
    window.location.href = `mailto:kirigov32@gmail.com?subject=${subject}&body=${body}`;
    alert('Заявка сформирована в вашем почтовом клиенте. Также данные сохранены локально.');
    form.reset();
  });
}
