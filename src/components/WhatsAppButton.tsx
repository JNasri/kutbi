import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { createPortal } from 'react-dom';
import { whatsappUrl } from '../contact';
import type { Language } from '../siteContent';
import { networks, socialLabel } from './socialNetworks';
import './WhatsAppButton.css';

export default function WhatsAppButton({ label, language }: { label: string; language: Language }) {
  const [open, setOpen] = useState(false);
  const group = useRef<HTMLDivElement>(null);
  const whatsapp = useRef<HTMLAnchorElement>(null);
  const firstTap = useRef(false);

  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: PointerEvent) {
      if (!group.current?.contains(event.target as Node)) setOpen(false);
    }
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (group.current?.contains(document.activeElement)) whatsapp.current?.focus({ preventScroll: true });
      setOpen(false);
    }
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('keydown', dismissOnEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('keydown', dismissOnEscape);
    };
  }, [open]);

  return createPortal(
    <div
      ref={group}
      className="social-dock"
      data-open={open}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'touch' && !event.currentTarget.querySelector(':focus-visible')) setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <a
        ref={whatsapp}
        className="whatsapp-button"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        aria-expanded={open}
        aria-controls="social-links"
        onPointerEnter={(event) => { if (event.pointerType !== 'touch') setOpen(true); }}
        onPointerDown={(event) => { firstTap.current = event.pointerType === 'touch' && !open; }}
        onFocus={(event) => { if (event.currentTarget.matches(':focus-visible')) setOpen(true); }}
        onClick={(event) => {
          if (firstTap.current && event.detail !== 0) {
            event.preventDefault();
            firstTap.current = false;
            setOpen(true);
          } else {
            setOpen(false);
          }
        }}
      >
        <FaWhatsapp aria-hidden="true" focusable="false" />
      </a>
      <nav id="social-links" className="social-links" inert={!open}
        style={{ '--link-count': networks.length } as CSSProperties}
        aria-label={socialLabel[language]}>
        {networks.map(({ id, href, Icon, ...name }, index) => (
          <a
            key={id}
            className={`social-link social-link-${id}`}
            style={{ '--step': index } as CSSProperties}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name[language]}
            title={name[language]}
            onClick={() => setOpen(false)}
          >
            <Icon aria-hidden="true" focusable="false" />
          </a>
        ))}
      </nav>
    </div>,
    document.body,
  );
}
