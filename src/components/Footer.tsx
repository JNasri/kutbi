import Logo from './Logo';
import { unifiedNumber } from '../contact';
import type { Language } from '../siteContent';
import { footerNetworks, socialLabel } from './socialNetworks';
import { Link } from 'react-router';

type FooterCopy = { statement: string; explore: string; contact: string; unifiedNumber: string; email: string; location: string; rights: string };
type NavItem = { label: string; href: string };

export default function Footer({ copy, nav, brand, language }: { copy: FooterCopy; nav: readonly NavItem[]; brand: string; language: Language }) {
  return (
    <footer className="site-footer">
      <div className="footer-top content-wrap">
        <div className="footer-lead"><Logo /><p>{copy.statement}</p></div>
        <div className="footer-column"><h3>{copy.explore}</h3>{nav.slice(1).map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}</div>
        <div className="footer-column"><h3>{copy.contact}</h3><a href={`tel:${unifiedNumber}`}>{copy.unifiedNumber}: <bdi>{unifiedNumber}</bdi></a><a href={`mailto:${copy.email}`}>{copy.email}</a><span>{copy.location}</span></div>
        <nav className="footer-socials" aria-label={socialLabel[language]}>
          {footerNetworks.map(({ id, href, Icon, ...name }) => (
            <a key={id} href={href} target="_blank" rel="noopener noreferrer" aria-label={name[language]} title={name[language]}>
              <Icon aria-hidden="true" focusable="false" />
            </a>
          ))}
        </nav>
      </div>
      <div className="footer-bottom content-wrap"><p>© {new Date().getFullYear()} {brand}. {copy.rights}</p><Link to="/" aria-label={brand}>↑</Link></div>
    </footer>
  );
}
