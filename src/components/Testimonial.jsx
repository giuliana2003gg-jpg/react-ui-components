import './Testimonial.css';

/**
 * Cita de cliente.
 * @param {string} quote
 * @param {string} author
 * @param {string} [role] Cargo o empresa.
 * @param {string} [avatar] URL de imagen; si falta, se muestran las iniciales.
 */
export default function Testimonial({ quote, author, role, avatar }) {
  const initials = author
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('');

  return (
    <figure className="testimonial">
      <blockquote className="testimonial__quote">“{quote}”</blockquote>
      <figcaption className="testimonial__author">
        {avatar ? (
          <img src={avatar} alt="" className="testimonial__avatar" />
        ) : (
          <span className="testimonial__avatar" aria-hidden="true">{initials}</span>
        )}
        <span>
          <strong>{author}</strong>
          {role && <small>{role}</small>}
        </span>
      </figcaption>
    </figure>
  );
}
