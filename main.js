// Nav scroll state
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40 || nav.dataset.solid === '1');
window.addEventListener('scroll', onScroll, {passive: true});
onScroll();

// Mobile menu
const burger = document.querySelector('.burger');
const links = document.querySelector('.nav-links');
if (burger) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (a.parentElement.querySelector('.dd') && window.innerWidth <= 760 && !a.closest('.dd')) return;
    burger.classList.remove('open');
    links.classList.remove('open');
  }));
  // tap to open dropdowns on mobile
  links.querySelectorAll('li').forEach(li => {
    const dd = li.querySelector('.dd');
    if (!dd) return;
    li.querySelector('a').addEventListener('click', e => {
      if (window.innerWidth <= 760) { e.preventDefault(); li.classList.toggle('open'); }
    });
  });
}

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Contact form -> opens mail client with prefilled message
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const g = id => encodeURIComponent(form.querySelector('#' + id).value);
    window.location.href = `mailto:nereensheikh786@gmail.com?subject=${g('f-subject')}&body=${g('f-message')}%0A%0A— ${g('f-name')} (${g('f-email')})`;
  });
}
