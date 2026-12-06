import { useState } from 'react';
import {
  Badge,
  Button,
  FeatureCard,
  Footer,
  Hero,
  Input,
  Modal,
  Navbar,
  PricingCard,
  Testimonial,
} from './components';
import './App.css';

/* Página de demostración: una landing de ejemplo armada solo con los componentes. */

const arrow = '→';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Navbar
        brand="Estudio."
        links={[
          { label: 'Servicios', href: '#servicios' },
          { label: 'Planes', href: '#planes' },
          { label: 'Contacto', href: '#contacto' },
        ]}
        cta={{ label: 'Agenda una llamada', href: '#contacto' }}
      />

      <main>
        <Hero
          eyebrow="Agenda abierta para enero"
          title={<>Marcas que se ven <em>bien</em> y venden mejor.</>}
          subtitle="Diseño, contenido y anuncios para negocios que quieren crecer en redes sin perder su esencia."
          actions={
            <>
              <Button size="lg" icon={arrow} onClick={() => setModalOpen(true)}>
                Quiero cotizar
              </Button>
              <Button size="lg" variant="ghost" href="#servicios">
                Ver servicios
              </Button>
            </>
          }
          stats={[
            { value: '+40', label: 'marcas acompañadas' },
            { value: '3.2x', label: 'retorno promedio en Ads' },
            { value: '24 h', label: 'tiempo de respuesta' },
          ]}
        />

        <section id="servicios" className="section container">
          <div className="section__head">
            <Badge>Servicios</Badge>
            <h2 className="section__title">Todo lo que tu marca necesita</h2>
          </div>
          <div className="grid grid--3">
            <FeatureCard index="01" icon="✦" title="Identidad visual" description="Logo, paleta, tipografías y manual de marca listos para usar." />
            <FeatureCard index="02" icon="▶" title="Video y contenido" description="Reels, carruseles y piezas pensadas para cada plataforma." />
            <FeatureCard index="03" icon="◎" title="Meta & Google Ads" description="Campañas con objetivos claros y reportes que se entienden." />
          </div>
        </section>

        <section id="planes" className="section container">
          <div className="section__head">
            <Badge>Planes</Badge>
            <h2 className="section__title">Elige cómo trabajamos juntos</h2>
          </div>
          <div className="grid grid--3">
            <PricingCard
              name="Básico"
              price="S/ 490"
              period="/ mes"
              description="Para empezar a tener presencia constante."
              features={['8 piezas al mes', '1 red social', 'Calendario de contenido']}
              cta={{ label: 'Empezar', href: '#contacto' }}
            />
            <PricingCard
              featured
              name="Crecimiento"
              price="S/ 990"
              period="/ mes"
              description="Contenido + anuncios para crecer de verdad."
              features={['16 piezas al mes', '2 redes sociales', '4 reels editados', 'Gestión de Meta Ads']}
              cta={{ label: 'Elegir plan', href: '#contacto' }}
            />
            <PricingCard
              name="A medida"
              price="Hablemos"
              description="Proyectos puntuales o campañas grandes."
              features={['Branding completo', 'Producción de video', 'Estrategia personalizada']}
              cta={{ label: 'Cotizar', href: '#contacto' }}
            />
          </div>
        </section>

        <section className="section container grid grid--2">
          <Testimonial
            quote="Nos ordenaron la marca y en tres meses duplicamos los mensajes por Instagram."
            author="María Torres"
            role="Fundadora, tienda de regalos"
          />
          <Testimonial
            quote="Por fin entendemos qué funciona en nuestros anuncios y por qué."
            author="Carlos Ríos"
            role="Gerente, clínica dental"
          />
        </section>

        <section id="contacto" className="section container">
          <div className="contact">
            <div>
              <Badge tone="success" dot>Disponible</Badge>
              <h2 className="section__title">Cuéntanos tu proyecto</h2>
              <p className="contact__text">Te respondemos en menos de 24 horas con una propuesta clara.</p>
            </div>
            <form className="contact__form" onSubmit={(e) => { e.preventDefault(); setModalOpen(true); }}>
              <Input label="Nombre" placeholder="Tu nombre" required />
              <Input label="Correo" type="email" placeholder="tu@correo.com" hint="No compartimos tu correo." required />
              <Input label="Mensaje" textarea placeholder="¿Qué necesitas?" />
              <Button type="submit" icon={arrow}>Enviar</Button>
            </form>
          </div>
        </section>
      </main>

      <Footer
        brand="Estudio."
        tagline="Diseño y marketing para marcas con personalidad."
        columns={[
          { title: 'Estudio', links: [{ label: 'Servicios', href: '#servicios' }, { label: 'Planes', href: '#planes' }] },
          { title: 'Redes', links: [{ label: 'Instagram', href: '#' }, { label: 'TikTok', href: '#' }, { label: 'LinkedIn', href: '#' }] },
        ]}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="¡Gracias!">
        <p>Este es el componente Modal. Cierra con Esc, con la ✕ o haciendo clic fuera.</p>
        <div style={{ marginTop: '1.5rem' }}>
          <Button variant="secondary" onClick={() => setModalOpen(false)}>Entendido</Button>
        </div>
      </Modal>
    </>
  );
}
