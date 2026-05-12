import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lo Studio - Studio Legale Giuliano',
};

export default function LoStudio() {
  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Lo Studio</h1>
      <div style={{ display: 'grid', gap: '2rem' }}>
        <section>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Storia</h2>
          <p style={{ color: 'var(--text-light)' }}>
            Fondato nel 1940, lo Studio legale Giuliano ha attraversato decenni di storia italiana, garantendo sempre una tutela legale di altissimo livello. 
            La nostra lunga esperienza ci permette di unire la profonda conoscenza del diritto tradizionale con le più moderne esigenze della società contemporanea.
          </p>
        </section>
        <section>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Ieri / Oggi / Domani</h2>
          <p style={{ color: 'var(--text-light)' }}>
            Oggi lo Studio assiste alcune tra le più importanti società del settore energetico, della raffinazione, della distribuzione degli olii minerali e del credito presenti in Sicilia, oltre a fornire consulenza agli Enti pubblici.
            Guardiamo al domani investendo sulla sostenibilità, l'etica e lo sviluppo di soluzioni legali all'avanguardia per le nuove sfide tecnologiche.
          </p>
        </section>
      </div>
    </div>
  );
}
