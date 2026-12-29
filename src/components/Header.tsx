import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { LuLockKeyhole, LuMoon, LuSun } from 'react-icons/lu';
import type { Language } from '../siteContent';
import Logo from './Logo';
import { Link, NavLink, useLocation } from 'react-router';
import { preloadRoute } from '../lib/preloadRoute';

export type Theme = 'light' | 'dark';

type HeaderCopy = {
  brand: string; brandEn: string; menu: string; close: string; language: string; portal: string;
  nav: readonly { label: string; href: string }[];
};

const employeePortalUrl = 'https://alkutbigroup.click';

type HeaderProps = {
  language: Language;
  setLanguage: (value: Language) => void;
  theme: Theme;
  setTheme: (value: Theme) => void;
  copy: HeaderCopy;
};

export default function Header({ language, setLanguage, theme, setTheme, copy }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const solidHeader = pathname !== '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const toggleLanguage = () => setLanguage(language === 'ar' ? 'en' : 'ar');
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
  const ThemeIcon = theme === 'light' ? LuMoon : LuSun;
  const themeLabel = language === 'ar'
    ? (theme === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح')
    : (theme === 'light' ? 'Enable dark mode' : 'Enable light mode');

  const mobileMenu = createPortal(
    <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open} role="dialog" aria-modal="true" aria-label={copy.menu}>
      <div className="mobile-menu-top">
        <span className="brand"><Logo /><span><b>{copy.brand}</b><small>{copy.brandEn}</small></span></span>
        <div className="mobile-menu-actions">
          <button className="language-switch" type="button" onClick={toggleLanguage} aria-label={copy.language}><span>{language === 'ar' ? 'EN' : 'AR'}</span></button>
          <button className="theme-switch" type="button" onClick={toggleTheme} aria-label={themeLabel}><ThemeIcon className="theme-icon" aria-hidden="true" /></button>
          <button className="close-button" type="button" onClick={() => setOpen(false)} aria-label={copy.close}>×</button>
        </div>
      </div>

      <div className="mobile-menu-body">
        <div className="mobile-menu-intro">
          <small>{language === 'ar' ? 'مجموعة الكتبي' : 'ALKUTBI GROUP'}</small>
          <p>{language === 'ar' ? 'رحلتك إلى المملكة، نصنعها بعناية.' : 'Your journey to Saudi, designed with care.'}</p>
          <span>{language === 'ar' ? 'نبني ما يبقى.' : 'Building what endures.'}</span>
        </div>
        <nav>
          {copy.nav.map((item, index) => (
            <NavLink key={item.href} to={item.href} end={item.href === '/'} onPointerEnter={() => preloadRoute(item.href)} onFocus={() => preloadRoute(item.href)} onClick={() => setOpen(false)}>
              <small>0{index + 1}</small><span>{item.label}</span><b>↗</b>
            </NavLink>
          ))}
          <a className="mobile-portal-link" href={employeePortalUrl} target="_blank" rel="noopener noreferrer">
            <small>{String(copy.nav.length + 1).padStart(2, '0')}</small><span>{copy.portal}</span><LuLockKeyhole aria-hidden="true" focusable="false" />
          </a>
        </nav>
      </div>

      <div className="mobile-menu-footer"><span>ALKUTBI GROUP · SAUDI ARABIA</span><i /></div>
    </div>,
    document.body,
  );

  return <>
    <header className={`site-header ${scrolled || solidHeader ? 'is-scrolled' : ''}`}>
      <Link className="brand" to="/" aria-label={copy.brand}>
        <Logo />
        <span><b>{copy.brand}</b><small>{copy.brandEn}</small></span>
      </Link>

      <nav className="desktop-nav" aria-label={copy.menu}>
        {copy.nav.map((item) => <NavLink key={item.href} to={item.href} end={item.href === '/'} onPointerEnter={() => preloadRoute(item.href)} onFocus={() => preloadRoute(item.href)}>{item.label}</NavLink>)}
      </nav>

      <div className="header-actions">
        <a className="employee-portal" href={employeePortalUrl} target="_blank" rel="noopener noreferrer" aria-label={copy.portal} title={copy.portal}>
          <LuLockKeyhole aria-hidden="true" focusable="false" />
          <span className="employee-portal-label">{copy.portal}</span>
        </a>
        <button className="theme-switch" type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}><ThemeIcon className="theme-icon" aria-hidden="true" /></button>
        <button className="language-switch" type="button" onClick={toggleLanguage} aria-label={copy.language} title={copy.language}><span aria-hidden="true">{language === 'ar' ? 'EN' : 'AR'}</span></button>
        <button className="menu-button" type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-label={copy.menu}><span /><span /></button>
      </div>
    </header>
    {mobileMenu}
  </>;
}
