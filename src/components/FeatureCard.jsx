import './FeatureCard.css';

/**
 * Tarjeta para servicios o beneficios.
 * @param {React.ReactNode} icon Emoji, SVG o componente de ícono.
 * @param {string} title
 * @param {string} description
 * @param {string} [index] Número opcional (ej. "01").
 */
export default function FeatureCard({ icon, title, description, index }) {
  return (
    <article className="feature-card">
      <div className="feature-card__top">
        {icon && <span className="feature-card__icon" aria-hidden="true">{icon}</span>}
        {index && <span className="feature-card__index">{index}</span>}
      </div>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__text">{description}</p>
    </article>
  );
}
