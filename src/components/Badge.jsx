import './Badge.css';

/**
 * Etiqueta pequeña para estados o categorías.
 * @param {'neutral'|'accent'|'success'|'dark'} tone
 * @param {boolean} dot Muestra un punto animado a la izquierda.
 */
export default function Badge({ children, tone = 'neutral', dot = false }) {
  return (
    <span className={`badge badge--${tone}`}>
      {dot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
