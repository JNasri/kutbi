import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Language } from '../siteContent';
import { profileImage, profileSlides } from '../lib/companyProfile';
import Logo from './Logo';
import './CompanyProfile.css';

const labels = {
  en: { profile: 'Company profile', edition: 'A legacy. A vision. A purpose.', loading: 'Loading…', error: 'This image could not load. Refresh the page to try again.' },
  ar: { profile: 'ملف الشركة', edition: 'إرثٌ ورؤية ورسالة.', loading: 'جارٍ التحميل…', error: 'تعذّر تحميل الصورة. حدّث الصفحة للمحاولة مجددًا.' },
};

type ProfileSlide = (typeof profileSlides)[number];

function ProfileSheet({ slide, index, language }: { slide: ProfileSlide; index: number; language: Language }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const ui = labels[language];

  return (
    <article className="profile-sheet" style={{ '--profile-order': index } as CSSProperties}
      aria-labelledby={'profile-title-' + slide.page} aria-describedby={'profile-text-' + slide.page}>
      <div className="profile-media" aria-busy={!ready && !failed}>
        <img className={ready ? 'is-ready' : ''} src={profileImage(slide.page)}
          srcSet={profileImage(slide.page, true) + ' 1200w, ' + profileImage(slide.page) + ' 2400w'}
          sizes="100vw" width="2400" height="1601" alt={slide.title[language]}
          loading="lazy" decoding="async" fetchPriority="low"
          onLoad={async (event) => {
            try { await event.currentTarget.decode(); setReady(true); setFailed(false); }
            catch { setFailed(true); }
          }}
          onError={() => setFailed(true)} />
        {!ready ? <div className="profile-placeholder" role={failed ? 'alert' : 'status'}>
          {!failed ? <><Logo decorative /><span className="loading-spinner" aria-hidden="true" /></> : null}
          <p>{failed ? ui.error : ui.loading}</p>
        </div> : null}
      </div>
      <footer className="profile-sheet-caption">
        <h3 id={'profile-title-' + slide.page}>{slide.title[language]}</h3>
        <span dir="ltr">{String(index + 1).padStart(2, '0')} <i>/ 04</i></span>
      </footer>
      <p className="profile-sr-only" id={'profile-text-' + slide.page}>{slide.text[language]}</p>
    </article>
  );
}

export default function AboutUs({ copy, language }: { copy: { title: string }; language: Language }) {
  const section = useRef<HTMLElement>(null);
  const ui = labels[language];

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const sheets = [...node.querySelectorAll<HTMLElement>('.profile-sheet')];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let nearby = !('IntersectionObserver' in window);

    const paint = () => {
      frame = 0;
      if (motion.matches) {
        sheets.forEach((sheet) => sheet.style.setProperty('--stack-progress', '0'));
        return;
      }
      // Read before writing; scale is anchored at the top so these bounds stay stable.
      const tops = sheets.map((sheet) => sheet.getBoundingClientRect().top);
      const pinnedTops = sheets.map((sheet) => parseFloat(getComputedStyle(sheet).top) || 0);
      const height = window.innerHeight;
      sheets.forEach((sheet, index) => {
        const nextTop = tops[index + 1] ?? Infinity;
        const progress = Math.max(0, Math.min(1, (height - nextTop) / Math.max(1, height - pinnedTops[index])));
        sheet.style.setProperty('--stack-progress', progress.toFixed(4));
      });
    };
    const schedule = () => {
      if (nearby && !frame) frame = requestAnimationFrame(paint);
    };
    const measure = () => {
      node.style.setProperty('--profile-sheet-height', sheets[0].offsetHeight + 'px');
      schedule();
    };
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      schedule();
    }, { rootMargin: '100% 0px 100% 0px' }) : null;
    observer?.observe(node);
    const resize = 'ResizeObserver' in window ? new ResizeObserver(measure) : null;
    resize?.observe(sheets[0]);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    motion.addEventListener('change', schedule);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      resize?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      motion.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section id="about" ref={section} className="profile-section" aria-labelledby="about-title">
      <header className="profile-heading">
        <h2 id="about-title">{copy.title}</h2>
        <div className="profile-edition"><span>{ui.profile} <bdi>2026</bdi></span><p>{ui.edition}</p></div>
      </header>
      <div className="profile-stack">
        {profileSlides.map((slide, index) => <ProfileSheet key={slide.page} slide={slide} index={index} language={language} />)}
      </div>
    </section>
  );
}
