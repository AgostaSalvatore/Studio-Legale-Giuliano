import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lo Studio - Studio Legale Giuliano',
};

export default function LoStudio() {
  return (
    <div className="container animate-fade-in" style={{ padding: '6rem 0' }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '3rem', textAlign: 'center' }}>Lo Studio</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', maxWidth: '800px', margin: '0 auto' }}>
        <section className="card">
          <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Storia</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
            Fondato nel 1940, lo Studio legale Giuliano ha attraversato decenni di storia italiana, garantendo sempre una tutela legale di altissimo livello. 
            La nostra lunga esperienza ci permette di unire la profonda conoscenza del diritto tradizionale con le più moderne esigenze della società contemporanea.
          </p>
        </section>
        
        <section className="card">
          <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Ieri, Oggi, Domani</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
            Oggi lo Studio assiste alcune tra le più importanti società del settore energetico, della raffinazione, della distribuzione degli olii minerali e del credito presenti in Sicilia, oltre a fornire consulenza agli Enti pubblici.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8' }}>
            Guardiamo al domani investendo sulla sostenibilità, l'etica e lo sviluppo di soluzioni legali all'avanguardia per le nuove sfide tecnologiche, accompagnando i nostri clienti verso il futuro con solide basi giuridiche.
          </p>
        </section>
      </div>
    </div>
  );
}
