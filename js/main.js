// ====== Header scroll state ======
const header = document.getElementById('header');
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 10);
  toTop.classList.toggle('is-visible', y > 600);
});

// ====== Mobile nav ======
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  navToggle.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
});

// Close mobile nav when a link is tapped
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
  });
});

// ====== Reveal on scroll ======
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
reveals.forEach((el) => io.observe(el));

// ====== Contact form (demo, no backend) ======
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();

  if (!name || !email) {
    formMsg.textContent = 'お名前とメールアドレスをご入力ください。';
    formMsg.style.color = '#ff7a7a';
    return;
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    formMsg.textContent = 'メールアドレスの形式をご確認ください。';
    formMsg.style.color = '#ff7a7a';
    return;
  }

  formMsg.style.color = '';
  formMsg.textContent = `${name} 様、お問い合わせありがとうございます。担当者よりご連絡いたします。（※デモのため送信は行われません）`;
  form.reset();
});

// ====== Footer year ======
const copy = document.querySelector('.footer__copy');
if (copy) {
  copy.innerHTML = copy.innerHTML.replace('2026', new Date().getFullYear());
}
