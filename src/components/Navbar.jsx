import { useState } from 'react';
import Button from './Button.jsx';
import './Navbar.css';

/**
 * Barra de navegación responsive con menú móvil.
 * @param {string} brand Nombre o logo de la marca.
 * @param {{label: string, href: string}[]} links
 * @param {{label: string, href: string}} [cta]
 */
export default function Navbar({ brand, links = [], cta }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <a href="#" className="navbar__brand">{brand}</a>

        <button
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="navbar-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>

        <nav id="navbar-menu" className={`navbar__menu ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link" onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          {cta && (
            <Button href={cta.href} size="sm" variant="secondary">
              {cta.label}
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
