const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 670px)');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
mobile.addEventListener('change', () => setMenu(false));

const form = document.querySelector('#booking');
const status = form.querySelector('.status');
const { name: fullName, phone, plan } = form.elements;

for (const input of [fullName, phone, plan]) {
  input.addEventListener('input', () => {
    input.setCustomValidity('');
    status.hidden = true;
  });
}
document.querySelectorAll('[data-plan]').forEach(a => a.addEventListener('click', () => {
  plan.value = a.dataset.plan;
  status.hidden = true;
  requestAnimationFrame(() => fullName.focus({ preventScroll: true }));
}));

form.addEventListener('submit', e => {
  e.preventDefault();
  const digits = phone.value.replace(/\D/g, '');
  if (!/^(?:7|8)\d{10}$/.test(digits)) {
    phone.setCustomValidity('Введите 11 цифр, начиная с +7 или 8.');
    phone.reportValidity();
    return;
  }
  if (fullName.value.trim().length < 2) {
    fullName.setCustomValidity('Укажите имя: минимум два символа.');
    fullName.reportValidity();
    return;
  }
  const pickedPlan = plan.selectedOptions[0].textContent;
  status.textContent = 'Абонемент ' + pickedPlan + ' выбран. Данные не отправлены.';
  status.hidden = false;
});

form.querySelector('[type=submit]').disabled = false;

if ('IntersectionObserver' in window) {
  const links = [...nav.querySelectorAll('a')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      for (const a of links) a.classList.toggle('active', a.hash === '#' + entry.target.id);
    }
  }, { rootMargin: '-20% 0px -55% 0px' });
  for (const a of links) observer.observe(document.querySelector(a.hash));
}
