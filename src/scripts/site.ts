import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

// 用户偏好减少动效：直接显示全部内容
mm.add('(prefers-reduced-motion: reduce)', () => {
  gsap.set('[data-anim], [data-reveal]', { opacity: 1, y: 0, autoAlpha: 1 });
});

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Hero 入场：逐行错落浮现
  const hero = document.querySelector('[data-hero]');
  if (hero) {
    gsap.from('[data-hero] [data-anim]', {
      y: 30,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.09,
      delay: 0.08,
    });
  }

  // 滚动浮现：进入视口 88% 时触发一次
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 26, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }
    );
  });

  ScrollTrigger.refresh();
});

// 页面离开时清理
window.addEventListener('astro:before-swap', () => {
  mm.revert();
});
