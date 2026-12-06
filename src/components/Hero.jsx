import Badge from './Badge.jsx';
import './Hero.css';

/**
 * Sección principal (hero) de una landing.
 * @param {string} eyebrow Texto pequeño sobre el título.
 * @param {React.ReactNode} title Admite <em> para resaltar palabras.
 * @param {string} subtitle
 * @param {React.ReactNode} actions Botones u otros elementos.
 * @param {{value: string, label: string}[]} [stats]
 */
export default function Hero({ eyebrow, title, subtitle, actions, stats = [] }) {
  return (
    <section className="hero">
      <div className="container hero__inner">
        {eyebrow && <Badge tone="accent" dot>{eyebrow}</Badge>}
        <h1 className="hero__title">{title}</h1>
        {subtitle && <p className="hero__subtitle">{subtitle}</p>}
        {actions && <div className="hero__actions">{actions}</div>}

        {stats.length > 0 && (
          <dl className="hero__stats">
            {stats.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
