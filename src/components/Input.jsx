import { useId } from 'react';
import './Input.css';

/**
 * Campo de formulario con etiqueta, ayuda y error.
 * @param {string} label
 * @param {string} [hint] Texto de ayuda.
 * @param {string} [error] Si existe, el campo se marca en rojo.
 * @param {boolean} [textarea] Renderiza un <textarea>.
 */
export default function Input({ label, hint, error, textarea = false, ...props }) {
  const id = useId();
  const Field = textarea ? 'textarea' : 'input';
  const describedBy = error || hint ? `${id}-msg` : undefined;

  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id} className="field__label">{label}</label>
      <Field id={id} className="field__control" aria-invalid={!!error} aria-describedby={describedBy} {...props} />
      {(error || hint) && (
        <small id={`${id}-msg`} className="field__msg">{error || hint}</small>
      )}
    </div>
  );
}
