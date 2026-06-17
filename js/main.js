(() => {
  'use strict';

  /* ヘッダー：スクロールで背景を付与 */
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* モバイルナビゲーションの開閉 */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  const closeNav = () => {
    nav.classList.remove('is-open');
    navToggle.classList.remove('is-active');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  /* スクロールフェードイン */
  const fadeTargets = document.querySelectorAll('.fade-in');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  fadeTargets.forEach((target) => fadeObserver.observe(target));

  /* スキルバーのアニメーション */
  const skillItems = document.querySelectorAll('.skills__item');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.skills__bar-fill');
        const level = entry.target.dataset.level;
        fill.style.width = `${level}%`;
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  skillItems.forEach((item) => skillObserver.observe(item));

  /* お問い合わせフォーム（送信機能なし） */
  const contactForm = document.getElementById('contactForm');
  const contactNote = document.getElementById('contactNote');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    contactNote.hidden = false;
  });
})();
