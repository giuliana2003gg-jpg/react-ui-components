import Button from './Button.jsx';
import Badge from './Badge.jsx';
import './PricingCard.css';

/**
 * Tarjeta de precio / plan.
 * @param {string} name Nombre del plan.
 * @param {string} price Precio ya formateado (ej. "S/ 490").
 * @param {string} [period] Ej. "/ mes".
 * @param {string} [description]
 * @param {string[]} features
 * @param {boolean} [featured] Destaca el plan con fondo oscuro.
 * @param {{label: string, href: string}} cta
 */
export default function PricingCard({
  name,
  price,
  period,
  description,
  features = [],
  featured = false,
  cta,
}) {
  return (
    <article className={`pricing-card ${featured ? 'pricing-card--featured' : ''}`}>
      <header className="pricing-card__header">
        <h3 className="pricing-card__name">{name}</h3>
        {featured && <Badge tone="accent">Más elegido</Badge>}
      </header>

      <p className="pricing-card__price">
        {price}
        {period && <span>{period}</span>}
      </p>
      {description && <p className="pricing-card__desc">{description}</p>}

      <ul className="pricing-card__features">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      {cta && (
        <Button href={cta.href} variant={featured ? 'primary' : 'ghost'} className="pricing-card__cta">
          {cta.label}
        </Button>
      )}
    </article>
  );
}
