import './Footer.css';

/**
 * Pie de página simple con columnas de enlaces.
 * @param {string} brand
 * @param {string} [tagline]
 * @param {{title: string, links: {label: string, href: string}[]}[]} columns
 */
export default function Footer({ brand, tagline, columns = [] }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span>{brand}</span>
          {tagline && <p>{tagline}</p>}
        </div>

        {columns.map((col) => (
          <div key={col.title} className="footer__col">
            <h4>{col.title}</h4>
            {col.links.map((link) => (
              <a key={link.label} href={link.href}>{link.label}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="container footer__bottom">
        © {new Date().getFullYear()} {brand} · Todos los derechos reservados
      </div>
    </footer>
  );
}
