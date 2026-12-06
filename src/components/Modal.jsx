import { useEffect, useRef } from 'react';
import './Modal.css';

/**
 * Ventana modal accesible basada en <dialog>.
 * Cierra con Esc, con el botón ✕ o al hacer clic fuera.
 * @param {boolean} open
 * @param {() => void} onClose
 * @param {string} title
 */
export default function Modal({ open, onClose, title, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleBackdrop = (event) => {
    if (event.target === ref.current) onClose();
  };

  return (
    <dialog ref={ref} className="modal" onClose={onClose} onClick={handleBackdrop} aria-labelledby="modal-title">
      <div className="modal__box">
        <header className="modal__header">
          <h2 id="modal-title" className="modal__title">{title}</h2>
          <button className="modal__close" onClick={onClose} aria-label="Cerrar">✕</button>
        </header>
        <div className="modal__body">{children}</div>
      </div>
    </dialog>
  );
}
